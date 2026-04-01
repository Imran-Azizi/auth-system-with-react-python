from django.urls import path

from .views import (
    AdminOnlyDashboardView,
    ChangeUserRoleView,
    LoginView,
    LogoutView,
    ProfileView,
    RefreshView,
    RegisterView,
    UserListView,
)

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('refresh/', RefreshView.as_view(), name='token_refresh'),
    path('logout/', LogoutView.as_view(), name='logout'),
    path('profile/', ProfileView.as_view(), name='profile'),
    path('users/', UserListView.as_view(), name='users'),
    path('admin-dashboard/', AdminOnlyDashboardView.as_view(), name='admin_dashboard'),
    path('users/<int:user_id>/role/', ChangeUserRoleView.as_view(), name='change_role'),
]
