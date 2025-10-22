package com.greendrop.service;

import com.greendrop.model.RewardTransaction;
import com.greendrop.model.ScanRecord;
import com.greendrop.repository.UserRepository;
import com.greendrop.repository.ScanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RewardsService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ScanRepository scanRepository;

    @Autowired
    private com.greendrop.repository.RewardTransactionRepository rewardTransactionRepository;

    public int calculateRewards(String userId) {
        // Logic to calculate rewards based on user's scan records
        List<ScanRecord> scans = scanRepository.findByUserId(userId);
        int totalPoints = 0;

        for (ScanRecord scan : scans) {
            totalPoints += getPointsForScan(scan);
        }

        return totalPoints;
    }

    private int getPointsForScan(ScanRecord scan) {
        // Assign points based on the size of the bottle
        switch (scan.getBottleSize()) {
            case "small":
                return 10;
            case "medium":
                return 20;
            case "large":
                return 30;
            default:
                return 0;
        }
    }

    public void redeemRewards(RewardTransaction transaction) {
        System.out.println("Processing redeemRewards for transaction: " + transaction);
        // Logic to redeem rewards for the user
        String userEmail = transaction.getUser() != null ? transaction.getUser().getEmail() : null;
        if (userEmail == null) {
            throw new IllegalArgumentException("Transaction must include user with email");
        }

        int currentPoints = calculateRewards(userEmail);
        System.out.println("Current calculated points for " + userEmail + ": " + currentPoints);

        if (currentPoints >= transaction.getPoints()) {
            // Find the persistent user and deduct points
            var user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

            System.out.println("Found user for redemption: " + user);
            int before = user.getPoints();
            int after = before - transaction.getPoints();
            user.setPoints(after);
            userRepository.save(user);
            System.out.println("Redeemed " + transaction.getPoints() + " points for " + userEmail + ", updated points: " + after);
            // Save transaction to the database (not shown)
        } else {
            throw new IllegalArgumentException("Insufficient points for redemption.");
        }
    }

    public int getUserRewards(String userId) {
        return calculateRewards(userId);
    }

    public int addRewards(RewardTransaction transaction) {
        // Find user by email
        var user = userRepository.findByEmail(transaction.getUser().getEmail())
            .orElseThrow(() -> new IllegalArgumentException("User not found"));
        
        // Add rewards to user
        user.addPoints(transaction.getPoints());
        userRepository.save(user);
        
        // Update transaction with found user
        transaction.setUser(user);
        // Persist the reward transaction
        rewardTransactionRepository.save(transaction);
        
        // Return updated point total
        return user.getPoints();
    }
}