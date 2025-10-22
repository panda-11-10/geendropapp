package com.greendrop.controller;

import com.greendrop.model.RewardTransaction;
import com.greendrop.service.RewardsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rewards")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class RewardsController {

    @Autowired
    private RewardsService rewardsService;

    @GetMapping("/{userId}")
    public ResponseEntity<Integer> getUserRewards(@PathVariable String userId) {
        int rewards = rewardsService.getUserRewards(userId);
        return ResponseEntity.ok(rewards);
    }

    @PostMapping("/redeem")
    public ResponseEntity<String> redeemRewards(@RequestBody RewardTransaction transaction) {
        try {
            rewardsService.redeemRewards(transaction);
            return ResponseEntity.ok("Rewards redeemed successfully.");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to redeem rewards: " + e.getMessage());
        }
    }

    @PostMapping("/add")
    public ResponseEntity<PointsResponse> addRewards(@RequestBody RewardTransaction transaction) {
        System.out.println("Received addRewards request with transaction: " + transaction);
        try {
            int updatedPoints = rewardsService.addRewards(transaction);
            PointsResponse response = new PointsResponse();
            response.setPoints(updatedPoints);
            response.setMessage("Rewards added successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            System.err.println("Error adding rewards: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body(null);
        }
    }
}

class PointsResponse {
    private int points;
    private String message;

    public int getPoints() {
        return points;
    }

    public void setPoints(int points) {
        this.points = points;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
