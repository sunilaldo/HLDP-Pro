package com.hldp.backend.dto;

import com.hldp.backend.entity.ItemType;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class OrderItemDto {
    private Long itemId;
    private ItemType itemType;
    private Integer quantity;
    private BigDecimal price;
}
