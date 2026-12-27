import random
from urllib import request

from django.core.mail import send_mail
from django.conf import settings

from django.contrib.auth import authenticate, login
from rest_framework import status
from rest_framework.response import Response
from rest_framework.viewsets import ModelViewSet
from django.contrib.auth import logout
from rest_framework.decorators import api_view, action
from .serializers import ChangePasswordSerializer, ForgotPasswordSerializer, LoginSerializer, TaskSerializer, UserSerializer, ResetPasswordSerializer
from .models import Task, User
from rest_framework.permissions import IsAuthenticated
from django.contrib.auth import authenticate, login, logout
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser

class TaskViewSet(ModelViewSet):
    queryset = Task.objects.all()
    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Task.objects.filter(user = self.request.user)
    
    def perform_create(self, serializer):
        serializer.save(user = self.request.user)

class UserViewSet(ModelViewSet):

    parser_classes = [
        MultiPartParser, FormParser, JSONParser
    ] 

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

    @action(detail=False, methods=['POST'], url_path='forgot-password')
    def forgot_password(self, request):
        serializer = ForgotPasswordSerializer(data=request.data)
        if serializer.is_valid():
            email = serializer.validated_data['email']
            user = User.objects.filter(email=email).first()

            if not user:
                return Response({'error': 'User with this email does not exist.'}, status=status.HTTP_400_BAD_REQUEST)

            code = str(random.randint(100000, 999999))
            user.reset_code = code
            user.save()

            send_mail(
                subject='Password Reset Code',
                message=f'Your reset code is: {code}',
                from_email=settings.EMAIL_HOST_USER,
                recipient_list=[email],
                fail_silently=False,
            )

            print("RESET CODE:", code)
            return Response({'message': 'Reset code sent.', 'code': code}, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    
    @action(detail=False, methods=['POST'], url_path='reset-password')
    def reset_password(self, request):
        serializer = ResetPasswordSerializer(data=request.data)
        if serializer.is_valid():
            email = serializer.validated_data['email']
            code = serializer.validated_data['code']
            new_password = serializer.validated_data['new_password']

            user = User.objects.filter(email=email, reset_code=code).first()

            if not user:
                return Response({'error': 'Invalid email or code.'}, status=status.HTTP_400_BAD_REQUEST)

            user.set_password(new_password)
            user.reset_code = None
            user.save()

            return Response({'message': 'Password reset successfully.'}, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


        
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

