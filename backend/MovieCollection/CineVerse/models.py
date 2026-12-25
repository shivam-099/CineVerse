from django.db import models

# Create your models here.
class Movie (models.Model):
    title = models.CharField(max_length=200)
    director = models.CharField(max_length=200)
    genre = models.CharField(max_length=200)
    release_year = models.IntegerField()
    duration = models.CharField(max_length=100)
    rating = models.FloatField(default=0)
    description = models.TextField()
    poster = models.ImageField(upload_to='movies/', blank=True, null=True)
    studio = models.CharField(null=True, blank=True, max_length=100)
    cast = models.TextField(blank=True, null=True)
    language = models.CharField(max_length=50, blank=True, null=True)
    TYPE_CHOICES = [
        ('movie', 'Movie'),
        ('tv_show', 'TV Show'),
    ]
    type = models.CharField(max_length=100, blank=True, null=True, choices=TYPE_CHOICES, default= "movie")
    

    def __str__(self):
        return self.title