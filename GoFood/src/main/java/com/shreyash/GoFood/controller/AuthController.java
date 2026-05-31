package com.shreyash.GoFood.controller;

import com.shreyash.GoFood.config.JwtProvider;
import com.shreyash.GoFood.model.Cart;
import com.shreyash.GoFood.model.USER_ROLE;
import com.shreyash.GoFood.model.User;
import com.shreyash.GoFood.repository.CartRepository;
import com.shreyash.GoFood.repository.UserRepository;
import com.shreyash.GoFood.request.LoginRequest;
import com.shreyash.GoFood.responce.AuthResponce;
import com.shreyash.GoFood.service.CustomerUserDetailsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Collection;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private JwtProvider jwtProvider;

    @Autowired
    private CustomerUserDetailsService customerUserDetailsService;

    @Autowired
    private CartRepository cartRepository;

    @PostMapping("/signup")
    public ResponseEntity<AuthResponce> CreateUserHandler(@RequestBody User user) throws Exception {

        User isEmailExist = userRepository.findByEmail(user.getEmail());
        if(isEmailExist != null)
        {
            throw new Exception("Email already exists");
        }

        User createUser = new User();
        createUser.setEmail(user.getEmail());
        createUser.setFullName(user.getFullName());
        createUser.setRole(user.getRole());
        createUser.setPassword(passwordEncoder.encode(user.getPassword()));

        User savedUser = userRepository.save(createUser);

        Cart cart = new Cart();
        cart.setCustomer(savedUser);
        cartRepository.save(cart);

        Authentication authentication = authenticate(user.getEmail(), user.getPassword());
        SecurityContextHolder.getContext().setAuthentication(authentication);


        String Jwt = jwtProvider.generateToken(authentication);
        AuthResponce authResponce = new AuthResponce();
        authResponce.setJwt(Jwt);
        authResponce.setMessage("Registered successfully");
        authResponce.setRole(savedUser.getRole());

        return new ResponseEntity<>(authResponce,HttpStatus.CREATED);
    }

    @PostMapping("/signin")
    public ResponseEntity<AuthResponce> signin(@RequestBody LoginRequest req){

        String username = req.getEmail();
        String password = req.getPassword();

        Authentication authentication = authenticate(username, password);
        Collection<? extends GrantedAuthority> authorities = authentication.getAuthorities();
        String role = authorities.isEmpty()?null : authorities.iterator().next().getAuthority();
        String Jwt = jwtProvider.generateToken(authentication);
        AuthResponce authResponce = new AuthResponce();
        authResponce.setJwt(Jwt);
        authResponce.setMessage("login successfully");
        authResponce.setRole(USER_ROLE.valueOf(role));

        return new ResponseEntity<>(authResponce,HttpStatus.OK);
    }

    private UsernamePasswordAuthenticationToken authenticate(String username, String password) {

        UserDetails userDetails = customerUserDetailsService.loadUserByUsername(username);
        if(userDetails == null){
            throw new BadCredentialsException("Invalid username");
        }

        if(!passwordEncoder.matches(password,userDetails.getPassword())){
            throw new BadCredentialsException("Invalid password");
        }

        return new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());
    }

}
