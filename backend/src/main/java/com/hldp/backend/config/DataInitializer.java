package com.hldp.backend.config;

import com.hldp.backend.entity.Chef;
import com.hldp.backend.entity.Vendor;
import com.hldp.backend.repository.ChefRepository;
import com.hldp.backend.repository.VendorRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.Arrays;
import java.util.List;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initVendors(VendorRepository vendorRepository) {
        return args -> {
            if (vendorRepository.findByEmail("vendor1@gmail.com") == null) {
                Vendor vendor = new Vendor();
                vendor.setName("Vendor Ravi");
                vendor.setEmail("vendor1@gmail.com");
                vendor.setPhone("9876543211");
                vendor.setPassword("123456");
                vendor.setShopName("Fresh Market Store");
                vendor.setLocation("Chennai");
                vendorRepository.save(vendor);
                System.out.println("Sample Vendor Created: vendor1@gmail.com / 123456");
            }
        };
    }

    @Bean
    public CommandLineRunner initChefs(ChefRepository chefRepository) {
        return args -> {
            if (chefRepository.count() == 0) {
                List<Chef> chefs = Arrays.asList(
                    createChef("Chef Lakshmi", "https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?w=500&auto=format&fit=crop", "Traditional South Indian Meals", 10, "South Indian", "Expert in authentic South Indian meals, bringing the taste of home to your dining table.", "Idli, Dosa, Pongal, Sambar, Veg Meals"),
                    createChef("Chef Ravi", "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=500&auto=format&fit=crop", "Chicken Biryani", 8, "Mughlai / Biryani", "Specializes in aromatic biryanis and rich, flavorful curries that satisfy the soul.", "Chicken Biryani, Mutton Biryani, Chicken Curry"),
                    createChef("Chef Arjun", "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=500&auto=format&fit=crop", "Butter Chicken", 7, "North Indian", "Passionate about rich gravies, tandoor specials, and perfect North Indian breads.", "Butter Chicken, Paneer Butter Masala, Naan"),
                    createChef("Chef Fatima", "https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=500&auto=format&fit=crop", "Shawarma", 6, "Arabian", "Master of slow-cooked delicacies and authentic Arabian flavors.", "Shawarma, Kebabs, Grilled Chicken"),
                    createChef("Chef Kumar", "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500&auto=format&fit=crop", "Seafood Special", 9, "Coastal", "Expert in coastal delicacies with fresh seafood and vibrant spices.", "Fish Curry, Prawn Fry, Fish Biryani"),
                    createChef("Chef Meena", "https://images.unsplash.com/photo-1560049285-06be526019a7?w=500&auto=format&fit=crop", "Vegetarian Specials", 5, "Indian Veg", "Creative approaches to vegetarian classics for every occasion.", "Paneer Tikka, Veg Biryani, Dal Tadka"),
                    createChef("Chef Anand", "https://images.unsplash.com/photo-1555243896-c709bfa0b564?w=500&auto=format&fit=crop", "Chinese Cuisine", 8, "Indo-Chinese", "Brings the sizzle of the wok to your kitchen with authentic Indo-Chinese flavors.", "Fried Rice, Noodles, Manchurian"),
                    createChef("Chef Priya", "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop", "Bakery Desserts", 6, "Bakery", "A passionate baker turning simple ingredients into delightful sweet treats.", "Cakes, Brownies, Pastries"),
                    createChef("Chef Rakesh", "https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?w=500&auto=format&fit=crop", "Tandoori Specials", 12, "Tandoori", "Master of extreme heat and perfectly smoked tandoori dishes.", "Tandoori Chicken, Tandoori Roti, Seekh Kebabs"),
                    createChef("Chef Suresh", "https://images.unsplash.com/photo-1581331474665-a0b81ec1a9ad?w=500&auto=format&fit=crop", "Home Style Meals", 15, "Comfort Food", "Creates simple, healthy, and incredibly comforting meals reminiscent of home.", "Dal Chawal, Aloo Gobi, Roti, Curd")
                );
                chefRepository.saveAll(chefs);
                System.out.println("Sample Chefs Created from fallback data!");
            }
        };
    }

    private Chef createChef(String name, String imageUrl, String specialDish, int exp, String cuisine, String description, String knownDishes) {
        Chef chef = new Chef();
        chef.setName(name);
        chef.setImageUrl(imageUrl);
        chef.setSpecialDish(specialDish);
        chef.setExperienceYears(exp);
        chef.setCuisine(cuisine);
        chef.setDescription(description);
        chef.setKnownDishes(knownDishes);
        chef.setEmail(name.toLowerCase().replace(" ", ".") + "@hldp.com");
        chef.setPassword("123456");
        chef.setAvailabilityStatus("AVAILABLE");
        return chef;
    }
}
