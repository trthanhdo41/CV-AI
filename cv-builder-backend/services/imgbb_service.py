import requests
import base64
import os
from dotenv import load_dotenv

load_dotenv()

IMGBB_API_KEY = os.getenv('IMGBB_API_KEY', 'ae21ac039240a7d40788bcda9a822d8e')
IMGBB_API_URL = 'https://api.imgbb.com/1/upload'

def upload_image(image_file):
    """
    Upload image to ImgBB and return URL
    
    Args:
        image_file: File object or base64 string
        
    Returns:
        dict: {
            'url': 'https://i.ibb.co/xxx/image.jpg',
            'display_url': 'https://i.ibb.co/xxx/image.jpg',
            'delete_url': 'https://ibb.co/xxx/delete_token'
        }
    """
    
    if not IMGBB_API_KEY:
        raise Exception("IMGBB_API_KEY not configured")
    
    try:
        # If image_file is a file object, read and encode it
        if hasattr(image_file, 'read'):
            image_data = base64.b64encode(image_file.read()).decode('utf-8')
        else:
            # Assume it's already base64 encoded
            image_data = image_file
        
        payload = {
            'key': IMGBB_API_KEY,
            'image': image_data
        }
        
        response = requests.post(IMGBB_API_URL, data=payload, timeout=30)
        response.raise_for_status()
        
        result = response.json()
        
        if result.get('success'):
            data = result['data']
            return {
                'url': data['url'],
                'display_url': data['display_url'],
                'delete_url': data['delete_url'],
                'thumb_url': data.get('thumb', {}).get('url', data['url'])
            }
        else:
            raise Exception(f"ImgBB upload failed: {result.get('error', {}).get('message', 'Unknown error')}")
            
    except requests.exceptions.RequestException as e:
        raise Exception(f"ImgBB API error: {str(e)}")

def delete_image(delete_url):
    """
    Delete image from ImgBB using delete URL
    
    Args:
        delete_url: Delete URL returned from upload
        
    Returns:
        bool: True if successful
    """
    try:
        response = requests.get(delete_url, timeout=10)
        return response.status_code == 200
    except:
        return False
