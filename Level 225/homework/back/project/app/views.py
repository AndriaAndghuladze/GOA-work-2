from urllib import request

from django.contrib.auth import authenticate, login
from rest_framework import status
from rest_framework.response import Response
from rest_framework.viewsets import ModelViewSet
from django.contrib.auth import logout
from rest_framework.decorators import api_view, action
from .serializers import ChangePasswordSerializer, LoginSerializer, TaskSerializer, UserSerializer
from .models import Task, User
from rest_framework.permissions import IsAuthenticated
from django.contrib.auth import authenticate, login, logout

class TaskViewSet(ModelViewSet):
    queryset = Task.objects.all()
    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Task.objects.filter(user = self.request.user)
    
    def perform_create(self, serializer):
        serializer.save(user = self.request.user)

class UserViewSet(ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    
    http_method_names = ['get', 'post', 'put', 'patch'] 

    @action(detail=False, methods=['POST'], permission_classes=[IsAuthenticated], url_path='change-password')
    def change_password(self, request): 
        serializer = ChangePasswordSerializer(data=request.data)
        
        if serializer.is_valid():
            user = request.user
            
            if not user.check_password(serializer.data.get("old_password")):
                return Response({"old_password": ["Wrong password."]}, status=status.HTTP_400_BAD_REQUEST)
            
            user.set_password(serializer.data.get("new_password"))
            user.save()
            login(request, user)
            return Response({"message": "Password updated successfully"}, status=status.HTTP_200_OK)
            
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    
    @action(detail=False, methods=['GET', 'PUT', 'PATCH'])
    def me(self, request):
        if request.method == 'GET':
            serializer = self.get_serializer(request.user)
            return Response(serializer.data)
        
        
        elif request.method in ['PUT', 'PATCH']:
            serializer = self.get_serializer(request.user, data=request.data, partial=True)
            if serializer.is_valid():
                serializer.save()
                return Response(serializer.data)
            return Response(serializer.errors)

        
class LoginViewSet(ModelViewSet):
    serializer_class = LoginSerializer
    http_method_names = ['post']
    
    def create(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        username = serializer.validated_data['username']
        password = serializer.validated_data['password']
        
        user = authenticate(request, username=username, password=password)
        if user is not None:
            login(request, user)
            print(request.user)
            
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response({
            'error': "Couldn't find user"
        }, status=status.HTTP_400_BAD_REQUEST)
    

@api_view(['POST'])
def logout_view(request):
    logout(request)
    return Response({
        "message": "Log out succesful"
    })

