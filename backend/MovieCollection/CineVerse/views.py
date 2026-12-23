from django.shortcuts import render
from .models import Movie
from rest_framework import viewsets
from .serializer import MovieSerialzer

# Create your views here.
class MovieViewSet(viewsets.ModelViewSet):
    serializer_class = MovieSerialzer
    queryset = Movie.objects.all()