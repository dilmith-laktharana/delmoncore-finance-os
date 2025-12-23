from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from datetime import datetime

app = Flask(__name__)
CORS(app) # Allows your React frontend to talk to this API

# Database setup using SQLite (SQLAlchemy)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///finance.db'
db = SQLAlchemy(app)

# Expense Model - Matches your CV's 'SQL' and 'SQLAlchemy' skills
class Expense(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(100), nullable=False)
    amount = db.Column(db.Float, nullable=False)
    category = db.Column(db.String(50), nullable=False)
    date = db.Column(db.DateTime, default=datetime.utcnow)

with app.app_context():
    db.create_all() # Creates the database file automatically

@app.route('/api/expenses', methods=['GET'])
def get_expenses():
    expenses = Expense.query.all()
    return jsonify([{
        'id': e.id, 'title': e.title, 'amount': e.amount, 
        'category': e.category, 'date': e.date.strftime("%Y-%m-%d")
    } for e in expenses])

@app.route('/api/expenses', methods=['POST'])
def add_expense():
    data = request.json
    new_expense = Expense(
        title=data['title'], 
        amount=float(data['amount']), 
        category=data['category']
    )
    db.session.add(new_expense)
    db.session.commit()
    return jsonify({"message": "Expense added successfully!"}), 201

@app.route('/api/expenses/<int:id>', methods=['DELETE'])
def delete_expense(id):
    expense = Expense.query.get(id)
    if expense:
        db.session.delete(expense)
        db.session.commit()
        return jsonify({"message": "Expense deleted!"}), 200
    return jsonify({"error": "Expense not found"}), 404

if __name__ == '__main__':
    app.run(debug=True, port=5000)