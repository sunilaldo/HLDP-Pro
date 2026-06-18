package com.hldp.backend.repository;

import com.hldp.backend.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

@Repository
public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
    @Query(value = "SELECT item_id FROM Order_Items GROUP BY item_id ORDER BY COUNT(id) DESC LIMIT 10", nativeQuery = true)
    List<Long> findTop10PopularItemIds();
}
