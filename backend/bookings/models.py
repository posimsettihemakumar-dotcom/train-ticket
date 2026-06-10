from django.db import models
from django.conf import settings
from trains.models import Train

class Booking(models.Model):

    STATUS = (
        ('Booked', 'Booked'),
        ('Cancelled', 'Cancelled'),
    )

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )

    train = models.ForeignKey(
        Train,
        on_delete=models.CASCADE
    )

    passengers = models.IntegerField()

    total_amount = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    booking_date = models.DateTimeField(
        auto_now_add=True
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS,
        default='Booked'
    )