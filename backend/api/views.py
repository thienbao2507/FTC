from django.http import JsonResponse
from rest_framework import viewsets, permissions, status
from rest_framework.decorators import api_view, permission_classes, authentication_classes
from rest_framework.response import Response
from .models import Employee
from .serializers import EmployeeSerializer

def health(request):
    return JsonResponse({"status": "ok"})


class EmployeeViewSet(viewsets.ModelViewSet):
    queryset = Employee.objects.all().order_by("id")
    serializer_class = EmployeeSerializer
    permission_classes = [permissions.AllowAny]  # dev; sau có thể siết lại

@api_view(["POST"])
@permission_classes([permissions.AllowAny])
@authentication_classes([])  # tránh CSRF khi không dùng session
def login(request):
    email = (request.data.get("email") or "").strip()
    password = request.data.get("password") or ""
    if not email or not password:
        return Response({"detail": "Missing email or password"}, status=400)

    try:
        # so sánh email không phân biệt hoa/thường
        emp = Employee.objects.get(email__iexact=email)
    except Employee.DoesNotExist:
        return Response({"detail": "Invalid credentials"}, status=400)

    # 1) ưu tiên kiểm tra hash
    ok = emp.check_password(password)

    # 2) fallback: nếu DB còn lưu plain text thì chấp nhận 1 lần và nâng cấp sang hash
    if not ok and emp.password and "$" not in emp.password and emp.password == password:
        emp.set_password(password)
        emp.save(update_fields=["password"])
        ok = True

    if not ok:
        return Response({"detail": "Invalid credentials"}, status=400)

    # thành công
    return Response({
        "id": emp.id,
        "name": emp.name,
        "email": emp.email,
        "position": emp.position,
        "success": True,
    }, status=200)