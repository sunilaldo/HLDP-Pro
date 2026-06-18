package com.hldp.backend.repository;

import com.hldp.backend.entity.GrowSellListing;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface GrowSellRepository extends JpaRepository<GrowSellListing, Long> {
    List<GrowSellListing> findByStatusOrderByCreatedAtDesc(String status);
    List<GrowSellListing> findByPhoneOrderByCreatedAtDesc(String phone);
    List<GrowSellListing> findByApprovedVendorIdIsNull();
}
