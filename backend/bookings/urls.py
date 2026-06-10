from django.urls import path

from .views import (
    BookTicketView,
    BookingHistoryView,
    CancelBookingView,
    DashboardView,
    DownloadTicketView,
)

urlpatterns = [
    path(
        "book/",
        BookTicketView.as_view(),
        name="book-ticket"
    ),

    path(
        "history/",
        BookingHistoryView.as_view(),
        name="booking-history"
    ),

    path(
        "cancel/<int:pk>/",
        CancelBookingView.as_view(),
        name="cancel-booking"
    ),

    path(
        "ticket/<int:pk>/",
        DownloadTicketView.as_view(),
        name="download-ticket"
    ),

    path(
        "dashboard/",
        DashboardView.as_view(),
        name="dashboard"
    ),
]