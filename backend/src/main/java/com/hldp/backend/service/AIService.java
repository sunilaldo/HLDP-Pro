package com.hldp.backend.service;

import com.hldp.backend.entity.MenuItem;
import com.hldp.backend.entity.Order;
import com.hldp.backend.entity.OrderItem;
import com.hldp.backend.repository.MenuItemRepository;
import com.hldp.backend.repository.OrderItemRepository;
import com.hldp.backend.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class AIService {

    @Autowired
    private MenuItemRepository menuItemRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderItemRepository orderItemRepository;

    public List<MenuItem> getPersonalizedRecommendations(Long userId) {
        List<Order> userOrders = orderRepository.findByUserId(userId);
        if (userOrders.isEmpty()) {
            return getPopularItems();
        }

        // Extract most ordered item names/categories (simplified)
        Map<Long, Integer> itemFrequency = new HashMap<>();
        for (Order order : userOrders) {
            for (OrderItem item : order.getItems()) {
                if ("FOOD".equals(item.getItemType().name())) {
                    itemFrequency.put(item.getItemId(), itemFrequency.getOrDefault(item.getItemId(), 0) + 1);
                }
            }
        }

        // Get the top ordered items' names to find similar ones
        List<Long> topItemIds = itemFrequency.entrySet().stream()
                .sorted(Map.Entry.<Long, Integer>comparingByValue().reversed())
                .limit(3)
                .map(Map.Entry::getKey)
                .collect(Collectors.toList());

        Set<MenuItem> recommendedItems = new HashSet<>();
        for (Long itemId : topItemIds) {
            menuItemRepository.findById(itemId).ifPresent(item -> {
                // Recommend items with similar names (basic logic)
                String baseName = item.getName().split(" ")[0]; // e.g., "Biryani" from "Chicken Biryani"
                recommendedItems.addAll(menuItemRepository.findByNameContainingIgnoreCase(baseName));
            });
        }

        return recommendedItems.stream().limit(8).collect(Collectors.toList());
    }

    public List<MenuItem> getPopularItems() {
        List<Long> topItemIds = orderItemRepository.findTop10PopularItemIds();
        if (topItemIds.isEmpty()) {
            return menuItemRepository.findAll().stream().limit(10).collect(Collectors.toList());
        }
        return menuItemRepository.findAllById(topItemIds);
    }

    public List<MenuItem> getSmartSuggestions(String query) {
        if (query == null || query.isBlank()) return Collections.emptyList();

        String lowerQuery = query.toLowerCase();
        
        // Smart keyword mapping
        if (lowerQuery.contains("cheap") || lowerQuery.contains("budget") || lowerQuery.contains("low price")) {
            return menuItemRepository.findByPriceLessThanEqual(new BigDecimal("150.00"));
        }
        
        if (lowerQuery.contains("veg") && !lowerQuery.contains("non")) {
            return menuItemRepository.findByNameContainingIgnoreCase("Veg");
        }

        return menuItemRepository.findByNameContainingIgnoreCase(query);
    }
}
