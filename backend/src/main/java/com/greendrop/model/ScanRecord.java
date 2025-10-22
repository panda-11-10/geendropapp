package com.greendrop.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Column;
import java.time.LocalDateTime;

@Entity
public class ScanRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String userId;

    @Column(nullable = false)
    private String bottleSize;

    @Column(nullable = false)
    private String material;

    @Column(nullable = false)
    private LocalDateTime scanTime;

    private int pointsEarned;

    public ScanRecord() {
    }

    public ScanRecord(String userId, String bottleSize, String material, LocalDateTime scanTime) {
        this.userId = userId;
        this.bottleSize = bottleSize;
        this.material = material;
        this.scanTime = scanTime;
        this.pointsEarned = 0;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getBottleSize() {
        return bottleSize;
    }

    public void setBottleSize(String bottleSize) {
        this.bottleSize = bottleSize;
    }

    public String getMaterial() {
        return material;
    }

    public void setMaterial(String material) {
        this.material = material;
    }

    public LocalDateTime getScanTime() {
        return scanTime;
    }

    public void setScanTime(LocalDateTime scanTime) {
        this.scanTime = scanTime;
    }

    public int getPointsEarned() {
        return pointsEarned;
    }

    public void setPointsEarned(int pointsEarned) {
        this.pointsEarned = pointsEarned;
    }

    // Additional methods for compatibility
    public void setImagePath(String imagePath) {
        // Store image path if needed
    }

    public void setClassification(String classification) {
        // Parse classification and set bottle size and material
        if (classification != null && classification.contains("_")) {
            String[] parts = classification.split("_");
            if (parts.length >= 2) {
                this.bottleSize = parts[0];
                this.material = parts[1];
            }
        }
    }
}