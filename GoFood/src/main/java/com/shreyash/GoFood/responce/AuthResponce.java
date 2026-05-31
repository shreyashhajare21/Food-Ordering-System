package com.shreyash.GoFood.responce;

import com.shreyash.GoFood.model.USER_ROLE;
import lombok.Data;

@Data
public class AuthResponce {

    private String Jwt;

    private String message;

    private USER_ROLE role;
}
