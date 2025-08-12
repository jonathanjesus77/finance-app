from django.urls import path
from .views import home, transactions
urlpatterns = [
    path('home/', home, name='finance_home'),
    path('transactions/', transactions, name='finance_transactions'),
]