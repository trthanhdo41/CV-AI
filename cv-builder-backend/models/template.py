from extensions import db
from datetime import datetime

class Template(db.Model):
    __tablename__ = 'templates'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text)
    html_structure = db.Column(db.Text, nullable=False)
    css_style = db.Column(db.Text, nullable=False)
    preview_image = db.Column(db.String(255))
    category = db.Column(db.String(50))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationships
    cvs = db.relationship('CV', backref='template', lazy=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'description': self.description,
            'preview_image': self.preview_image,
            'category': self.category,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
