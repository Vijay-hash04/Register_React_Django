from django.contrib.auth.models import User
from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(["POST"])
def register(request):

    username = request.data.get("username")
    password = request.data.get("password")

    print(request.data)

    if User.objects.filter(username=username).exists():
        return Response({"message": "Username already exists"}, status=400)

    User.objects.create_user(
        username=username,
        password=password
    )

    return Response({"message": "User Registered Successfully"})