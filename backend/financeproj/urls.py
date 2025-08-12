from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('accounts/', include('django.contrib.auth.urls')),  # /accounts/login, logout, password_change etc
    path('api/', include('core.urls')),                      # DRF API
    path('finance/', include('finance.urls')),               # Pages
]