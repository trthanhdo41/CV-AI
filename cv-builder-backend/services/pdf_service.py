from io import BytesIO
import json

try:
    from weasyprint import HTML, CSS
    WEASYPRINT_AVAILABLE = True
except ImportError:
    WEASYPRINT_AVAILABLE = False

def generate_pdf(cv_data, template):
    """Generate PDF from CV data and template"""
    
    if not WEASYPRINT_AVAILABLE:
        raise Exception("WeasyPrint not installed. Install with: pip install weasyprint")
    
    # Parse CV content
    content = json.loads(cv_data.content_json)
    
    # Get template-specific HTML based on template_id
    template_id = cv_data.template_id
    
    if template_id == 6:  # Minimalist
        html_content = _generate_minimalist_html(content)
    elif template_id == 5:  # Creative
        html_content = _generate_creative_html(content)
    elif template_id == 7:  # Executive
        html_content = _generate_executive_html(content)
    elif template_id == 8:  # Tech
        html_content = _generate_tech_html(content)
    else:  # Modern (default) - template_id == 4
        html_content = _generate_modern_html(content)
    
    # Generate PDF
    pdf_file = BytesIO()
    HTML(string=html_content).write_pdf(pdf_file)
    pdf_file.seek(0)
    
    return pdf_file

def _generate_modern_html(content):
    """Generate Modern Professional template HTML"""
    return f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <style>
            @page {{
                margin: 0;
            }}
            body {{
                font-family: Arial, sans-serif;
                margin: 0;
                padding: 30px;
                color: #333;
            }}
            .cv-header {{
                text-align: center;
                margin-bottom: 30px;
                border-bottom: 3px solid #F2A9B9;
                padding-bottom: 20px;
            }}
            .cv-header h1 {{
                font-size: 32px;
                margin-bottom: 10px;
                color: #333;
            }}
            .cv-header .job-title {{
                font-size: 20px;
                color: #F2A9B9;
                font-weight: bold;
                margin-bottom: 10px;
            }}
            .cv-section {{
                margin-bottom: 25px;
            }}
            .cv-section h2 {{
                color: #F2A9B9;
                font-size: 20px;
                border-bottom: 2px solid #e0e0e0;
                padding-bottom: 5px;
                margin-bottom: 15px;
            }}
            .cv-item {{
                margin-bottom: 15px;
            }}
            .cv-item h3 {{
                font-size: 16px;
                margin-bottom: 5px;
                color: #333;
            }}
            .cv-item p {{
                margin: 5px 0;
                line-height: 1.6;
            }}
            .skills-grid {{
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 10px;
            }}
        </style>
    </head>
    <body>
        <div class="cv-header">
            <h1>{content.get('fullName', 'Họ và tên')}</h1>
            {f'<div class="job-title">{content.get("jobPosition")}</div>' if content.get('jobPosition') else ''}
            <p>{content.get('email', '')} | {content.get('phone', '')} | {content.get('address', '')}</p>
        </div>
        
        {_render_section('MỤC TIÊU NGHỀ NGHIỆP', content.get('objective', ''))}
        {_render_education(content.get('education', []))}
        {_render_experience(content.get('experience', []))}
        {_render_skills(content.get('skills', []))}
        {_render_projects(content.get('projects', []))}
        {_render_activities(content.get('activities', []))}
        {_render_certificates(content.get('certificates', []))}
        {_render_awards(content.get('awards', []))}
        {_render_languages(content.get('languages', []))}
        {_render_interests(content.get('interests', []))}
    </body>
    </html>
    """

def _generate_minimalist_html(content):
    """Generate Minimalist template HTML"""
    return f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <style>
            @page {{
                margin: 0;
            }}
            body {{
                font-family: Helvetica, Arial, sans-serif;
                margin: 0;
                padding: 30px;
                color: #333;
                font-weight: 300;
            }}
            .cv-header {{
                margin-bottom: 30px;
                border-bottom: 1px solid #ddd;
                padding-bottom: 20px;
            }}
            .cv-header h1 {{
                font-size: 36px;
                margin-bottom: 5px;
                color: #333;
                font-weight: 300;
            }}
            .cv-header .job-title {{
                font-size: 18px;
                color: #666;
                font-weight: 300;
                margin-bottom: 10px;
            }}
            .cv-section {{
                margin-bottom: 25px;
                border-left: 2px solid #ccc;
                padding-left: 15px;
            }}
            .cv-section h2 {{
                color: #666;
                font-size: 12px;
                text-transform: uppercase;
                letter-spacing: 2px;
                margin-bottom: 15px;
                font-weight: 600;
            }}
            .cv-item {{
                margin-bottom: 15px;
            }}
            .cv-item h3 {{
                font-size: 14px;
                margin-bottom: 3px;
                color: #333;
                font-weight: 500;
            }}
            .cv-item p {{
                margin: 3px 0;
                line-height: 1.5;
                font-size: 12px;
            }}
        </style>
    </head>
    <body>
        <div class="cv-header">
            <h1>{content.get('fullName', 'Họ và tên')}</h1>
            {f'<div class="job-title">{content.get("jobPosition")}</div>' if content.get('jobPosition') else ''}
            <p style="font-size: 12px; color: #666;">{content.get('email', '')} | {content.get('phone', '')} | {content.get('address', '')}</p>
        </div>
        
        {_render_section_minimal('Mục tiêu', content.get('objective', ''))}
        {_render_experience_minimal(content.get('experience', []))}
        {_render_education_minimal(content.get('education', []))}
        {_render_skills_minimal(content.get('skills', []))}
        {_render_projects_minimal(content.get('projects', []))}
        {_render_languages_minimal(content.get('languages', []))}
    </body>
    </html>
    """

