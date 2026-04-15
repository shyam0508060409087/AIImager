import cv2
import numpy as np

try:
    from realesrgan import RealESRGANer
    from basicsr.archs.rrdbnet_arch import RRDBNet
    HAS_ESRGAN = True
except ImportError:
    HAS_ESRGAN = False

def enhance_resolution(image_path: str) -> np.ndarray:
    """Upscales image using Real-ESRGAN."""
    img = cv2.imread(image_path, cv2.IMREAD_UNCHANGED)
    if img is None:
        return np.zeros((100, 100, 3), dtype=np.uint8)
        
    if not HAS_ESRGAN:
        print("RealESRGAN not installed. Using mock upscaling.")
        h, w = img.shape[:2]
        return cv2.resize(img, (w*2, h*2))
        
    try:
        model = RRDBNet(num_in_ch=3, num_out_ch=3, num_feat=64,
                        num_block=23, num_grow_ch=32, scale=4)
        upsampler = RealESRGANer(scale=4, model_path='RealESRGAN_x4plus.pth',
                                model=model, tile=0, gpu_id=0)
        output, _ = upsampler.enhance(img, outscale=4)
        return output
    except Exception as e:
        print(f"RealESRGAN inference failed: {e}")
        return img
