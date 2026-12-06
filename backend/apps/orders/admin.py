from django.contrib import admin

from .models import Order


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ("id", "customer_name", "contact_platform", "product_snapshot", "receive_network",
                    "total_php", "status", "created_at")
    list_editable = ("status",)
    list_filter = ("status", "contact_platform", "created_at")
    search_fields = ("customer_name", "contact_handle", "wallet_address")
    readonly_fields = ("product_snapshot", "created_at", "updated_at")
