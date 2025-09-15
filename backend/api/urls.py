from django.urls import path
from .views import health
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import health, EmployeeViewSet, login

urlpatterns = [path("health/", health)]


router = DefaultRouter()
router.register(r"employees", EmployeeViewSet, basename="employee")

urlpatterns = [
    path("health/", health),
    path("auth/login/", login),
    path("", include(router.urls)),
]
