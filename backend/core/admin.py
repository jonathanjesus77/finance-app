from django.contrib import admin
from .models import Transaction
@admin.register(Transaction)
class TransactionAdmin(admin.ModelAdmin):
    list_display = ('id','user','date','description','category','type','amount')
    search_fields = ('description','category')
    list_filter = ('type','category','date')