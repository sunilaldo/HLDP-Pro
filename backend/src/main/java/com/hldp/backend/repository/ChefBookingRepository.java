package com.hldp.backend.repository;

import com.hldp.backend.entity.ChefBooking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ChefBookingRepository extends JpaRepository<ChefBooking, Long> {
    List<ChefBooking> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<ChefBooking> findAllByOrderByCreatedAtDesc();
}
