from tokenize import Name

from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .models import Employee, Department, ErrorLog
from .serializer import EmployeeSerializer, DepartmentSerializer

# Create your views here.
class MyAPIView(APIView):
    def get(self, request):
        data = {"message": "Hello, World!"}
        return Response(data, status=status.HTTP_200_OK)

    def post(self, request):
        name = request.data.get('name', 'Earth')
        data = {"message": f"Hello, {name}!"}
        return Response(data, status=status.HTTP_201_CREATED)

    def put(self, request):
        name = request.data.get('name', 'Earth')
        data = {"message": f"Hello, {name}! (updated)"}
        return Response(data, status=status.HTTP_200_OK)

    def delete(self, request, name=None):
        data = {"message": f"Goodbye, World! (Deleted) {name}"}
        return Response(data, status=status.HTTP_204_NO_CONTENT)
    
class MyAPIView2(APIView):
    def get(self, request, Name = None):
        data = {"message": f"Hello, {Name}!"}
        return Response(data, status=status.HTTP_200_OK)

class GetAllEmployees(APIView):
    def get(self, request):
        try:
            empList = Employee.objects.all()
            if empList.exists():
                serializer = EmployeeSerializer(empList, many=True)
                return Response(serializer.data, status=status.HTTP_200_OK)
            return Response("There are no employees available.", status=status.HTTP_404_NOT_FOUND)
        except Exception as e:
            # Log the error in ErrorLog in Files
            # Logging the error in the database
            # error_log = ErrorLog(ErrorMessage=str(e))
            # error_log.save()
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class GetEmployeeById(APIView):
    def get(self, request, empid):
        try:
            emp = Employee.objects.get(EmpId=empid)
            serializer = EmployeeSerializer(emp)
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Employee.DoesNotExist:
            return Response(
                {"error": "Employee not found."},
                status=status.HTTP_404_NOT_FOUND,
            )


class CreateEmployee(APIView):
     def post(self, request):
        serializer = EmployeeSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(f"Record created successfully.\n{serializer.data}", status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class UpdateEmployee(APIView):
    def put(self, request, empid):
        try:
            emp = Employee.objects.get(EmpId=empid)
            serializer = EmployeeSerializer(emp, data=request.data)
            if serializer.is_valid():
                serializer.save()
                return Response(f"Record updated successfully.\n{serializer.data}", status=status.HTTP_200_OK)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        except Employee.DoesNotExist:
            return Response("Employee not found.", status=status.HTTP_404_NOT_FOUND)


class DeleteEmployee(APIView):
    def delete(self, request, empid):
        try:
            emp = Employee.objects.get(EmpId=empid)
            if not emp:
                return Response("Employee not found.", status=status.HTTP_404_NOT_FOUND)
            emp.delete()
            return Response(f"Record deleted successfully.", status=status.HTTP_200_OK)
        except Employee.DoesNotExist:
            return Response("Employee not found.", status=status.HTTP_404_NOT_FOUND)


class AllDepartments(APIView):
    def get(self, request):
        deptList = Department.objects.all()
        if deptList.exists():
            serializer = DepartmentSerializer(deptList, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(status=status.HTTP_404_NOT_FOUND)

class GetEmployeeByEmailPassword(APIView):
    def get(self, request):
        email = request.query_params.get('email')
        password = request.query_params.get('password')
        try:
            emp = Employee.objects.filter(Email=email, Password=password).first()
            if not emp:
                return Response("Employee not found.", status=status.HTTP_404_NOT_FOUND)
            serializer = EmployeeSerializer(emp)
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Employee.DoesNotExist:
            return Response("Employee not found.", status=status.HTTP_404_NOT_FOUND)
