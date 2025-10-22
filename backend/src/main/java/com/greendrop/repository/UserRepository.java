package com.greendrop.repository;

import com.greendrop.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    Optional<User> findByFirebaseUid(String firebaseUid);
    
    // Find all users ordered by points in descending order
    java.util.List<User> findAllByOrderByPointsDesc();
}