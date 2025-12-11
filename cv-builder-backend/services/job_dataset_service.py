import json
import os
import random
from pathlib import Path

class JobDatasetService:
    """Service to load and query job dataset for AI context"""
    
    def __init__(self):
        self.dataset = []
        self.load_dataset()
    
    def load_dataset(self):
        """Load job dataset from JSON file"""
        try:
            dataset_path = Path(__file__).parent.parent / 'data' / 'job_dataset.json'
            
            if dataset_path.exists():
                with open(dataset_path, 'r', encoding='utf-8') as f:
                    self.dataset = json.load(f)
                print(f"✓ Loaded {len(self.dataset)} job descriptions from dataset")
            else:
                print("⚠ Job dataset not found, AI will work without dataset context")
        except Exception as e:
            print(f"⚠ Error loading job dataset: {str(e)}")
            self.dataset = []
    
    def find_relevant_jobs(self, job_title, experience_level='', limit=3):
        """Find relevant job descriptions based on job title and experience level"""
        
        if not self.dataset:
            return []
        
        # Normalize search terms
        job_title_lower = job_title.lower() if job_title else ''
        
        # Filter relevant jobs
        relevant_jobs = []
        for job in self.dataset:
            title = job.get('Title', '').lower()
            
            # Check if job title matches
            if job_title_lower and job_title_lower in title:
                relevant_jobs.append(job)
            # Or check if any keyword matches
            elif job_title_lower:
                keywords = job.get('Keywords', '').lower()
                if job_title_lower in keywords:
                    relevant_jobs.append(job)
        
        # If no exact matches, get random samples from similar experience level
        if not relevant_jobs and experience_level:
            relevant_jobs = [
                job for job in self.dataset 
                if job.get('ExperienceLevel', '').lower() == experience_level.lower()
            ]
        
        # If still no matches, get random samples
        if not relevant_jobs:
            relevant_jobs = self.dataset
        
        # Shuffle and limit results
        random.shuffle(relevant_jobs)
        return relevant_jobs[:limit]
    
    def get_job_context(self, job_title, experience_level=''):
        """Get formatted context from relevant job descriptions"""
        
        relevant_jobs = self.find_relevant_jobs(job_title, experience_level, limit=2)
        
        if not relevant_jobs:
            return ""
        
        context_parts = ["THAM KHẢO TỪ DATASET JOB DESCRIPTIONS (2025):"]
        
        for i, job in enumerate(relevant_jobs, 1):
            title = job.get('Title', 'N/A')
            skills = job.get('Skills', 'N/A')
            responsibilities = job.get('Responsibilities', 'N/A')
            keywords = job.get('Keywords', 'N/A')
            
            context_parts.append(f"""
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Mẫu {i}: {title}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Kỹ năng yêu cầu:
{skills}

Trách nhiệm công việc:
{responsibilities}

Từ khóa quan trọng:
{keywords}
""")
        
        context_parts.append("""
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SỬ DỤNG DATASET:
- Tham khảo từ khóa và kỹ năng phổ biến trong ngành
- Học cách diễn đạt trách nhiệm công việc chuyên nghiệp
- Đảm bảo CV phù hợp với yêu cầu thực tế của thị trường 2025
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
""")
        
        return "\n".join(context_parts)
    
    def get_skills_suggestions(self, job_title, limit=10):
        """Get skill suggestions based on job title from dataset"""
        
        relevant_jobs = self.find_relevant_jobs(job_title, limit=5)
        
        if not relevant_jobs:
            return []
        
        # Extract all skills from relevant jobs
        all_skills = set()
        for job in relevant_jobs:
            skills_str = job.get('Skills', '')
            if skills_str:
                # Split by semicolon and clean
                skills = [s.strip() for s in skills_str.split(';') if s.strip()]
                all_skills.update(skills)
        
        # Convert to list and limit
        skills_list = list(all_skills)
        random.shuffle(skills_list)
        return skills_list[:limit]
    
    def get_keywords_for_position(self, job_title):
        """Get important keywords for a specific position"""
        
        relevant_jobs = self.find_relevant_jobs(job_title, limit=3)
        
        if not relevant_jobs:
            return []
        
        # Extract all keywords
        all_keywords = set()
        for job in relevant_jobs:
            keywords_str = job.get('Keywords', '')
            if keywords_str:
                keywords = [k.strip() for k in keywords_str.split(';') if k.strip()]
                all_keywords.update(keywords)
        
        return list(all_keywords)

# Global instance
_job_dataset_service = None

def get_job_dataset_service():
    """Get or create global JobDatasetService instance"""
    global _job_dataset_service
    if _job_dataset_service is None:
        _job_dataset_service = JobDatasetService()
    return _job_dataset_service
