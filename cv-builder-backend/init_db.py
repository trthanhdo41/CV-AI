from app import app, db
from models.user import User
from models.cv import CV, CVVersion
from models.template import Template

def init_database():
    with app.app_context():
        # Create all tables
        db.create_all()
        print("✅ Database tables created successfully!")
        
        # Check if templates exist
        if Template.query.count() == 0:
            # Add sample templates
            templates = [
                Template(
                    name='Modern Professional',
                    description='Template hiện đại, chuyên nghiệp cho mọi ngành nghề',
                    html_structure='<div class="cv-modern">{{content}}</div>',
                    css_style='.cv-modern { font-family: Arial, sans-serif; }',
                    category='professional'
                ),
                Template(
                    name='Creative Designer',
                    description='Template sáng tạo cho designer, nghệ sĩ',
                    html_structure='<div class="cv-creative">{{content}}</div>',
                    css_style='.cv-creative { font-family: Helvetica, sans-serif; }',
                    category='creative'
                ),
                Template(
                    name='Minimalist',
                    description='Template tối giản, đơn giản nhưng tinh tế',
                    html_structure='<div class="cv-minimal">{{content}}</div>',
                    css_style='.cv-minimal { font-family: Georgia, serif; }',
                    category='minimal'
                )
            ]
            
            for template in templates:
                db.session.add(template)
            
            db.session.commit()
            print("✅ Sample templates added successfully!")
        else:
            print("ℹ️  Templates already exist, skipping...")
        
        print("\n🎉 Database initialization completed!")
        print(f"📊 Total templates: {Template.query.count()}")

if __name__ == '__main__':
    init_database()
