from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from services.groq_service import improve_content, suggest_content

bp = Blueprint('ai', __name__, url_prefix='/api/ai')

@bp.route('/improve', methods=['POST'])
@jwt_required()
def improve():
    data = request.get_json()
    
    if not data or not data.get('text'):
        return jsonify({'error': 'Text là bắt buộc'}), 400
    
    text = data['text']
    context = data.get('context', 'general')
    job_title = data.get('job_title', '')  # Get job title for dataset context
    
    try:
        improved_text = improve_content(text, context, job_title)
        return jsonify({
            'original': text,
            'improved': improved_text
        }), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/suggest', methods=['POST'])
@jwt_required()
def suggest():
    data = request.get_json()
    
    if not data or not data.get('field'):
        return jsonify({'error': 'Field là bắt buộc'}), 400
    
    field = data['field']
    job_title = data.get('job_title', '')
    
    try:
        suggestions = suggest_content(field, job_title)
        return jsonify({'suggestions': suggestions}), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/skills-from-dataset', methods=['POST'])
@jwt_required()
def skills_from_dataset():
    """Get skill suggestions from job dataset"""
    data = request.get_json()
    job_title = data.get('job_title', '')
    
    if not job_title:
        return jsonify({'error': 'Job title là bắt buộc'}), 400
    
    try:
        from services.job_dataset_service import get_job_dataset_service
        dataset_service = get_job_dataset_service()
        skills = dataset_service.get_skills_suggestions(job_title, limit=15)
        
        return jsonify({
            'skills': skills,
            'source': 'Job Dataset 2025'
        }), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500
