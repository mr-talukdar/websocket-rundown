from fastapi import WebSocket, WebSocketDisconnect

from websocket_rundown.websocket.manager import ConnectionManager

manager = ConnectionManager()


async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    manager.active_connections.append(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            await manager.broadcast(data, websocket)
    except WebSocketDisconnect:
        manager.disconnect(websocket)
        print("Client Disconnected")
