package com.greendrop.repository;

import com.greendrop.model.ScanRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ScanRepository extends JpaRepository<ScanRecord, Long> {
    List<ScanRecord> findByUserId(String userId);
}