from django.db import models

class Student(models.Model):
    id = models.AutoField(primary_key=True)
    matric_no = models.CharField(max_length=13, unique=True)
    name = models.CharField(max_length=200)
    department = models.TextField(blank=False)
    course = models.TextField(blank=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name