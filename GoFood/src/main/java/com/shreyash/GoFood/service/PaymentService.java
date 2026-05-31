package com.shreyash.GoFood.service;

import com.shreyash.GoFood.model.Order;
import com.shreyash.GoFood.responce.PaymentResponce;
import com.stripe.exception.StripeException;


public interface PaymentService {
    public PaymentResponce createPaymentLink(Order order) throws StripeException;
}
