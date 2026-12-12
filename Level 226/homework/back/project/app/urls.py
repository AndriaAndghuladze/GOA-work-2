from rest_framework.routers import DefaultRouter
from .views import TaskViewSet, logout_view, UserViewSet , LoginViewSet
from django.urls import path, include


# თავისით ქმნის საჭირო endpoint ებს viewset ისთვის
router = DefaultRouter()
router.register('tasks', TaskViewSet, basename='task')
router.register('users', UserViewSet, basename='user')
router.register('login', LoginViewSet, basename='login')

urlpatterns = [
    path('', include(router.urls)),
    path('logout/', logout_view, name='logout')

]