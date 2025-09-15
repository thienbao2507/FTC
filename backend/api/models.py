from django.db import models
from django.contrib.auth.hashers import make_password, check_password   # <-- thêm

class Employee(models.Model):
    name = models.CharField(max_length=120)
    position = models.CharField(max_length=120)
    email = models.EmailField(unique=True, db_index=True)
    password = models.CharField(max_length=128)

    # thêm 2 tiện ích:
    def set_password(self, raw_password: str):
        self.password = make_password(raw_password)

    def check_password(self, raw_password: str) -> bool:
        return check_password(raw_password, self.password)
