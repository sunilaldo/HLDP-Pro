package com.hldp.backend.repository;

import com.hldp.backend.entity.MenuItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {
    List<MenuItem> findByRestaurantId(Long restaurantId);

    List<MenuItem> findByRestaurantIdAndIsAvailableTrue(Long restaurantId);
    
    List<MenuItem> findByNameContainingIgnoreCase(String name);
    
    List<MenuItem> findByPriceLessThanEqual(java.math.BigDecimal price);
}
