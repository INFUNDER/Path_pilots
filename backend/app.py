from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

stream_mapping = {
    "SCI": "Science",
    "ARTS": "Arts",
    "COMM": "Commerce",
    "VOC": "Vocational"
}


@app.route("/")
def home():
    return "Flask backend running!"


@app.route("/api/quiz", methods=["POST"])
def quiz():
    if request.method == "OPTIONS":
        # Preflight request, return OK with CORS headers added by flask-cors
        return jsonify({"status": "OK"}), 200

    print("API /api/quiz called")
    try:
        data = request.get_json(force=True)
        print("Received data:", data)
        answers = data.get("answers", [])
        freq = {}
        for code in answers:
            freq[code] = freq.get(code, 0) + 1
        top_code = max(freq, key=freq.get)
        print("Calculated stream:", stream_mapping[top_code])
        return jsonify({"stream": stream_mapping[top_code]})
    except Exception as e:
        print("Error processing request:", e)
        return jsonify({"error": str(e)}), 400


if __name__ == "__main__":
    app.run(debug=True)
