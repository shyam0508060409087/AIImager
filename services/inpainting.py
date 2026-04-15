import numpy as np
from PIL import Image

try:
    from simple_lama_inpainting import SimpleLama
    HAS_LAMA = True
except ImportError:
    HAS_LAMA = False

def inpaint_image(image_path: str, mask_path: str) -> Image.Image:
    """Inpaints damaged regions using LaMa."""
    if not HAS_LAMA:
        print("LaMa not installed. Using mock inpainting.")
        return Image.open(image_path).convert("RGB")
        
    try:
        lama = SimpleLama()
        image = Image.open(image_path).convert("RGB")
        mask = Image.open(mask_path).convert("L")
        result = lama(image, mask)
        return result
    except Exception as e:
        print(f"LaMa inference failed: {e}")
        return Image.open(image_path).convert("RGB")
