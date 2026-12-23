from django.db import models

# Create your models here.
class Movie (models.Model):
    title = models.CharField(max_length=200)
    director = models.CharField(max_length=200)
    genre = models.CharField(max_length=200)
    release_year = models.IntegerField()
    duration = models.CharField(max_length=10)
    rating = models.FloatField(default=0)
    description = models.TextField()
    poster = models.ImageField(upload_to='movies/', blank=True, null=True)

    def __str__(self):
        return self.title