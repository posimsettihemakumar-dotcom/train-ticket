from django.shortcuts import render
import razorpay

client = razorpay.Client(
    auth=("KEY_ID", "SECRET_KEY")
)
order = client.order.create({
    "amount": 50000,
    "currency": "INR",
    "payment_capture": 1
})
