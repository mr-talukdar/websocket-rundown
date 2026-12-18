from pathlib import Path

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from websocket_rundown.websocket.routes import websocket_endpoint

STATIC_DIR = Path(__file__).parent / "static"
app = FastAPI()

app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")


@app.get("/", include_in_schema=False)
@app.get("/chat", include_in_schema=False)
async def chat_homepage() -> FileResponse:
    return FileResponse(STATIC_DIR / "index.html")


app.add_api_websocket_route("/ws", websocket_endpoint)
