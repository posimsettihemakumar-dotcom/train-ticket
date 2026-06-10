from rest_framework import generics
from rest_framework.permissions import AllowAny
from .models import Train
from .serializers import TrainSerializer


class TrainListView(generics.ListAPIView):
    queryset = Train.objects.all()
    serializer_class = TrainSerializer
    permission_classes = [AllowAny]


class TrainSearchView(generics.ListAPIView):
    serializer_class = TrainSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        source = self.request.GET.get('source', '')
        destination = self.request.GET.get('destination', '')

        return Train.objects.filter(
            source__icontains=source,
            destination__icontains=destination
        )