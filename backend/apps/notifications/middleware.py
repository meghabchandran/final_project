from http.cookies import SimpleCookie
from urllib.parse import parse_qs

from channels.db import database_sync_to_async
from channels.middleware import BaseMiddleware
from django.contrib.auth import get_user_model
from django.contrib.auth.models import AnonymousUser
from rest_framework_simplejwt.tokens import AccessToken


@database_sync_to_async
def get_user(token):
    try:
        user_id = AccessToken(token)["user_id"]
        return get_user_model().objects.get(id=user_id)
    except Exception:
        return AnonymousUser()


def _token_from_scope(scope):
    headers = dict(scope.get("headers", []))
    cookie_header = headers.get(b"cookie", b"").decode()
    if cookie_header:
        cookie = SimpleCookie()
        cookie.load(cookie_header)
        if "access_token" in cookie:
            return cookie["access_token"].value
    query = parse_qs(scope["query_string"].decode())
    return query.get("token", [None])[0]


class JWTAuthMiddleware(BaseMiddleware):
    async def __call__(self, scope, receive, send):
        token = _token_from_scope(scope)
        scope["user"] = await get_user(token) if token else AnonymousUser()
        return await super().__call__(scope, receive, send)