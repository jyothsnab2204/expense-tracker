from flask import Flask
import sys, os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from flask_cors import CORS
from backend.auth_routes import auth
from backend.expenses import expenses
import backend.config as config
from backend.database import init_db   # <-- FIXED HERE

app = Flask(__name__)
app.secret_key = config.SECRET_KEY

CORS(app, supports_credentials=True)

app.register_blueprint(auth, url_prefix="/auth")
app.register_blueprint(expenses, url_prefix="/expenses")

@app.route("/")
def home():
    return "Backend Running"

if __name__ == "__main__":
    init_db()
    app.run(debug=True)
