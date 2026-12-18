# Websocket Rundown

A lightweight browser chat room built with FastAPI and WebSockets. The page lets you choose a display name and exchange live messages with other people connected to the same app instance.

## Requirements

- Python 3.14 or newer
- [uv](https://docs.astral.sh/uv/)

## Run locally

From the repository root, start the development server:

```bash
uv run uvicorn websocket_rundown.main:app --reload
```

`uv` installs the project dependencies from the lock file when needed. Open [http://127.0.0.1:8000](http://127.0.0.1:8000) in your browser. Open the page in another tab or browser to try a conversation.

## Using the chat

1. Enter a display name.
2. Type a message and press **Enter** or select the send button. Use **Shift+Enter** for a new line.
3. Messages are broadcast to the other clients connected to this app instance.

The sender sees their own message immediately. Messages are not stored, so they disappear when the page is refreshed or the server restarts. All clients share the same room.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Chat homepage |
| `/chat` | Chat homepage |
| `/static/` | Static UI files |
| `/ws` | WebSocket connection used by the chat |