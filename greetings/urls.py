from django.urls import path
from . import views

urlpatterns = [
    path('', views.greeting_form, name='greeting_form'),
    path('greet/<uuid:uuid>/', views.show_greeting, name='show_greeting'),
]