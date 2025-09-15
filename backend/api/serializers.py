from rest_framework import serializers
from .models import Employee

class EmployeeSerializer(serializers.ModelSerializer):
    # ẩn khi GET, cho phép gửi khi POST/PUT/PATCH
    password = serializers.CharField(write_only=True, required=False, allow_blank=False)

    class Meta:
        model = Employee
        fields = ["id", "name", "position", "email", "password"]

    def create(self, validated_data):
        pwd = validated_data.pop("password", None)
        emp = Employee(**validated_data)
        if pwd:
            emp.set_password(pwd)
        emp.save()
        return emp

    def update(self, instance, validated_data):
        pwd = validated_data.pop("password", None)
        for k, v in validated_data.items():
            setattr(instance, k, v)
        if pwd:
            instance.set_password(pwd)
        instance.save()
        return instance
