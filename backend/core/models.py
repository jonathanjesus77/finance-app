from django.db import models
from django.contrib.auth.models import User
class Transaction(models.Model):
    TYPE_CHOICES = (('income','Receita'),('expense','Despesa'))
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='transactions')
    date = models.DateField()
    description = models.CharField(max_length=200)
    category = models.CharField(max_length=50)
    type = models.CharField(max_length=10, choices=TYPE_CHOICES)
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    class Meta: ordering = ['-date','-id']
    def __str__(self): return f"{self.date} {self.type} {self.amount}"