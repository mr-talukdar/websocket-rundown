# Websocket Rundown

A lightweight browser chat room powered by FastAPI and WebSockets.

## Run locally

```bash
uv run uvicorn websocket_rundown.main:app --reload
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000) or [http://127.0.0.1:8000/chat](http://127.0.0.1:8000/chat). Open the page in multiple browser tabs to exchange messages.

The chat page is served at `/` and `/chat`, static assets are served from `/static`, and the WebSocket endpoint is `/ws`.