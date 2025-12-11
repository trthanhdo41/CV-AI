import requests
import os
from dotenv import load_dotenv
from .job_dataset_service import get_job_dataset_service

load_dotenv()

GROQ_API_KEY = os.getenv('GROQ_API_KEY')
GROQ_MODEL = os.getenv('GROQ_MODEL', 'llama-3.1-70b-versatile')
GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'

def improve_content(text, context='general', job_title=''):
    """Cải thiện nội dung CV bằng Groq AI"""
    
    if not GROQ_API_KEY:
        raise Exception("GROQ_API_KEY not configured")
    
    if not text or not text.strip():
        raise Exception("Text is required")
    
    # Get dataset context if job_title is provided
    dataset_context = ""
    if job_title:
        try:
            dataset_service = get_job_dataset_service()
            dataset_context = dataset_service.get_job_context(job_title)
        except Exception as e:
            print(f"Warning: Could not load dataset context: {str(e)}")
    
    prompt = f"""Bạn là Senior HR Consultant với 15 năm kinh nghiệm tuyển dụng tại các tập đoàn Fortune 500 và startup công nghệ hàng đầu. Bạn đã review hơn 50,000 CV và biết chính xác điều gì khiến nhà tuyển dụng chú ý.

{dataset_context}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
NHIỆM VỤ: Cải thiện nội dung CV theo chuẩn ATS-friendly và thu hút HR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CONTEXT/VỊ TRÍ: {context}

NỘI DUNG GỐC:
{text}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
NGUYÊN TẮC VÀNG (BẮT BUỘC ÁP DỤNG):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. CÔNG THỨC S.T.A.R (Situation-Task-Action-Result):
   - Situation: Bối cảnh/vấn đề
   - Task: Nhiệm vụ được giao
   - Action: Hành động cụ thể đã làm
   - Result: Kết quả đo lường được (SỐ LIỆU là vua!)

2. ĐỘNG TỪ HÀNH ĐỘNG MẠNH (Power Verbs):
   - Leadership: Lãnh đạo, Chỉ đạo, Điều phối, Quản lý
   - Achievement: Đạt được, Vượt, Tăng trưởng, Cải thiện
   - Innovation: Phát triển, Xây dựng, Thiết kế, Tối ưu
   - Impact: Giảm thiểu, Nâng cao, Tăng cường, Đóng góp
   - TRÁNH: "Làm", "Tham gia", "Hỗ trợ", "Giúp đỡ" (quá yếu)

3. SỐ LIỆU CỤ THỂ (Quantifiable Metrics):
   - Phần trăm tăng trưởng: "Tăng 45% doanh số"
   - Số lượng: "Quản lý team 12 người"
   - Thời gian: "Giảm 30% thời gian xử lý"
   - Quy mô: "Dự án 500 triệu đồng"
   - Tần suất: "Xử lý 200+ tickets/tháng"

4. TẬP TRUNG VÀO THÀNH TỰU, KHÔNG CHỈ TRÁCH NHIỆM:
   - SAI: "Phụ trách quản lý dự án"
   - ĐÚNG: "Lãnh đạo 3 dự án lớn, hoàn thành đúng hạn 100%, tiết kiệm 20% ngân sách"

5. TỪ KHÓA NGÀNH NGHỀ (Industry Keywords):
   - Thêm thuật ngữ chuyên môn phù hợp với vị trí
   - Giúp vượt qua hệ thống ATS (Applicant Tracking System)
   - Tham khảo từ dataset job descriptions 2025 ở trên

6. CẤU TRÚC HOÀN HẢO:
   [Động từ mạnh] + [Hành động cụ thể] + [Kết quả đo lường] + [Tác động]
   
   VD: "Phát triển hệ thống CRM mới, tăng 40% hiệu suất bán hàng và giảm 25% thời gian xử lý đơn hàng, đóng góp thêm 2 tỷ doanh thu/năm"

7. NGÔN NGỮ CHUYÊN NGHIỆP:
   - Tránh ngôn ngữ thân mật, khẩu ngữ
   - Dùng câu ngắn, súc tích (15-25 từ/câu)
   - Loại bỏ từ thừa, từ mơ hồ

8. HIGHLIGHT IMPACT:
   - Tác động đến doanh thu/lợi nhuận
   - Cải thiện quy trình/hiệu suất
   - Giải quyết vấn đề quan trọng
   - Đổi mới/sáng tạo

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OUTPUT YÊU CẦU:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- CHỈ trả về nội dung đã cải thiện
- GIỮ NGUYÊN format gốc (có bullet point thì giữ, không có thì không thêm)
- Viết bằng tiếng Việt chuẩn, chuyên nghiệp
- Độ dài: Tối đa 2-3 câu hoặc 3-4 bullet points
- Tập trung vào IMPACT và RESULTS

- KHÔNG giải thích
- KHÔNG thêm tiêu đề
- KHÔNG thay đổi cấu trúc nếu không cần thiết
- KHÔNG bịa số liệu (nếu không có số liệu gốc, dùng từ định tính mạnh)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
BẮT ĐẦU CẢI THIỆN:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"""

    headers = {
        'Authorization': f'Bearer {GROQ_API_KEY}',
        'Content-Type': 'application/json'
    }
    
    payload = {
        'model': GROQ_MODEL,
        'messages': [
            {'role': 'system', 'content': 'Bạn là chuyên gia viết CV chuyên nghiệp.'},
            {'role': 'user', 'content': prompt}
        ],
        'temperature': 0.7,
        'max_tokens': 500
    }
    
    try:
        response = requests.post(GROQ_API_URL, headers=headers, json=payload, timeout=30)
        response.raise_for_status()
        
        result = response.json()
        return result['choices'][0]['message']['content'].strip()
    except requests.exceptions.RequestException as e:
        raise Exception(f"Groq API error: {str(e)}")

def suggest_content(field, job_title=''):
    """Gợi ý nội dung cho các trường trong CV"""
    
    prompt = f"""Bạn là chuyên gia tư vấn CV chuyên nghiệp.

Hãy gợi ý 3 ví dụ CỤ THỂ và CHUYÊN NGHIỆP cho trường "{field}" trong CV của vị trí "{job_title}".

YÊU CẦU:
- Phù hợp với vị trí {job_title}
- Ngắn gọn, súc tích
- Tập trung vào kỹ năng và thành tựu thực tế
- Viết bằng tiếng Việt

Trả về dạng list, mỗi gợi ý 1 dòng, không đánh số."""

    headers = {
        'Authorization': f'Bearer {GROQ_API_KEY}',
        'Content-Type': 'application/json'
    }
    
    payload = {
        'model': GROQ_MODEL,
        'messages': [
            {'role': 'user', 'content': prompt}
        ],
        'temperature': 0.8,
        'max_tokens': 300
    }
    
    response = requests.post(GROQ_API_URL, headers=headers, json=payload)
    response.raise_for_status()
    
    result = response.json()
    suggestions = result['choices'][0]['message']['content'].strip().split('\n')
    return [s.strip('- ').strip() for s in suggestions if s.strip()]
