from django.contrib.auth.decorators import login_required
from django.shortcuts import render

@login_required
def home(request):
    return render(request, 'finance/home.html')

@login_required
def transactions(request):
    return render(request, 'finance/transactions.html')