package com.hldp.backend.service.impl;

import com.hldp.backend.entity.Chef;
import com.hldp.backend.repository.ChefRepository;
import com.hldp.backend.service.ChefService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ChefServiceImpl implements ChefService {

    @Autowired
    private ChefRepository chefRepository;

    @Override
    public List<Chef> getAllChefs() {
        return chefRepository.findAll();
    }

    @Override
    public Chef getChefById(Long id) {
        return chefRepository.findById(id).orElseThrow(() -> new RuntimeException("Chef not found"));
    }

    @Override
    public Chef createChef(Chef chef) {
        return chefRepository.save(chef);
    }

    @Override
    public Chef updateChef(Long id, Chef chefDetails) {
        Chef chef = getChefById(id);
        chef.setName(chefDetails.getName());
        chef.setSpecialDish(chefDetails.getSpecialDish());
        chef.setCuisine(chefDetails.getCuisine());
        chef.setExperienceYears(chefDetails.getExperienceYears());
        chef.setDescription(chefDetails.getDescription());
        chef.setKnownDishes(chefDetails.getKnownDishes());
        chef.setImageUrl(chefDetails.getImageUrl());
        return chefRepository.save(chef);
    }

    @Override
    public void deleteChef(Long id) {
        chefRepository.deleteById(id);
    }

    @Override
    public Chef registerChef(com.hldp.backend.dto.ChefRegisterRequest request) {
        if (chefRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }
        Chef chef = new Chef();
        chef.setName(request.getName());
        chef.setEmail(request.getEmail());
        chef.setPhone(request.getPhone());
        chef.setPassword(request.getPassword());
        chef.setSpecialDish(request.getSpecialDish());
        chef.setExperienceYears(request.getExperienceYears());
        chef.setLocation(request.getLocation());
        return chefRepository.save(chef);
    }
}
