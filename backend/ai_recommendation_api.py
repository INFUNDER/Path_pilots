# ai_recommendation_api.py

from flask import Flask, request, jsonify
from collections import Counter
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS so frontend can call this API

@app.route("/recommend", methods=["POST"])
def recommend_stream():
    data = request.json

    stream_answers = data.get("streamAnswers", [])
    aptitude_answers = data.get("aptitudeAnswers", [])

    # Count frequency of each stream code in streamAnswers
    stream_counts = Counter(stream_answers)
    aptitude_score = sum(aptitude_answers) if aptitude_answers else 0
    total_aptitude = len(aptitude_answers) if aptitude_answers else 1

    # Example: weight "SCI" stream by aptitude score ratio as a boost
    scores = {}
    for stream, count in stream_counts.items():
        boost = (aptitude_score / total_aptitude) * 0.5 if stream == "SCI" else 0
        scores[stream] = count + boost

    if not scores:
        return jsonify({
          "recommendation": None,
          "scores": {},
          "aptitudeScore": aptitude_score,
          "aptitudeTotal": total_aptitude
        })

    # Recommend highest scored stream
    recommended_stream = max(scores, key=scores.get)

    return jsonify({
        "recommendation": recommended_stream,
        "scores": scores,
        "aptitudeScore": aptitude_score,
        "aptitudeTotal": total_aptitude
    })

if __name__ == "__main__":
    # Run on localhost:5000
    app.run(debug=True, port=5000)
