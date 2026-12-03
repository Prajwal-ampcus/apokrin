import subprocess
import time
import json
import base64
import requests
import asyncio
import websockets
import os

CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
ARTIFACT_DIR = r"C:\Users\prajwal.narwade\.gemini\antigravity\brain\679f043e-54a8-4315-85c9-8569e0b40a9b"

async def capture_faqs():
    # Start Chrome with remote debugging
    proc = subprocess.Popen([
        CHROME_PATH,
        "--headless=new",
        "--remote-debugging-port=9225",
        "--window-size=1440,1600",
        "--disable-gpu",
        "http://localhost:3005"
    ])
    
    await asyncio.sleep(2)
    
    try:
        resp = requests.get("http://127.0.0.1:9225/json")
        tabs = resp.json()
        ws_url = tabs[0]["webSocketDebuggerUrl"]
        
        async with websockets.connect(ws_url, max_size=50*1024*1024) as ws:
            msg_id = 1
            
            async def send_cmd(method, params=None):
                nonlocal msg_id
                cid = msg_id
                msg_id += 1
                payload = {"id": cid, "method": method}
                if params:
                    payload["params"] = params
                await ws.send(json.dumps(payload))
                while True:
                    res = await ws.recv()
                    data = json.loads(res)
                    if data.get("id") == cid:
                        return data.get("result", {})

            await send_cmd("Page.enable")
            await send_cmd("DOM.enable")
            await asyncio.sleep(2)
            
            # Scroll to #faq
            await send_cmd("Runtime.evaluate", {
                "expression": "document.querySelector('#faq').scrollIntoView();"
            })
            await asyncio.sleep(1)

            # Capture initial FAQ view (Q1 open by default)
            res = await send_cmd("Page.captureScreenshot", {"format": "png"})
            with open(os.path.join(ARTIFACT_DIR, "faq_q1_open.png"), "wb") as f:
                f.write(base64.b64decode(res["data"]))
            print("Captured faq_q1_open.png")

            # Click Q2 ('faq-technologies')
            await send_cmd("Runtime.evaluate", {
                "expression": "document.querySelector('#faq-trigger-faq-technologies').click();"
            })
            await asyncio.sleep(0.5)
            res = await send_cmd("Page.captureScreenshot", {"format": "png"})
            with open(os.path.join(ARTIFACT_DIR, "faq_q2_open.png"), "wb") as f:
                f.write(base64.b64decode(res["data"]))
            print("Captured faq_q2_open.png")

            # Click Q3 ('faq-industries')
            await send_cmd("Runtime.evaluate", {
                "expression": "document.querySelector('#faq-trigger-faq-industries').click();"
            })
            await asyncio.sleep(0.5)
            res = await send_cmd("Page.captureScreenshot", {"format": "png"})
            with open(os.path.join(ARTIFACT_DIR, "faq_q3_open.png"), "wb") as f:
                f.write(base64.b64decode(res["data"]))
            print("Captured faq_q3_open.png")

            # Click Q4 ('faq-government')
            await send_cmd("Runtime.evaluate", {
                "expression": "document.querySelector('#faq-trigger-faq-government').click();"
            })
            await asyncio.sleep(0.5)
            res = await send_cmd("Page.captureScreenshot", {"format": "png"})
            with open(os.path.join(ARTIFACT_DIR, "faq_q4_open.png"), "wb") as f:
                f.write(base64.b64decode(res["data"]))
            print("Captured faq_q4_open.png")

            # Click Q5 ('faq-careers')
            await send_cmd("Runtime.evaluate", {
                "expression": "document.querySelector('#faq-trigger-faq-careers').click();"
            })
            await asyncio.sleep(0.5)
            res = await send_cmd("Page.captureScreenshot", {"format": "png"})
            with open(os.path.join(ARTIFACT_DIR, "faq_q5_open.png"), "wb") as f:
                f.write(base64.b64decode(res["data"]))
            print("Captured faq_q5_open.png")

    finally:
        proc.terminate()

if __name__ == "__main__":
    asyncio.run(capture_faqs())
