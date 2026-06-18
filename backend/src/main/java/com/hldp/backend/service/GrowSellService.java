package com.hldp.backend.service;

import org.springframework.web.multipart.MultipartFile;
import java.util.Map;

public interface GrowSellService {
    Map<String, String> addListing(
            String productName,
            String category,
            String quantity,
            String description,
            String email,
            String phone,
            String name,
            String location,
            MultipartFile image
    );
}
