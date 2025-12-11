from flask import Blueprint, jsonify
from models.template import Template

bp = Blueprint('template', __name__, url_prefix='/api/templates')

@bp.route('/', methods=['GET'])
def get_templates():
    templates = Template.query.all()
    return jsonify([t.to_dict() for t in templates]), 200

@bp.route('/<int:template_id>', methods=['GET'])
def get_template(template_id):
    template = Template.query.get(template_id)
    
    if not template:
        return jsonify({'error': 'Không tìm thấy template'}), 404
    
    return jsonify({
        **template.to_dict(),
        'html_structure': template.html_structure,
        'css_style': template.css_style
    }), 200
