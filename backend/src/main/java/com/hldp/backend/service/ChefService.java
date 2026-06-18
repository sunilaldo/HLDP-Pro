package com.hldp.backend.service;

import com.hldp.backend.entity.Chef;
import java.util.List;

public interface ChefService {
    List<Chef> getAllChefs();
    Chef getChefById(Long id);
    Chef createChef(Chef chef);
    Chef updateChef(Long id, Chef chef);
    void deleteChef(Long id);
    Chef registerChef(com.hldp.backend.dto.ChefRegisterRequest request);
}