def _generate_creative_html(content):
    """Generate Creative Designer template HTML"""
    return f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <style>
            @page {{
                margin: 0;
            }}
            body {{
                font-family: Georgia, serif;
                margin: 0;
                padding: 30px;
                background: linear-gradient(135deg, #f5f0ff 0%, #fff0f5 100%);
                color: #333;
            }}
            .cv-header {{
                background: linear-gradient(135deg, #9333ea 0%, #ec4899 100%);
                color: white;
                padding: 30px;
                border-radius: 15px;
                text-align: center;
                margin-bottom: 30px;
            }}
            .cv-header h1 {{
                font-size: 32px;
                margin-bottom: 10px;
            }}
            .cv-header .job-title {{
                font-size: 18px;
                opacity: 0.9;
                margin-bottom: 10px;
            }}
            .cv-section {{
                background: white;
                padding: 20px;
                border-radius: 10px;
                margin-bottom: 20px;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            }}
            .cv-section h2 {{
                color: #9333ea;
                font-size: 18px;
                border-bottom: 2px solid #e9d5ff;
                padding-bottom: 8px;
                margin-bottom: 15px;
            }}
            .cv-item {{
                margin-bottom: 15px;
            }}
            .cv-item h3 {{
                font-size: 15px;
                margin-bottom: 5px;
                color: #333;
            }}
        </style>
    </head>
    <body>
        <div class="cv-header">
            <h1>{content.get('fullName', 'Họ và tên')}</h1>
            {f'<div class="job-title">{content.get("jobPosition")}</div>' if content.get('jobPosition') else ''}
            <p style="font-size: 13px;">{content.get('email', '')} | {content.get('phone', '')}</p>
        </div>
        
        {_render_section('MỤC TIÊU', content.get('objective', ''))}
        {_render_experience(content.get('experience', []))}
        {_render_education(content.get('education', []))}
        {_render_skills(content.get('skills', []))}
        {_render_projects(content.get('projects', []))}
    </body>
    </html>
    """

def _generate_executive_html(content):
    """Generate Executive template HTML"""
    return f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <style>
            @page {{
                margin: 0;
            }}
            body {{
                font-family: 'Times New Roman', serif;
                margin: 0;
                padding: 0;
                color: #333;
            }}
            .cv-header {{
                background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
                color: white;
                padding: 40px;
                margin-bottom: 30px;
            }}
            .cv-header h1 {{
                font-size: 36px;
                margin-bottom: 10px;
                font-weight: bold;
            }}
            .cv-header .job-title {{
                font-size: 20px;
                color: #60a5fa;
                margin-bottom: 15px;
            }}
            .cv-content {{
                padding: 0 40px 40px 40px;
            }}
            .cv-section {{
                margin-bottom: 25px;
            }}
            .cv-section h2 {{
                color: #1e293b;
                font-size: 20px;
                text-transform: uppercase;
                border-bottom: 3px solid #2563eb;
                padding-bottom: 8px;
                margin-bottom: 15px;
                font-weight: bold;
                letter-spacing: 1px;
            }}
            .cv-item {{
                margin-bottom: 15px;
            }}
            .cv-item h3 {{
                font-size: 16px;
                margin-bottom: 5px;
                color: #1e293b;
                font-weight: bold;
            }}
            .cv-item .company {{
                color: #2563eb;
                font-weight: bold;
                font-size: 15px;
            }}
        </style>
    </head>
    <body>
        <div class="cv-header">
            <h1>{content.get('fullName', 'Họ và tên')}</h1>
            {f'<div class="job-title">{content.get("jobPosition")}</div>' if content.get('jobPosition') else ''}
            <p style="font-size: 14px; color: #cbd5e1;">{content.get('email', '')} | {content.get('phone', '')} | {content.get('address', '')}</p>
        </div>
        <div class="cv-content">
            {_render_section('EXECUTIVE SUMMARY', content.get('objective', ''))}
            {_render_experience(content.get('experience', []))}
            {_render_education(content.get('education', []))}
            {_render_skills(content.get('skills', []))}
            {_render_projects(content.get('projects', []))}
        </div>
    </body>
    </html>
    """

def _generate_tech_html(content):
    """Generate Tech Professional template HTML"""
    return f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <style>
            @page {{
                margin: 0;
            }}
            body {{
                font-family: 'Courier New', monospace;
                margin: 0;
                padding: 30px;
                background: #0f172a;
                color: #e2e8f0;
            }}
            .cv-header {{
                border-left: 4px solid #f97316;
                padding-left: 20px;
                margin-bottom: 30px;
            }}
            .cv-header h1 {{
                font-size: 32px;
                margin-bottom: 5px;
                color: white;
            }}
            .cv-header .job-title {{
                font-size: 18px;
                color: #fb923c;
                margin-bottom: 10px;
            }}
            .cv-header .job-title::before {{
                content: '<';
            }}
            .cv-header .job-title::after {{
                content: ' />';
            }}
            .cv-section {{
                background: #1e293b;
                border: 1px solid #334155;
                border-radius: 5px;
                padding: 20px;
                margin-bottom: 20px;
            }}
            .cv-section h2 {{
                color: #fb923c;
                font-size: 16px;
                margin-bottom: 15px;
            }}
            .cv-section h2::before {{
                content: '// ';
            }}
            .cv-item {{
                margin-bottom: 15px;
                border-left: 3px solid #f97316;
                padding-left: 15px;
            }}
            .cv-item h3 {{
                font-size: 14px;
                margin-bottom: 5px;
                color: white;
            }}
            .cv-item p {{
                margin: 5px 0;
                line-height: 1.6;
                font-size: 12px;
                color: #cbd5e1;
            }}
        </style>
    </head>
    <body>
        <div class="cv-header">
            <h1>{content.get('fullName', 'Your Name')}</h1>
            {f'<div class="job-title">{content.get("jobPosition")}</div>' if content.get('jobPosition') else ''}
            <p style="font-size: 12px; color: #94a3b8;">{content.get('email', '')} | {content.get('phone', '')}</p>
        </div>
        
        {_render_section('About', content.get('objective', ''))}
        {_render_skills_tech(content.get('skills', []))}
        {_render_experience(content.get('experience', []))}
        {_render_projects(content.get('projects', []))}
        {_render_education(content.get('education', []))}
    </body>
    </html>
    """

# Helper functions for minimal template
def _render_section_minimal(title, content_text):
    if not content_text:
        return ''
    return f"""
    <div class="cv-section">
        <h2>{title}</h2>
        <p style="font-size: 12px; line-height: 1.6;">{content_text}</p>
    </div>
    """

def _render_experience_minimal(experience_list):
    if not experience_list:
        return ''
    items = ''
    for exp in experience_list:
        end_date = 'Hiện tại' if exp.get('current') else exp.get('endDate', '')
        items += f"""
        <div class="cv-item">
            <h3>{exp.get('position', '')}</h3>
            <p style="color: #666; font-size: 11px;">{exp.get('company', '')} • {exp.get('startDate', '')} - {end_date}</p>
            <p style="font-size: 11px;">{exp.get('description', '')}</p>
        </div>
        """
    return f'<div class="cv-section"><h2>Kinh nghiệm</h2>{items}</div>'

def _render_education_minimal(education_list):
    if not education_list:
        return ''
    items = ''
    for edu in education_list:
        items += f"""
        <div class="cv-item">
            <h3>{edu.get('degree', '')}</h3>
            <p style="color: #666; font-size: 11px;">{edu.get('school', '')} • {edu.get('year', '')}</p>
        </div>
        """
    return f'<div class="cv-section"><h2>Học vấn</h2>{items}</div>'

def _render_skills_minimal(skills_list):
    if not skills_list:
        return ''
    items = []
    for skill in skills_list:
        skill_name = skill.get('name', '') if isinstance(skill, dict) else str(skill)
        if skill_name:
            items.append(skill_name)
    return f'<div class="cv-section"><h2>Kỹ năng</h2><p style="font-size: 12px;">{" • ".join(items)}</p></div>'

def _render_projects_minimal(projects_list):
    if not projects_list:
        return ''
    items = ''
    for proj in projects_list:
        items += f"""
        <div class="cv-item">
            <h3>{proj.get('name', '')}</h3>
            <p style="color: #666; font-size: 11px;">{proj.get('role', '')} • {proj.get('duration', '')}</p>
            <p style="font-size: 11px;">{proj.get('description', '')}</p>
        </div>
        """
    return f'<div class="cv-section"><h2>Dự án</h2>{items}</div>'

def _render_languages_minimal(languages_list):
    if not languages_list:
        return ''
    items = []
    for lang in languages_list:
        items.append(f"{lang.get('name', '')} ({lang.get('level', '')})")
    return f'<div class="cv-section"><h2>Ngôn ngữ</h2><p style="font-size: 12px;">{" • ".join(items)}</p></div>'

def _render_skills_tech(skills_list):
    if not skills_list:
        return ''
    items = []
    for skill in skills_list:
        skill_name = skill.get('name', '') if isinstance(skill, dict) else str(skill)
        if skill_name:
            items.append(skill_name)
    return f'<div class="cv-section"><h2>Tech Stack</h2><p style="font-size: 12px;">{" | ".join(items)}</p></div>'

def _render_section(title, content):
    if not content:
        return ''
    return f"""
    <div class="cv-section">
        <h2>{title}</h2>
        <p>{content}</p>
    </div>
    """

def _render_education(education_list):
    if not education_list:
        return ''
    
    items = ''
    for edu in education_list:
        items += f"""
        <div class="cv-item">
            <h3>{edu.get('school', '')}</h3>
            <p><strong>{edu.get('degree', '')} - {edu.get('major', '')}</strong></p>
            <p>{edu.get('startDate', '')} - {edu.get('endDate', '')}</p>
            {f'<p>{edu.get("description", "")}</p>' if edu.get('description') else ''}
        </div>
        """
    
    return f"""
    <div class="cv-section">
        <h2>HỌC VẤN</h2>
        {items}
    </div>
    """

def _render_experience(experience_list):
    if not experience_list:
        return ''
    
    items = ''
    for exp in experience_list:
        end_date = 'Hiện tại' if exp.get('current') else exp.get('endDate', '')
        items += f"""
        <div class="cv-item">
            <h3>{exp.get('position', '')}</h3>
            <p><strong>{exp.get('company', '')}</strong> - {exp.get('startDate', '')} đến {end_date}</p>
            <p>{exp.get('description', '')}</p>
        </div>
        """
    
    return f"""
    <div class="cv-section">
        <h2>KINH NGHIỆM LÀM VIỆC</h2>
        {items}
    </div>
    """

def _render_skills(skills_list):
    if not skills_list:
        return ''
    
    items = ''
    for skill in skills_list:
        if isinstance(skill, dict):
            skill_name = skill.get('name', '')
            skill_level = skill.get('level', '')
        else:
            skill_name = str(skill)
            skill_level = ''
        
        items += f'<div>• {skill_name} {f"({skill_level})" if skill_level else ""}</div>'
    
    return f"""
    <div class="cv-section">
        <h2>KỸ NĂNG</h2>
        <div class="skills-grid">{items}</div>
    </div>
    """

def _render_projects(projects_list):
    if not projects_list:
        return ''
    
    items = ''
    for proj in projects_list:
        items += f"""
        <div class="cv-item">
            <h3>{proj.get('name', '')}</h3>
            <p><strong>{proj.get('role', '')}</strong> - {proj.get('duration', '')}</p>
            {f'<p><em>Công nghệ: {proj.get("technologies", "")}</em></p>' if proj.get('technologies') else ''}
            <p>{proj.get('description', '')}</p>
        </div>
        """
    
    return f"""
    <div class="cv-section">
        <h2>DỰ ÁN</h2>
        {items}
    </div>
    """

def _render_activities(activities_list):
    if not activities_list:
        return ''
    
    items = ''
    for act in activities_list:
        items += f"""
        <div class="cv-item">
            <h3>{act.get('organization', '')}</h3>
            <p><strong>{act.get('role', '')}</strong> - {act.get('duration', '')}</p>
            <p>{act.get('description', '')}</p>
        </div>
        """
    
    return f"""
    <div class="cv-section">
        <h2>HOẠT ĐỘNG</h2>
        {items}
    </div>
    """

def _render_certificates(certificates_list):
    if not certificates_list:
        return ''
    
    items = ''
    for cert in certificates_list:
        items += f'<div>• {cert.get("name", "")} - {cert.get("issuer", "")} ({cert.get("date", "")})</div>'
    
    return f"""
    <div class="cv-section">
        <h2>CHỨNG CHỈ</h2>
        {items}
    </div>
    """

def _render_awards(awards_list):
    if not awards_list:
        return ''
    
    items = ''
    for award in awards_list:
        items += f"""
        <div class="cv-item">
            <h3>{award.get('name', '')}</h3>
            <p>{award.get('issuer', '')} - {award.get('date', '')}</p>
            {f'<p>{award.get("description", "")}</p>' if award.get('description') else ''}
        </div>
        """
    
    return f"""
    <div class="cv-section">
        <h2>GIẢI THƯỞNG</h2>
        {items}
    </div>
    """

def _render_languages(languages_list):
    if not languages_list:
        return ''
    
    items = ''
    for lang in languages_list:
        items += f'<div>• {lang.get("name", "")} - {lang.get("level", "")}</div>'
    
    return f"""
    <div class="cv-section">
        <h2>NGÔN NGỮ</h2>
        {items}
    </div>
    """

def _render_interests(interests_list):
    if not interests_list or not any(interests_list):
        return ''
    
    interests = ', '.join([interest for interest in interests_list if interest])
    
    return f"""
    <div class="cv-section">
        <h2>SỞ THÍCH</h2>
        <p>{interests}</p>
    </div>
    """
