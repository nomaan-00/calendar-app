from flask import Flask, render_template, jsonify

app = Flask(__name__)

# 🇮🇳 Real Indian Holidays for 2025
HOLIDAYS = {
    "2025-01-01": "New Year's Day",
    "2025-01-26": "Republic Day",
    "2025-03-17": "Holi",
    "2025-03-29": "Good Friday",
    "2025-04-10": "Eid al-Fitr",
    "2025-05-01": "Labour Day",
    "2025-08-15": "Independence Day",
    "2025-10-02": "Gandhi Jayanti",
    "2025-10-20": "Dussehra",
    "2025-10-31": "Diwali",
    "2025-11-02": "Bhai Dooj",
    "2025-12-25": "Christmas Day"
}

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/api/holidays')
def get_holidays():
    return jsonify(HOLIDAYS)

if __name__ == '__main__':
    app.run(debug=True)
