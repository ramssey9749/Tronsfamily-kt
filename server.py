# allows the code to handle massive values
import sys
#sys.set_int_max_str_digits(999999999) # to increase the limit
sys.set_int_max_str_digits(0) # to increase the limit

from flask import Flask, request, jsonify, send_from_directory

app = Flask(__name__)

# Serve the index.html file
@app.route('/')
def serve_index():
    return send_from_directory('.', 'index.html')

# communication endpoint
@app.route('/api/data', methods=['POST'])
def receive_data():
    data = request.json  # Get JSON data sent from the frontend
    print("Received: data")
    
    # Respond with a modified version of the data
    response = {"message": "Data received! hehehejshskanahaj", "your_data": data}

    return jsonify(response)

# Serve static files (CSS, JS)
#@app.route('/static/<path:filename>')
@app.route('/file-tree/<path:filename>')
def serve_static(filename):
    #return send_from_directory('static', filename)
    return send_from_directory('file-tree', filename)



if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8080, debug=True)

