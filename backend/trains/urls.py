from django.urls import path
from .views import TrainListView, TrainSearchView

urlpatterns = [
    path(
        "",
        TrainListView.as_view(),
        name="train-list"
    ),

    path(
        "search/",
        TrainSearchView.as_view(),
        name="train-search"
    ),
]