from rest_framework import serializers
from .models import Booking

class BookingSerializer(serializers.ModelSerializer):
    train_name = serializers.CharField(
        source="train.train_name",
        read_only=True
    )

    class Meta:
        model = Booking
        fields = [
            "id",
            "train",
            "train_name",
            "user",
            "passengers",
            "total_amount",
            "booking_date",
            "status",
        ]
        read_only_fields = [
            "user",
            "total_amount",
            "booking_date",
            "train_name",
        ]