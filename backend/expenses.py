from flask import Blueprint, request, jsonify, session
from backend.database import get_db
import datetime

expenses = Blueprint("expenses", __name__)

@expenses.route("/add", methods=["POST"])
def add_expense():
    if "user_id" not in session:
        return jsonify({"error": "Not logged in"}), 401

    data = request.json
    amount = data["amount"]
    category = data["category"]
    note = data["note"]
    date = datetime.datetime.now().strftime("%Y-%m-%d")

    conn = get_db()
    cur = conn.cursor()
    cur.execute("""
        INSERT INTO expenses (user_id, amount, category, note, date)
        VALUES (?, ?, ?, ?, ?)
    """, (session["user_id"], amount, category, note, date))
    conn.commit()

    return jsonify({"message": "Expense added!"})


@expenses.route("/month", methods=["GET"])
def current_month():
    if "user_id" not in session:
        return jsonify({"error": "Not logged in"}), 401

    month = datetime.datetime.now().strftime("%Y-%m")

    conn = get_db()
    cur = conn.cursor()
    cur.execute("""
        SELECT * FROM expenses
        WHERE user_id = ? AND date LIKE ?
    """, (session["user_id"], f"{month}%"))

    rows = cur.fetchall()
    return jsonify([dict(row) for row in rows])
