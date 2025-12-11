from app import app
from extensions import db
from models.template import Template

def seed_templates():
    with app.app_context():
        # Check if templates already exist
        if Template.query.count() > 0:
            print("Templates already exist!")
            return
        
        templates = [
            {
                'name': 'Modern Professional',
                'description': 'Mẫu CV hiện đại, chuyên nghiệp phù hợp với mọi ngành nghề',
                'preview_image': '/modernresumes.webp',
                'html_structure': '<div class="cv-modern">{{content}}</div>',
                'css_style': '.cv-modern { font-family: Arial; }'
            },
            {
                'name': 'Creative Designer',
                'description': 'Mẫu CV sáng tạo dành cho designer, nghệ sĩ',
                'preview_image': '/1.webp',
                'html_structure': '<div class="cv-creative">{{content}}</div>',
                'css_style': '.cv-creative { font-family: Georgia; }'
            },
            {
                'name': 'Minimalist',
                'description': 'Mẫu CV tối giản, đơn giản nhưng tinh tế',
                'preview_image': '/baker-cv-resume-template_157894-original.webp',
                'html_structure': '<div class="cv-minimal">{{content}}</div>',
                'css_style': '.cv-minimal { font-family: Helvetica; }'
            },
            {
                'name': 'Executive',
                'description': 'Mẫu CV sang trọng cho vị trí quản lý, điều hành',
                'preview_image': '/istockphoto-1567383783-612x612.jpg',
                'html_structure': '<div class="cv-executive">{{content}}</div>',
                'css_style': '.cv-executive { font-family: Times; }'
            },
            {
                'name': 'Tech Professional',
                'description': 'Mẫu CV dành cho lập trình viên, IT',
                'preview_image': '/5183222.jpg',
                'html_structure': '<div class="cv-tech">{{content}}</div>',
                'css_style': '.cv-tech { font-family: Courier; }'
            }
        ]
        
        for template_data in templates:
            template = Template(**template_data)
            db.session.add(template)
        
        db.session.commit()
        print(f"Successfully created {len(templates)} templates!")

if __name__ == '__main__':
    seed_templates()
