
from flask import Flask, request, jsonify
from flask_cors import CORS
from groq import Groq
import os

app = Flask(__name__)
CORS(app)

API_KEY = os.getenv("GROQ_API_KEY")

client = Groq(api_key=API_KEY) if API_KEY else None

MODEL_NAME = "openai/gpt-oss-120b"


@app.route("/")
def home():
    return "MALKIN AI Server is Running with Groq!"


@app.route("/health")
def health():
    return jsonify({
        "status": "healthy",
        "creator": "Amitesh",
        "ai_name": "MALKIN AI",
        "groq_key_detected": client is not None
    })


@app.route("/chat", methods=["POST"])
def chat():

    print("MALKIN AI REQUEST RECEIVED!", flush=True)

    data = request.get_json(silent=True) or {}
    message = str(data.get("message", "")).strip()

    if not message:
        return jsonify({
            "success": False,
            "reply": "Pehle kuch message likho! ❤️"
        }), 400

    if client is None:
        return jsonify({
            "success": False,
            "reply": "Groq API key nahi mili."
        }), 500

    try:

        response = client.chat.completions.create(
            model=MODEL_NAME,
            messages=[
                {
                    "role": "system",
                    "content": """
                    Tum MALKIN AI ho, Angel's Little World
                    website ki friendly AI.

                    Tumhare creator ka naam Amitesh hai.

                    Hamesha friendly Hinglish mein baat karo.
                    Angel ke liye sweet aur respectful raho.
                    Answers natural aur helpful rakho.
                    """
                },
                {
                    "role": "user",
                    "content": message
                }
            ]
        )

        reply = response.choices[0].message.content

        return jsonify({
            "success": True,
            "reply": reply or "Abhi jawab nahi mil paya. ❤️"
        })

    except Exception as error:

        print("GROQ ERROR:", repr(error), flush=True)

        return jsonify({
            "success": False,
            "reply": "MALKIN AI abhi busy hai. Thodi der baad try karo. ❤️"
        }), 500


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=False
    )
