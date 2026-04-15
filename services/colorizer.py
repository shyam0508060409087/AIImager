import cv2
import numpy as np

def colorize_image(image_path: str) -> np.ndarray:
    """Colorizes black & white images (Mock implementation)"""
    img = cv2.imread(image_path, cv2.IMREAD_COLOR)
    if img is None:
        return np.zeros((100, 100, 3), dtype=np.uint8)
        
    print("Using mock colorization.")
    # For a mock, apply a warm sepia-like colormap or just return as is
    # A simple sepia attempt
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    sepia = cv2.applyColorMap(gray, cv2.COLORMAP_PINK)
    return sepia
