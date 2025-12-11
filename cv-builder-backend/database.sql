-- CV Builder AI Database Schema
-- MySQL Database Setup

-- Create database
CREATE DATABASE IF NOT EXISTS cv_builder CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE cv_builder;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(120) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Templates table
CREATE TABLE IF NOT EXISTS templates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    html_structure TEXT NOT NULL,
    css_style TEXT NOT NULL,
    preview_image VARCHAR(255),
    category VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- CVs table
CREATE TABLE IF NOT EXISTS cvs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    template_id INT,
    title VARCHAR(200) NOT NULL,
    content_json TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (template_id) REFERENCES templates(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_updated_at (updated_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- CV Versions table
CREATE TABLE IF NOT EXISTS cv_versions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cv_id INT NOT NULL,
    version_number INT NOT NULL,
    content_json TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cv_id) REFERENCES cvs(id) ON DELETE CASCADE,
    INDEX idx_cv_id (cv_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default templates
INSERT INTO templates (name, description, html_structure, css_style, preview_image, category) VALUES
('Modern Professional', 'Mẫu CV hiện đại, chuyên nghiệp phù hợp với mọi ngành nghề', '<div class="cv-modern">{{content}}</div>', '.cv-modern { font-family: Arial; }', '/modernresumes.webp', 'professional'),
('Creative Designer', 'Mẫu CV sáng tạo dành cho designer, nghệ sĩ', '<div class="cv-creative">{{content}}</div>', '.cv-creative { font-family: Georgia; }', '/1.webp', 'creative'),
('Minimalist', 'Mẫu CV tối giản, đơn giản nhưng tinh tế', '<div class="cv-minimal">{{content}}</div>', '.cv-minimal { font-family: Helvetica; }', '/baker-cv-resume-template_157894-original.webp', 'minimal'),
('Executive', 'Mẫu CV sang trọng cho vị trí quản lý, điều hành', '<div class="cv-executive">{{content}}</div>', '.cv-executive { font-family: Times; }', '/istockphoto-1567383783-612x612.jpg', 'executive'),
('Tech Professional', 'Mẫu CV dành cho lập trình viên, IT', '<div class="cv-tech">{{content}}</div>', '.cv-tech { font-family: Courier; }', '/5183222.jpg', 'tech');
