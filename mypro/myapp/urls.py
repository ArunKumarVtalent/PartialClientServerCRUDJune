from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('home/', views.home, name='home2'),
    path('create/', views.create, name='create'),
    path('edit/', views.edit, name='edit'),
    path('delete/', views.delete, name='delete'),
]