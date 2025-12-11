from flask import Blueprint, send_file
from flask_jwt_extended import jwt_required, get_jwt_identity
from models.cv import CV
from models.template import Template
from services.pdf_service import generate_pdf

bp = Blueprint('export', __name__, url_prefix='/api/export')

@bp.route('/cv/<int:cv_id>/pdf', methods=['GET'])
@jwt_required()
def export_pdf(cv_id):
    try:
        user_id = int(get_jwt_identity())
        cv = CV.query.filter_by(id=cv_id, user_id=user_id).first()
        
        if not cv:
            return {'error': 'Không tìm thấy CV'}, 404
        
        template = Template.query.get(cv.template_id)
        if not template:
            return {'error': 'Không tìm thấy template'}, 404
        
        pdf_file = generate_pdf(cv, template)
        return send_file(
            pdf_file,
            mimetype='application/pdf',
            as_attachment=True,
            download_name=f'{cv.title}.pdf'
        )
    except Exception as e:
        import traceback
        print(f"ERROR in export_pdf: {str(e)}")
        print(traceback.format_exc())
        return {'error': f'Không thể tạo PDF: {str(e)}'}, 500
