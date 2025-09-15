from django.contrib import admin
from django import forms
from django.forms import PasswordInput
from .models import Employee

class EmployeeForm(forms.ModelForm):
    password = forms.CharField(widget=PasswordInput(render_value=False))
    class Meta:
        model = Employee
        fields = ["name", "position", "email", "password"]

@admin.register(Employee)
class EmployeeAdmin(admin.ModelAdmin):
    form = EmployeeForm
    list_display = ("id", "name", "position", "email")
    search_fields = ("name", "email", "position")

    # hash mật khẩu trước khi lưu
    def save_model(self, request, obj, form, change):
        raw = form.cleaned_data.get("password")
        if raw:
            obj.set_password(raw)
        super().save_model(request, obj, form, change)
