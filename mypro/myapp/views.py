from django.shortcuts import render
from django.views import View

# Create your views here.
# class HomeView(View):
#     def get(self, request):
#         return render(request, 'home.html')

#     def post(self, request):
#         # Handle POST request logic here
#         return render(request, 'home.html')
    
# def home(request):
#     if request.method == 'POST':
#         # Handle POST request logic here
#         pass
#     else:
#         # Handle GET request logic here
#         pass

#     return render(request, 'home.html')

def home(request):
    return render(request, 'home.html')

def create(request):
    return render(request, 'create.html')

def edit(request):
    return render(request, 'edit.html')

def delete(request):
    return render(request, 'delete.html')