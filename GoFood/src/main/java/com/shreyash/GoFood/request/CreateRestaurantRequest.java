package com.shreyash.GoFood.request;

import com.shreyash.GoFood.model.Address;
import com.shreyash.GoFood.model.ContactInformation;
import lombok.Data;

import java.util.List;

@Data
public class CreateRestaurantRequest {
//    private long id;
    private String name;
    private String description;
    private Address address;
    private String cuisineType;
    private ContactInformation  contactInformation;
    private String openingHours;
    private List<String> images;

}
