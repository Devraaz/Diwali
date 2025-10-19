from django.db import models
import uuid

# Create your models here.
class Greeting(models.Model):
    uuid = models.UUIDField(default=uuid.uuid4, editable=False, unique=True)
    sender_name = models.CharField(max_length=100)
    message = models.TextField(blank=True)  # new message field
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.sender_name} - {self.uuid}"
    
    