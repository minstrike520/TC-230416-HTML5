# coding: utf-8
from flask import Flask, render_template
from flask_socketio import SocketIO
import configs
import json

app = Flask(__name__)
app.config.from_object(configs)
socketio = SocketIO(app)

with open("static/stages/stage1.json") as f:
    data = json.load(f)

sprites_data = data["sprites"]

@app.route('/')
def index():
    return render_template("index.html")

@app.route('/stage1')
def get_data():
    return {**data}

@socketio.on('connect')
def connect():
    print("Client connected")

@socketio.on("disconnect")
def disconnect():
    print("Client disconnected")

if __name__ == "__main__":
    socketio.run(app=app, host='0.0.0.0', port=80)

# render_template 只能在flask的裝飾符包裝的函數底下執行。
# eventlet 必須安裝