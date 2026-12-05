from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    ...

class Task(models.Model):
    title = models.TextField()
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='tasks')