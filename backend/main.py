import os

from dotenv import load_dotenv
from flask import Flask, jsonify
from flask_cors import CORS

load_dotenv()

app = Flask(__name__)
CORS(app)


@app.route("/api/hello", methods=["GET"])
def hello():
    return jsonify({"message": "Hello from Flask API! 🎉"})


if __name__ == "__main__":
    port = int(os.getenv("VITE_BACKEND_PORT"))
    app.run(debug=True, port=port)
