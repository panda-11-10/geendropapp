package com.greendrop.util;

import org.springframework.stereotype.Component;

@Component
public class BottleClassifier {

    public String classifyBottle(String imagePath) {
        // Simplified classification without OpenCV dependency
        // In a real implementation, you would process the image here
        
        // For demonstration, return a random classification
        String[] classifications = {"small", "medium", "large"};
        String[] materials = {"plastic", "glass", "aluminum"};
        
        // Simple hash-based "random" selection for demo purposes
        int hash = imagePath.hashCode();
        String size = classifications[Math.abs(hash % 3)];
        String material = materials[Math.abs((hash / 3) % 3)];
        
        return size + "_" + material;
    }
}