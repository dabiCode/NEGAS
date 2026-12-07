from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path, re_path
from rest_framework.routers import DefaultRouter

from apps.feedback.views import FeedbackViewSet, ProofViewSet
from apps.networks.views import NetworkViewSet
from apps.products.views import ProductViewSet
from apps.settings.views import SiteSettingsView

admin.site.site_header = "NEGAS Admin"
admin.site.site_title = "NEGAS Admin"
admin.site.index_title = "Dashboard"
admin.site.site_url = settings.FRONTEND_URL  # "View site" opens the public (Vercel) site

# Trailing slash optional: Vercel's forwarding may drop it, and a redirect would loop.
router = DefaultRouter()
router.trailing_slash = "/?"
router.register("networks", NetworkViewSet, basename="network")
router.register("products", ProductViewSet, basename="product")
router.register("feedback", FeedbackViewSet, basename="feedback")
router.register("proofs", ProofViewSet, basename="proof")

urlpatterns = [
    path("admin/", admin.site.urls),
    re_path(r"^api/settings/?$", SiteSettingsView.as_view(), name="site-settings"),
    path("api/", include(router.urls)),
]

# In production PythonAnywhere serves /static/ and /media/ itself (Web tab > Static files).
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
