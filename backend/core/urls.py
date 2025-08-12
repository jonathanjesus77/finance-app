from django.urls import path
from .views import RegisterView, TransactionListCreate, TransactionDetail, summary
urlpatterns = [
    path('auth/register/', RegisterView.as_view()),
    path('transactions/', TransactionListCreate.as_view()),
    path('transactions/<int:pk>/', TransactionDetail.as_view()),
    path('summary/', summary),
]