from django.contrib import admin

from .models import Product


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("name", "network", "min_price_php", "is_published", "is_featured", "updated_at")
    list_editable = ("min_price_php", "is_published", "is_featured")
    list_filter = ("network", "is_published", "is_featured")
    search_fields = ("name", "description")
    actions = ["publish", "unpublish"]

    @admin.action(description="Publish selected products")
    def publish(self, request, queryset):
        queryset.update(is_published=True)

    @admin.action(description="Unpublish selected products")
    def unpublish(self, request, queryset):
        queryset.update(is_published=False)
