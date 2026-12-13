from channels.generic.websocket import AsyncJsonWebsocketConsumer


def role_group(role):
    # traffic_admin and traffic_staff share one group
    return "role_traffic" if role.startswith("traffic") else f"role_{role}"


class NotificationConsumer(AsyncJsonWebsocketConsumer):
    async def connect(self):
        user = self.scope["user"]
        if user.is_anonymous:
            await self.close(code=4401)
            return
        self.joined = [f"user_{user.id}", role_group(user.role)]
        for group in self.joined:
            await self.channel_layer.group_add(group, self.channel_name)
        await self.accept()

    async def disconnect(self, code):
        for group in getattr(self, "joined", []):
            await self.channel_layer.group_discard(group, self.channel_name)

    async def notify(self, event):
        await self.send_json(event["payload"])