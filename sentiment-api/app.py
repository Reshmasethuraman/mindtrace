from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/detect-emotion', methods=['POST'])
def detect_emotion():
    try:
        image_data = request.files['image']
        print("✅ Received image:", image_data.filename)

        # Temporary dummy response — later this will include actual detection
        return jsonify({'emotion': 'happy'})
    
    except Exception as e:
        print("❌ Error:", e)
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5001)


