package com.hldp.backend.dto;

import lombok.Data;

@Data
public class ChefRegisterRequest {
    private String name;
    private String email;
    private String phone;
    private String password;
    private String specialDish;
    private Integer experienceYears;
    private String location;
}
