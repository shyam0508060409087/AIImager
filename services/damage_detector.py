import cv2
import numpy as np

try:
    from segment_anything import sam_model_registry, SamAutomaticMaskGenerator
    HAS_SAM = True
except ImportError:
    HAS_SAM = False

def detect_damage_regions(image_path: str):
    """Detects damage regions using SAM."""
    if not HAS_SAM:
        print("SAM not installed. Using mock damage detection.")
        return [{"segmentation": np.zeros((100, 100), dtype=bool), "predicted_iou": 0.8}]
        
    try:
        sam = sam_model_registry["vit_h"](checkpoint="sam_vit_h_4b8939.pth")
        mask_generator = SamAutomaticMaskGenerator(sam)
        image = cv2.imread(image_path)
        if image is None:
            return []
        image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
        masks = mask_generator.generate(image_rgb)
        # Filter for likely damage (lower IOU stability usually correlates with irregular textures)
        damage_masks = [m for m in masks if m['predicted_iou'] < 0.85]
        return damage_masks
    except Exception as e:
        print(f"SAM inference failed: {e}")
        return []
