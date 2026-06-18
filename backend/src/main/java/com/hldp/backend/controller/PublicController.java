package com.hldp.backend.controller;

import com.hldp.backend.entity.GroceryItem;
import com.hldp.backend.entity.GroceryStore;
import com.hldp.backend.entity.Restaurant;
import com.hldp.backend.entity.MenuItem;
import com.hldp.backend.repository.GroceryItemRepository;
import com.hldp.backend.repository.GroceryStoreRepository;
import com.hldp.backend.repository.RestaurantRepository;
import com.hldp.backend.repository.MenuItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/public")
public class PublicController {

    @Autowired
    GroceryStoreRepository groceryStoreRepository;

    @Autowired
    GroceryItemRepository groceryItemRepository;

    @Autowired
    RestaurantRepository restaurantRepository;

    @Autowired
    MenuItemRepository menuItemRepository;

    @GetMapping("/stores")
    public ResponseEntity<List<GroceryStore>> getActiveStores() {
        return ResponseEntity.ok(groceryStoreRepository.findByIsActiveTrue());
    }

    @GetMapping("/stores/{storeId}/items")
    public ResponseEntity<List<GroceryItem>> getStoreItems(@PathVariable Long storeId) {
        return ResponseEntity.ok(groceryItemRepository.findByStoreId(storeId));
    }

    @GetMapping("/restaurants")
    public ResponseEntity<List<Restaurant>> getActiveRestaurants() {
        return ResponseEntity.ok(restaurantRepository.findByIsActiveTrue());
    }

    @GetMapping("/restaurants/{restaurantId}/menu")
    public ResponseEntity<List<MenuItem>> getRestaurantMenu(@PathVariable Long restaurantId) {
        return ResponseEntity.ok(menuItemRepository.findByRestaurantIdAndIsAvailableTrue(restaurantId));
    }
}
