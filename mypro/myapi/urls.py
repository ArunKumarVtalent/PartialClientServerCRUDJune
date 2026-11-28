from django.urls import path
from .views import AllDepartments, CreateEmployee, DeleteEmployee, GetAllEmployees, GetEmployeeByEmailPassword, GetEmployeeById, MyAPIView, MyAPIView2, UpdateEmployee

urlpatterns = [
    path('myapi/', MyAPIView.as_view(), name='myapi'),
    path('myapi2/<str:Name>/', MyAPIView2.as_view(), name='myapi-with-name'),
    path('allemployees/', GetAllEmployees.as_view(), name='get-all-employees'),
    path('employeebyid/<int:empid>/', GetEmployeeById.as_view(), name='get-employee-by-id'),
    path('createemployee/', CreateEmployee.as_view(), name='create-employee'),
    path('updateemployee/<int:empid>/', UpdateEmployee.as_view(), name='update-employee'),
    path('deleteemployee/<int:empid>/', DeleteEmployee.as_view(), name='delete-employee'),
    path('alldepartments/', AllDepartments.as_view(), name='get-all-departments'),
    path('employeebyemailpassword', GetEmployeeByEmailPassword.as_view(), name='get-employee-by-email-password'),
    
]