import json
from http.server import BaseHTTPRequestHandler, HTTPServer

STATE = {"balance": 1000_000_000, "currency": "XSC", "active_round": None}

class Handler(BaseHTTPRequestHandler):
    def _cors(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")

    def do_OPTIONS(self):
        self.send_response(204)
        self._cors()
        self.end_headers()

    def do_POST(self):
        length = int(self.headers.get("Content-Length", 0))
        body = json.loads(self.rfile.read(length) or b"{}")
        if self.path == "/wallet/authenticate":
            payload = {
                "balance": {"amount": STATE["balance"], "currency": STATE["currency"]},
                "config": {"minBet": 200_000, "maxBet": 25_000_000, "stepBet": 200_000, "defaultBetLevel": 2, "betLevels": [200_000, 500_000, 1_000_000, 2_500_000, 5_000_000, 10_000_000, 25_000_000]},
                "round": STATE["active_round"],
            }
        elif self.path == "/wallet/play":
            amt = int(body.get("amount", 1_000_000))
            STATE["balance"] = max(0, STATE["balance"] - amt)
            STATE["active_round"] = {"amount": amt, "payoutMultiplier": 0, "active": False, "state": []}
            payload = {"balance": {"amount": STATE["balance"], "currency": STATE["currency"]}, "round": STATE["active_round"]}
        elif self.path == "/wallet/end-round":
            STATE["active_round"] = None
            payload = {"balance": {"amount": STATE["balance"], "currency": STATE["currency"]}}
        else:
            payload = {"balance": {"amount": STATE["balance"], "currency": STATE["currency"]}}
        raw = json.dumps(payload).encode()
        self.send_response(200)
        self._cors()
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def log_message(self, *args):
        return

HTTPServer(("127.0.0.1", 8001), Handler).serve_forever()