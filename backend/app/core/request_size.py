from starlette.responses import JSONResponse


class RequestSizeLimitMiddleware:
    """Reject oversized bodies, including chunked requests without Content-Length."""

    def __init__(self, app, max_bytes: int):
        self.app = app
        self.max_bytes = max_bytes

    async def __call__(self, scope, receive, send):
        if scope["type"] != "http":
            await self.app(scope, receive, send)
            return

        length = next(
            (value.decode("latin-1") for name, value in scope.get("headers", []) if name == b"content-length"),
            None,
        )
        if length and length.isdigit() and int(length) > self.max_bytes:
            response = JSONResponse(status_code=413, content={"detail": "Request body exceeds the 1 MB limit"})
            await response(scope, receive, send)
            return

        messages = []
        body_size = 0
        while True:
            message = await receive()
            if message["type"] != "http.request":
                messages.append(message)
                break
            body_size += len(message.get("body", b""))
            if body_size > self.max_bytes:
                response = JSONResponse(status_code=413, content={"detail": "Request body exceeds the 1 MB limit"})
                await response(scope, receive, send)
                return
            messages.append(message)
            if not message.get("more_body", False):
                break

        async def replay_receive():
            if messages:
                return messages.pop(0)
            return await receive()

        await self.app(scope, replay_receive, send)
