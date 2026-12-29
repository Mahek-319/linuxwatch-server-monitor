from flask import Flask, jsonify, send_from_directory
from monitor import get_system_metrics

app = Flask(
    __name__,
    static_folder="../frontend",
    static_url_path=""
)


@app.route("/")
def home():
    return send_from_directory(app.static_folder, "index.html")


@app.route("/api/metrics")
def metrics():
    return jsonify(get_system_metrics())


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
