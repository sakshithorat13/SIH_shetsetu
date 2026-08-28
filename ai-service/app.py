from flask import Flask
from flask_cors import CORS

from app.routes.ai_routes import ai_bp


app = Flask(__name__)

CORS(app)


app.register_blueprint(
    ai_bp,
    url_prefix="/api/v1/ai"
)


@app.route("/")
def home():

    return {
        "message": "SHESETU AI Service",
        "status": "running"
    }


if __name__ == "__main__":

    from app.config import PORT

    app.run(
        host="0.0.0.0",
        port=PORT,
        debug=True
    )