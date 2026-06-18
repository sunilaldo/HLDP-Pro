package com.hldp.backend.controller;

import com.hldp.backend.entity.Chef;
import com.hldp.backend.service.ChefService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/chefs")
@CrossOrigin(origins = "*", maxAge = 3600)
public class ChefController {

    @Autowired
    private ChefService chefService;

    @GetMapping
    public ResponseEntity<List<Chef>> getAllChefs() {
        return ResponseEntity.ok(chefService.getAllChefs());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Chef> getChefById(@PathVariable Long id) {
        return ResponseEntity.ok(chefService.getChefById(id));
    }

    @PostMapping
    public ResponseEntity<Chef> createChef(@RequestBody Chef chef) {
        return ResponseEntity.ok(chefService.createChef(chef));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Chef> updateChef(@PathVariable Long id, @RequestBody Chef chef) {
        return ResponseEntity.ok(chefService.updateChef(id, chef));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteChef(@PathVariable Long id) {
        chefService.deleteChef(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerChef(@RequestBody com.hldp.backend.dto.ChefRegisterRequest request) {
        try {
            Chef newChef = chefService.registerChef(request);
            return ResponseEntity.ok(newChef);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
