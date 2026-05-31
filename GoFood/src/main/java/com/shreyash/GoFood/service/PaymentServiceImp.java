package com.shreyash.GoFood.service;

import com.shreyash.GoFood.model.Order;
import com.shreyash.GoFood.responce.PaymentResponce;
import com.stripe.Stripe;
import com.stripe.exception.StripeException;
import com.stripe.model.checkout.Session;
import com.stripe.param.checkout.SessionCreateParams;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class PaymentServiceImp implements PaymentService {

    @Value("${stripe.api.key}")
    private String stripeSecretKey;

    @Override
    public PaymentResponce createPaymentLink(Order order) throws StripeException {

        Stripe.apiKey=stripeSecretKey;

        long amount = (order.getTotalAmount() != null) ? order.getTotalAmount() : 0L;

        SessionCreateParams params = SessionCreateParams.builder()
                .addPaymentMethodType(SessionCreateParams.PaymentMethodType.CARD)
                .setMode(SessionCreateParams.Mode.PAYMENT)
                .setSuccessUrl("http://localhost:3000/payment/success/" + order.getId())
                .setCancelUrl("http://localhost:3000/payment/failed")
                .addLineItem(SessionCreateParams.LineItem.builder()
                        .setQuantity(1L)
                        .setPriceData(SessionCreateParams.LineItem.PriceData.builder()
                                .setCurrency("usd")
                                .setUnitAmount(amount * 100) // Stripe expects cents
                                .setProductData(SessionCreateParams.LineItem.PriceData.ProductData.builder()
                                        .setName("GoFOOD")
                                        .build())
                                .build())
                        .build())
                .build();

        Session session= Session.create(params);

        PaymentResponce res = new PaymentResponce();
        res.setPayment_url(session.getUrl());

        return res;
    }
}
