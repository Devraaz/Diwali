from django.contrib import admin
from .models import Greeting

@admin.register(Greeting)
class GreetingAdmin(admin.ModelAdmin):
    list_display = ('id', 'sender_name', 'created_at')
    search_fields = ('sender_name',)
    ordering = ('-created_at',)