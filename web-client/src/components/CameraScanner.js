import React, { useEffect, useRef, useState } from 'react';
import './CameraScanner.css';

// Lazy-load TF.js and MobileNet to avoid bundling issues in older CRA setups
let tf = null;
let mobilenet = null;

const loadModel = async () => {
  if (!tf) tf = await import('@tensorflow/tfjs');
  if (!mobilenet) mobilenet = await import('@tensorflow-models/mobilenet');
  // load the model
  return mobilenet.load();
};

const CameraScanner = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [error, setError] = useState(null);
  const [model, setModel] = useState(null);
  const [isAddingPoints, setIsAddingPoints] = useState(false);

  useEffect(() => {
    let stream = null;

    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => setIsCameraReady(true);
        }
      } catch (err) {
        setError('Camera access denied or not available');
        console.error('Camera error:', err);
      }
    };

    startCamera();

    // Try load model in background
    loadModel().then(m => setModel(m)).catch(err => {
      console.warn('Model load failed, will use fallback', err);
      setModel(null);
    });

    return () => {
      if (stream) stream.getTracks().forEach(track => track.stop());
    };
  }, []);

  const captureImage = () => {
    if (!canvasRef.current || !videoRef.current) return null;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.8);
  };

  // Simple fallback classifier using hash of image data
  const fallbackClassify = (imageData) => {
    const classifications = ['small', 'medium', 'large'];
    const materials = ['plastic', 'glass', 'aluminum'];
    let hash = 0;
    for (let i = 0; i < imageData.length; i++) {
      hash = ((hash << 5) - hash) + imageData.charCodeAt(i);
      hash |= 0;
    }
    const size = classifications[Math.abs(hash % classifications.length)];
    const material = materials[Math.abs((Math.floor(hash / 3)) % materials.length)];
    return `${size}_${material}`;
  };

  const classifyImage = async (imageData) => {
    // If model loaded, run MobileNet and map top prediction to a rough material/size
    if (model) {
      try {
        const img = new Image();
        img.src = imageData;
        await new Promise(res => { img.onload = res; img.onerror = res; });

        // Run inference
        const predictions = await model.classify(img);
        // predictions: [{className, probability}, ...]
        const top = predictions && predictions.length ? predictions[0].className.toLowerCase() : '';

        // Heuristic mapping from MobileNet label to material
        const material = top.includes('plastic') ? 'plastic' : (top.includes('glass') ? 'glass' : (top.includes('can') || top.includes('aluminum') || top.includes('tin') ? 'aluminum' : 'plastic'));

        // Heuristic size determination using aspect ratio of bounding box is not available here; use probability as proxy
        const size = predictions && predictions[0] && predictions[0].probability > 0.6 ? 'large' : 'medium';

        return `${size}_${material}`;
      } catch (err) {
        console.warn('Model inference failed, falling back', err);
        return fallbackClassify(imageData);
      }
    }

    // Fallback
    return fallbackClassify(imageData);
  };

  const handleScan = async () => {
    if (!isCameraReady) return;
    setIsScanning(true);
    setScanResult(null);

    try {
      // Ensure a user is logged in and use their email as the userId
      const currentUser = (() => {
        try {
          return JSON.parse(localStorage.getItem('user'));
        } catch (e) {
          return null;
        }
      })();

      if (!currentUser || !currentUser.email) {
        setError('Please log in before scanning');
        setIsScanning(false);
        return;
      }

      const imageData = captureImage();
      if (!imageData) throw new Error('Failed to capture image');

      // Classify in-browser
      const classification = await classifyImage(imageData);

      // Send to backend endpoint (note backend controller expects /api/scans)
      const payload = {
        userId: currentUser.email,
        bottleSize: classification.split('_')[0],
        material: classification.split('_')[1],
        scanTime: new Date().toISOString()
      };

      // Detailed logging for debugging fetch failures
      console.log('CameraScanner: POST /api/scans payload ->', payload);

      const response = await fetch('http://localhost:8080/api/scans', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
         credentials: 'include',
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        // Try to read response body (text or json) for better error message
        let respText = '';
        try {
          respText = await response.text();
        } catch (e) {
          respText = '<unable to read response body>';
        }
        console.error('CameraScanner: fetch non-OK', { status: response.status, statusText: response.statusText, body: respText });
        setError(`Scan failed: ${response.status} ${response.statusText} - ${respText}`);
        return;
      }

      const saved = await response.json();

      // Build a normalized result for frontend UI
      const result = {
        classification: `${saved.bottleSize}_${saved.material}`,
        pointsEarned: saved.pointsEarned, // Use the points earned from the backend
        totalPoints: null,
        savedRecord: saved
      };
      setScanResult(result);
    } catch (err) {
      setError(err.message || 'Scan failed');
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="camera-scanner">
      <div className="camera-container">
        <video ref={videoRef} autoPlay playsInline muted className={`camera-feed ${isScanning ? 'scanning' : ''}`} />
        <canvas ref={canvasRef} style={{ display: 'none' }} />

        {!isCameraReady && !error && <div className="camera-status">Starting camera...</div>}
        {error && <div className="camera-error">{error}</div>}

        <div className="scan-overlay"><div className="scan-target" /></div>
      </div>

      <div className="controls">
        <button onClick={handleScan} disabled={!isCameraReady || isScanning} className={`scan-button ${isScanning ? 'scanning' : ''}`}>
          {isScanning ? 'Scanning...' : 'Scan Bottle'}
        </button>
      </div>

      {scanResult && (
        <div className="scan-result">
          <h3>Bottle Scanned Successfully! 🎉</h3>
          <div className="bottle-type">
            {scanResult.classification.split('_').map(word => 
              word.charAt(0).toUpperCase() + word.slice(1)
            ).join(' ')} Bottle
          </div>
          <div className="points-earned">
            <span className="points-icon">⭐</span>
            <span>{scanResult.pointsEarned}</span>
            <span>Points Earned!</span>
          </div>
          <button 
            onClick={async () => {
              try {
                setIsAddingPoints(true);
                const user = JSON.parse(localStorage.getItem('user'));
                if (!user || !user.email) throw new Error('Please log in first');

                // Log the user data for debugging
                console.log('Current user:', user);

                const payload = {
                  user: {
                    email: user.email,
                    name: user.name || ''
                  },
                  points: scanResult.pointsEarned,
                  description: `Points from ${scanResult.classification} bottle scan`,
                  transactionDate: new Date().toISOString()
                };
                console.log('Request payload:', payload);

                const response = await fetch('http://localhost:8080/api/rewards/add', {
                  method: 'POST',
                  headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                  },
                  credentials: 'include',
                  body: JSON.stringify(payload)
                });

                console.log('Response status:', response.status);
                console.log('Response headers:', Object.fromEntries(response.headers.entries()));
                
                if (!response.ok) {
                  const errorText = await response.text();
                  console.error('Error response:', errorText);
                  throw new Error(`Failed to add points: ${errorText}`);
                }

                const result = await response.json();
                console.log('Success response:', result);

                if (!result || typeof result.points !== 'number') {
                  console.error('Invalid response format:', result);
                  throw new Error('Invalid response from server');
                }

                // Update the local user's points with the server-returned total
                user.points = result.points;
                localStorage.setItem('user', JSON.stringify(user));

                // Force a refresh of the wallet display by dispatching a custom event
                window.dispatchEvent(new CustomEvent('pointsUpdated', { 
                  detail: { points: result.points }
                }));

                alert(`${scanResult.pointsEarned} points added to your wallet! Total points: ${result.points}`);
                setScanResult(null); // Clear the scan result after adding points
              } catch (err) {
                console.error('Error adding points:', err);
                setError(err.message);
              } finally {
                setIsAddingPoints(false);
              }
            }}
            className="add-points-button"
            disabled={isAddingPoints}
          >
            {isAddingPoints ? 'Adding Points...' : 'Add Points to Wallet'}
          </button>
        </div>
      )}
    </div>
  );
};

export default CameraScanner;