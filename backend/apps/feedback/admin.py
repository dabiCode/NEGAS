from django.contrib import admin
from django.utils.html import format_html

from .models import Feedback


@admin.register(Feedback)
class FeedbackAdmin(admin.ModelAdmin):
    list_display = ("display_name", "rating", "short_comment", "thumbnail", "is_approved", "created_at")
    list_editable = ("is_approved",)
    list_filter = ("is_approved", "rating")
    search_fields = ("name", "comment")
    actions = ["approve", "hide"]
    readonly_fields = ("preview",)

    @admin.display(description="Name", ordering="name")
    def display_name(self, obj):
        return obj.display_name

    @admin.display(description="Picture")
    def thumbnail(self, obj):
        if not obj.photo:
            return "-"
        return format_html('<a href="{0}" target="_blank"><img src="{0}" style="height:40px;border-radius:4px"></a>',
                           obj.photo.url)

    @admin.display(description="Picture preview")
    def preview(self, obj):
        if not obj.photo:
            return "No picture"
        return format_html('<a href="{0}" target="_blank"><img src="{0}" style="max-height:300px;border-radius:6px"></a>',
                           obj.photo.url)

    @admin.display(description="Comment")
    def short_comment(self, obj):
        return obj.comment[:80] + ("…" if len(obj.comment) > 80 else "")

    @admin.action(description="Approve selected feedback")
    def approve(self, request, queryset):
        queryset.update(is_approved=True)

    @admin.action(description="Hide selected feedback")
    def hide(self, request, queryset):
        queryset.update(is_approved=False)
