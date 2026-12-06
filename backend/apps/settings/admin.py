from django.contrib import admin
from django.shortcuts import redirect
from django.urls import reverse

from .models import SiteSettings


@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    fieldsets = (
        ("Brand", {"fields": ("brand_name", "tagline", "announcement", "about_text")}),
        ("Contact links", {"fields": ("facebook_name", "facebook_url", "messenger_url", "discord_url", "discord_instructions")}),
    )

    def has_add_permission(self, request):
        return False

    def has_delete_permission(self, request, obj=None):
        return False

    def changelist_view(self, request, extra_context=None):
        # There is only one settings row, so skip the list and open it directly.
        obj = SiteSettings.load()
        return redirect(reverse("admin:site_settings_sitesettings_change", args=[obj.pk]))
