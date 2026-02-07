from flask import Flask
from flask_cors import CORS
import subprocess
import sys
import os

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return "Server running"

@app.route("/run-surveillance", methods=["GET"])
def run_surveillance():
    file_path = r"C:\Users\sachi\OneDrive\Desktop\smart-surveilance-yolo-main\main_and_database.py"
    folder_path = os.path.dirname(file_path)

    subprocess.Popen(
        [sys.executable, file_path],
        cwd=folder_path,
        creationflags=subprocess.CREATE_NEW_CONSOLE
    )

    return "Surveillance started!"

if __name__ == "__main__":
    app.run(debug=True, use_reloader=False)
