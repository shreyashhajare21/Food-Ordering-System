package com.shreyash.GoFood.service;

import com.shreyash.GoFood.model.User;

public interface UserService {
    public User findUserByJwtToken(String jwtToken) throws Exception;
    public User findUserByEmail(String email) throws Exception;
}
