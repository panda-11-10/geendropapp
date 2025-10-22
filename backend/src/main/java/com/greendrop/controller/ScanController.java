package com.greendrop.controller;

import com.greendrop.model.ScanRecord;
import com.greendrop.service.ScanService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/scans")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class ScanController {

    @Autowired
    private ScanService scanService;

    @PostMapping
    public ResponseEntity<ScanRecord> scanBottle(@RequestBody ScanRecord scanRecord) {
        ScanRecord savedRecord = scanService.processScan(scanRecord);
        return ResponseEntity.ok(savedRecord);
    }

    @GetMapping("/{userId}")
    public ResponseEntity<List<ScanRecord>> getUserScans(@PathVariable String userId) {
        List<ScanRecord> scans = scanService.getScansByUserId(userId);
        return ResponseEntity.ok(scans);
    }
}