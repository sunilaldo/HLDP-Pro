package com.hldp.backend.repository;

import com.hldp.backend.entity.GroceryStore;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface GroceryStoreRepository extends JpaRepository<GroceryStore, Long> {
    List<GroceryStore> findByOwnerId(Long ownerId);

    List<GroceryStore> findByIsActiveTrue();
}
