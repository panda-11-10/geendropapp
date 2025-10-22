package com.greendrop.service;

import com.greendrop.model.ScanRecord;
import com.greendrop.repository.ScanRepository;
import com.greendrop.repository.UserRepository;
import com.greendrop.util.BottleClassifier;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ScanService {

    private final ScanRepository scanRepository;
    private final BottleClassifier bottleClassifier;

    @Autowired
    public ScanService(ScanRepository scanRepository, BottleClassifier bottleClassifier) {
        this.scanRepository = scanRepository;
        this.bottleClassifier = bottleClassifier;
    }

    @Autowired
    private UserRepository userRepository;

    private int calculatePoints(String bottleSize, String material) {
        // Points by size (regardless of material)
        return switch (bottleSize.toLowerCase()) {
            case "small" -> 10;
            case "medium" -> 30;
            case "large" -> 50;
            default -> 10;
        };
    }

    public ScanRecord processScan(ScanRecord scanRecord) {
        // Classify the bottle based on the image
        String classification = bottleClassifier.classifyBottle("image_path");
        scanRecord.setClassification(classification);
        
        // Calculate points based on bottle type but don't add them to user yet
        int pointsEarned = calculatePoints(scanRecord.getBottleSize(), scanRecord.getMaterial());
        
        // Set points on scan record before saving so DB persists the value
        scanRecord.setPointsEarned(pointsEarned);
        // Save the scan record without updating user points
        ScanRecord saved = scanRepository.save(scanRecord);
        return saved;
    }

    public java.util.List<ScanRecord> getScansByUserId(String userId) {
        return scanRepository.findByUserId(userId);
    }
}