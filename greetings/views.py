from django.shortcuts import render, redirect, get_object_or_404
from .models import Greeting
from django.urls import reverse

def greeting_form(request):
    if request.method == 'POST':
        sender = request.POST.get('sender_name')
        message = request.POST.get('message', '')
        g = Greeting.objects.create(sender_name=sender, message=message)
        return redirect(reverse('show_greeting', args=[g.uuid]))
    return render(request, 'form.html')


def show_greeting(request, uuid):
    greeting = get_object_or_404(Greeting, uuid=uuid)
    return render(request, 'index.html', {'greeting': greeting})