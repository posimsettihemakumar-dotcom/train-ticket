from django.http import HttpResponse
from reportlab.pdfgen import canvas

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status

from django.contrib.auth import get_user_model

from .models import Booking
from .serializers import BookingSerializer
from trains.models import Train
import io
import qrcode

from reportlab.lib.utils import ImageReader

User = get_user_model()


class BookTicketView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        try:
            train = Train.objects.get(
                id=request.data["train"]
            )

            passengers = int(
                request.data["passengers"]
            )

            total_amount = (
                train.price * passengers
            )

            booking = Booking.objects.create(
                user=request.user,
                train=train,
                passengers=passengers,
                total_amount=total_amount,
                status="Booked"
            )

            serializer = BookingSerializer(
                booking
            )

            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        except Train.DoesNotExist:
            return Response(
                {"error": "Train not found"},
                status=status.HTTP_404_NOT_FOUND
            )


class BookingHistoryView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        bookings = Booking.objects.filter(
            user=request.user
        ).order_by("-booking_date")

        serializer = BookingSerializer(
            bookings,
            many=True
        )

        return Response(serializer.data)


class CancelBookingView(APIView):
    permission_classes = [IsAuthenticated]

    def patch(self, request, pk):
        try:
            booking = Booking.objects.get(
                id=pk,
                user=request.user
            )

            booking.status = "Cancelled"
            booking.save()

            return Response(
                {
                    "message":
                    "Ticket Cancelled Successfully"
                }
            )

        except Booking.DoesNotExist:
            return Response(
                {
                    "error":
                    "Booking Not Found"
                },
                status=status.HTTP_404_NOT_FOUND
            )


class DownloadTicketView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        try:
            booking = Booking.objects.get(
                id=pk,
                user=request.user
            )

            if booking.status == "Cancelled":
                return Response(
                    {
                        "error":
                        "Cancelled tickets cannot be downloaded"
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

            response = HttpResponse(
                content_type="application/pdf"
            )

            response[
                "Content-Disposition"
            ] = (
                f'attachment; '
                f'filename="ticket_{booking.id}.pdf"'
            )

            pdf = canvas.Canvas(response)

            pdf.setTitle(
                f"Ticket_{booking.id}"
            )

            pdf.setFont(
                "Helvetica-Bold",
                18
            )

            pdf.drawString(
                220,
                800,
                "Train Ticket"
            )

            pdf.setFont(
                "Helvetica",
                12
            )

            details = [
                f"Booking ID: {booking.id}",
                f"Train Name: {booking.train.train_name}",
                f"Passengers: {booking.passengers}",
                f"Amount: ₹{booking.total_amount}",
                f"Status: {booking.status}",
                (
                    "Booking Date: "
                    f"{booking.booking_date.strftime('%d-%m-%Y %H:%M')}"
                ),
            ]

            y = 740

            for detail in details:
                pdf.drawString(
                    50,
                    y,
                    detail
                )

                y -= 40

            qr_data = (
                f"Booking ID: {booking.id}\n"
                f"Train: {booking.train.train_name}\n"
                f"Passengers: {booking.passengers}\n"
                f"Amount: ₹{booking.total_amount}"
            )

            qr = qrcode.make(qr_data)

            buffer = io.BytesIO()

            qr.save(
                buffer,
                format="PNG"
            )

            buffer.seek(0)

            pdf.drawImage(
                ImageReader(buffer),
                400,
                550,
                width=120,
                height=120
            )

            pdf.showPage()
            pdf.save()

            return response

        except Booking.DoesNotExist:
            return Response(
                {
                    "error":
                    "Booking not found"
                },
                status=status.HTTP_404_NOT_FOUND
            )
class DashboardView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        data = {
            "users": User.objects.count(),
            "trains": Train.objects.count(),
            "bookings": Booking.objects.count(),
        }

        return Response(data)