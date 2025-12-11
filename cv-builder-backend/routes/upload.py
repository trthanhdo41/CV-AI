from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from services.imgbb_service import upload_image

bp = Blueprint('upload', __name__, url_prefix='/api/upload')

@bp.route('/image', methods=['POST'])
@jwt_required()
def upload_profile_image():
    """
    Upload profile image to ImgBB
    
    Request body:
    {
        "image": "base64_encoded_image_string"
    }
    
    Or multipart/form-data with file field "image"
    """
    try:
        # Check if image is in JSON body (base64)
        if request.is_json:
            data = request.get_json()
            image_data = data.get('image')
            
            if not image_data:
                return jsonify({'error': 'Image data is required'}), 400
            
            # Remove data:image/xxx;base64, prefix if present
            if ',' in image_data:
                image_data = image_data.split(',')[1]
            
            result = upload_image(image_data)
            
        # Check if image is in form data (file upload)
        elif 'image' in request.files:
            file = request.files['image']
            
            if file.filename == '':
                return jsonify({'error': 'No file selected'}), 400
            
            # Check file type
            allowed_extensions = {'png', 'jpg', 'jpeg', 'gif', 'webp'}
            file_ext = file.filename.rsplit('.', 1)[1].lower() if '.' in file.filename else ''
            
            if file_ext not in allowed_extensions:
                return jsonify({'error': 'Invalid file type. Allowed: png, jpg, jpeg, gif, webp'}), 400
            
            result = upload_image(file)
        else:
            return jsonify({'error': 'No image provided'}), 400
        
        return jsonify({
            'success': True,
            'url': result['url'],
            'display_url': result['display_url'],
            'thumb_url': result['thumb_url']
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500
