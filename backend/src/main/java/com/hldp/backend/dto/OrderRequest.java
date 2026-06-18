package com.hldp.backend.dto;

import com.hldp.backend.entity.ItemType;
import lombok.Data;

import java.util.List;

@Data
public class OrderRequest {
    private Long restaurantId;
    private Long storeId;
    private List<OrderItemDto> items;
    private String paymentMethod;
}
