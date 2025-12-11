from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from extensions import db
from models.cv import CV, CVVersion
import json

bp = Blueprint('version', __name__, url_prefix='/api/cv')

@bp.route('/<int:cv_id>/versions', methods=['GET'])
@jwt_required()
def get_versions(cv_id):
    user_id = int(get_jwt_identity())
    cv = CV.query.filter_by(id=cv_id, user_id=user_id).first()
    
    if not cv:
        return jsonify({'error': 'Không tìm thấy CV'}), 404
    
    versions = CVVersion.query.filter_by(cv_id=cv_id).order_by(CVVersion.created_at.desc()).all()
    return jsonify([v.to_dict() for v in versions]), 200

@bp.route('/<int:cv_id>/versions', methods=['POST'])
@jwt_required()
def create_version(cv_id):
    user_id = int(get_jwt_identity())
    cv = CV.query.filter_by(id=cv_id, user_id=user_id).first()
    
    if not cv:
        return jsonify({'error': 'Không tìm thấy CV'}), 404
    
    data = request.get_json() or {}
    
    # Get current version count
    version_count = CVVersion.query.filter_by(cv_id=cv_id).count()
    
    version = CVVersion(
        cv_id=cv_id,
        version_number=version_count + 1,
        content_json=cv.content_json
    )
    
    db.session.add(version)
    db.session.commit()
    
    return jsonify(version.to_dict()), 201

@bp.route('/<int:cv_id>/versions/<int:version_id>/restore', methods=['POST'])
@jwt_required()
def restore_version(cv_id, version_id):
    user_id = int(get_jwt_identity())
    cv = CV.query.filter_by(id=cv_id, user_id=user_id).first()
    
    if not cv:
        return jsonify({'error': 'Không tìm thấy CV'}), 404
    
    version = CVVersion.query.filter_by(id=version_id, cv_id=cv_id).first()
    
    if not version:
        return jsonify({'error': 'Không tìm thấy version'}), 404
    
    cv.content_json = version.content_json
    db.session.commit()
    
    return jsonify({'message': 'Khôi phục version thành công'}), 200
