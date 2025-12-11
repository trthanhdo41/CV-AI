from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from datetime import timedelta
import os

load_dotenv()

app = Flask(__name__)

# Configuration
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'dev-secret-key-change-in-production')
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL', 'mysql+pymysql://root:password@localhost/cv_builder')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY', 'jwt-secret-key-change-in-production')
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(hours=24)  # Token expires in 24 hours

# Initialize extensions
from extensions import db, jwt
db.init_app(app)
jwt.init_app(app)

# CORS configuration - Allow all origins for development
CORS(app, 
     origins=["http://localhost:8080", "http://127.0.0.1:8080"],
     methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
     allow_headers=["Content-Type", "Authorization"],
     expose_headers=["Content-Type", "Authorization"],
     supports_credentials=True,
     max_age=3600)

@app.route('/')
def index():
    return jsonify({
        'message': 'CV Builder API',
        'version': '1.0.0',
        'status': 'running'
    })

@app.route('/api/health')
def health():
    return jsonify({'status': 'healthy'})

# Import and register blueprints
from routes import auth, cv, ai, template, export, version, upload

app.register_blueprint(auth.bp)
app.register_blueprint(cv.bp)
app.register_blueprint(ai.bp)
app.register_blueprint(template.bp)
app.register_blueprint(export.bp)
app.register_blueprint(version.bp)
app.register_blueprint(upload.bp)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5001)
