import os
import datetime
from flask import Flask, request, jsonify, send_from_directory
from openpyxl import Workbook, load_workbook

app = Flask(__name__, static_folder='.')

EXCEL_FILE = 'Ovaego_Youth_Empowerment_Responses.xlsx'

def init_excel():
    if not os.path.exists(EXCEL_FILE):
        wb = Workbook()
        ws = wb.active
        ws.title = "Responses"
        headers = ["Date", "Name", "Phone", "Occupation", "Skills", "Location", "Description", "Categories"]
        ws.append(headers)
        wb.save(EXCEL_FILE)

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def static_files(path):
    return send_from_directory('.', path)

@app.route('/submit', methods=['POST'])
def submit():
    try:
        data = request.form
        
        name = data.get('name', '')
        phone = data.get('phone', '')
        occupation = data.get('occupation', '')
        skills = data.get('skills', '')
        location = data.get('location', '')
        description = data.get('description', '')
        categories = data.get('categories', '')
        
        timestamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        
        init_excel()
        
        wb = load_workbook(EXCEL_FILE)
        ws = wb.active
        
        ws.append([timestamp, name, phone, occupation, skills, location, description, categories])
        wb.save(EXCEL_FILE)
        
        return jsonify({"status": "success", "message": "Data saved successfully to Excel"})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

if __name__ == '__main__':
    init_excel()
    print("Starting server at http://127.0.0.1:5000")
    app.run(debug=True, port=5000)
