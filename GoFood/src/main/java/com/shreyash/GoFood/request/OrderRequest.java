package com.shreyash.GoFood.request;

import com.shreyash.GoFood.model.Address;
import lombok.Data;

@Data
public class OrderRequest {

    private Long restaurantId;
    private Address deliveryAddress;
}
