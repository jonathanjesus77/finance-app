from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Transaction
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    class Meta: model = User; fields = ('username','email','password')
    def create(self, vd): return User.objects.create_user(**vd)
class TransactionSerializer(serializers.ModelSerializer):
    class Meta: model = Transaction; fields = ('id','date','description','category','type','amount')