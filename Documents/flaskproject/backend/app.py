from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/')
def index():
    return "Flask backend is up. POST /submit to send data."

@app.route('/submit', methods=['POST'])
def submit():
    data = request.get_json(force=True, silent=True) or request.form.to_dict()
    name = data.get('name')
    email = data.get('email')
    message = data.get('message')

    if not name or not email or not message:
        return jsonify({"status": "error", "message": "Missing field(s)", "received": data}), 400

    result = {
        "status": "success",
        "message": "Data received",
        "received": {
            "name": name,
            "email": email,
            "message": message
        }
    }
    return jsonify(result), 200

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)