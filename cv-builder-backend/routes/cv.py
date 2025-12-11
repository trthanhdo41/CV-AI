from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from extensions import db
from models.cv import CV, CVVersion
import json

bp = Blueprint('cv', __name__, url_prefix='/api/cv')

@bp.route('/list', methods=['GET'])
@jwt_required()
def get_cv_list():
    user_id = int(get_jwt_identity())
    cvs = CV.query.filter_by(user_id=user_id).order_by(CV.updated_at.desc()).all()
    return jsonify([cv.to_dict() for cv in cvs]), 200

@bp.route('/create', methods=['POST'])
@jwt_required()
def create_cv():
    user_id = int(get_jwt_identity())
    data = request.get_json()
    
    cv = CV(
        user_id=user_id,
        template_id=data.get('template_id'),
        title=data.get('title', 'CV chưa có tiêu đề'),
        content_json=json.dumps(data.get('content', {}))
    )
    
    db.session.add(cv)
    db.session.commit()
    
    return jsonify(cv.to_dict()), 201

@bp.route('/<int:cv_id>', methods=['GET'])
@jwt_required()
def get_cv(cv_id):
    user_id = int(get_jwt_identity())
    cv = CV.query.filter_by(id=cv_id, user_id=user_id).first()
    
    if not cv:
        return jsonify({'error': 'Không tìm thấy CV'}), 404
    
    return jsonify(cv.to_dict()), 200

@bp.route('/<int:cv_id>', methods=['PUT'])
@jwt_required()
def update_cv(cv_id):
    user_id = int(get_jwt_identity())
    cv = CV.query.filter_by(id=cv_id, user_id=user_id).first()
    
    if not cv:
        return jsonify({'error': 'Không tìm thấy CV'}), 404
    
    data = request.get_json()
    cv.title = data.get('title', cv.title)
    
    # Update template_id if provided
    if 'template_id' in data:
        cv.template_id = data.get('template_id')
    
    # Update content if provided
    if 'content' in data:
        cv.content_json = json.dumps(data.get('content'))
    
    db.session.commit()
    
    return jsonify(cv.to_dict()), 200

@bp.route('/<int:cv_id>', methods=['DELETE'])
@jwt_required()
def delete_cv(cv_id):
    user_id = int(get_jwt_identity())
    cv = CV.query.filter_by(id=cv_id, user_id=user_id).first()
    
    if not cv:
        return jsonify({'error': 'Không tìm thấy CV'}), 404
    
    db.session.delete(cv)
    db.session.commit()
    
    return jsonify({'message': 'Xóa CV thành công'}), 200
