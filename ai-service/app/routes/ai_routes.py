from flask import Blueprint, request, jsonify

from app.services.lot_parser import parse_lot_text


ai_bp = Blueprint("ai", __name__)


# ============================================================
# HEALTH CHECK
# ============================================================

@ai_bp.route("/health", methods=["GET"])
def health():

    return jsonify({
        "success": True,
        "service": "SHESETU AI Service",
        "status": "running"
    })


# ============================================================
# TEXT → LOT
# ============================================================

@ai_bp.route("/text-to-lot", methods=["POST"])
def text_to_lot():

    try:

        data = request.get_json()

        if not data:

            return jsonify({
                "success": False,
                "message": "Request body is required"
            }), 400

        text = data.get("text")

        if not text:

            return jsonify({
                "success": False,
                "message": "Text is required"
            }), 400

        lot = parse_lot_text(text)

        return jsonify({
            "success": True,
            "data": {
                "input_text": text,
                "lot": lot
            }
        })

    except ValueError as e:

        return jsonify({
            "success": False,
            "message": str(e)
        }), 400

    except Exception as e:

        return jsonify({
            "success": False,
            "message": "Internal server error",
            "error": str(e)
        }), 500