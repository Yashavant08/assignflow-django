from django.shortcuts import render


def home(request):
    """Render the main landing page for the assignment portal."""
    return render(request, "content/home.html")