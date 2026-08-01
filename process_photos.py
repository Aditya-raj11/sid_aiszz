import os
import json
from PIL import Image, ImageOps, ImageDraw, ImageFilter

INPUT_DIR = r"c:\Users\KIIT0001\Desktop\1st aniversary of sid and aiszz"
OUTPUT_DIR = os.path.join(INPUT_DIR, "web_assets")
CUTOUT_DIR = os.path.join(OUTPUT_DIR, "cutouts")

os.makedirs(OUTPUT_DIR, exist_ok=True)
os.makedirs(CUTOUT_DIR, exist_ok=True)

files = [f for f in os.listdir(INPUT_DIR) if f.lower().endswith(('.jpg', '.jpeg', '.png'))]

photos_metadata = []

def create_circular_cutout(img, output_path, size=(400, 400)):
    # Crop to square first
    w, h = img.size
    min_dim = min(w, h)
    left = (w - min_dim) / 2
    top = (h - min_dim) / 2
    right = (w + min_dim) / 2
    bottom = (h + min_dim) / 2
    img_cropped = img.crop((left, top, right, bottom)).resize(size, Image.Resampling.LANCZOS)
    
    # Create soft oval/circle mask
    mask = Image.new('L', size, 0)
    draw = ImageDraw.Draw(mask)
    draw.ellipse((5, 5, size[0]-5, size[1]-5), fill=255)
    
    # Soft edge feather
    mask = mask.filter(ImageFilter.GaussianBlur(2))
    
    # Apply mask
    cutout = Image.new('RGBA', size, (0, 0, 0, 0))
    cutout.paste(img_cropped, (0, 0), mask)
    cutout.save(output_path, "PNG")

def create_polaroid_frame(img, output_path, max_dim=800):
    # Resize keeping aspect ratio
    img_copy = img.copy()
    img_copy.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)
    w, h = img_copy.size
    
    border_top = 20
    border_side = 20
    border_bottom = 60
    
    canvas_w = w + border_side * 2
    canvas_h = h + border_top + border_bottom
    
    # Warm cream polaroid background
    polaroid = Image.new('RGBA', (canvas_w, canvas_h), (253, 250, 243, 255))
    polaroid.paste(img_copy, (border_side, border_top))
    
    # Draw subtle inner photo shadow border
    draw = ImageDraw.Draw(polaroid)
    draw.rectangle([border_side-1, border_top-1, border_side+w, border_top+h], outline=(220, 210, 195, 255), width=1)
    
    polaroid.save(output_path, "PNG")

print(f"Processing {len(files)} photos...")

for f in sorted(files):
    file_path = os.path.join(INPUT_DIR, f)
    try:
        with Image.open(file_path) as img:
            # Auto-orient if EXIF tag exists
            img = ImageOps.exif_transpose(img)
            
            # Save optimized web version
            opt_img = img.copy()
            opt_img.thumbnail((1200, 1200), Image.Resampling.LANCZOS)
            
            web_name = f.replace(" ", "_").replace("(", "").replace(")", "").lower()
            if not web_name.endswith(".jpg") and not web_name.endswith(".png"):
                web_name += ".jpg"
                
            web_path = os.path.join(OUTPUT_DIR, web_name)
            opt_img.convert("RGB").save(web_path, "JPEG", quality=85)
            
            # Create cutout versions
            cutout_name = "cutout_" + web_name.replace(".jpg", ".png")
            cutout_path = os.path.join(CUTOUT_DIR, cutout_name)
            create_circular_cutout(img, cutout_path)
            
            polaroid_name = "polaroid_" + web_name.replace(".jpg", ".png")
            polaroid_path = os.path.join(CUTOUT_DIR, polaroid_name)
            create_polaroid_frame(img, polaroid_path)
            
            # Categorize based on file name
            category = "memories"
            title = f.replace(".jpg", "").replace(".png", "")
            
            if "first time" in f.lower():
                category = "first_time"
            elif "vizag" in f.lower():
                category = "vizag"
            elif "birthday" in f.lower() and "aiswarya" in f.lower():
                category = "aiswarya_bday"
            elif "puri" in f.lower() or "lingraj" in f.lower():
                category = "trips"
            elif "date" in f.lower() or "posssing" in f.lower() or "photooo" in f.lower() or "yashika" in f.lower():
                category = "date_nights"
                
            photos_metadata.append({
                "original_filename": f,
                "web_filename": f"web_assets/{web_name}",
                "cutout_circle": f"web_assets/cutouts/{cutout_name}",
                "cutout_polaroid": f"web_assets/cutouts/{polaroid_name}",
                "title": title,
                "category": category,
                "width": img.width,
                "height": img.height,
                "is_portrait": img.height > img.width
            })
    except Exception as e:
        print(f"Error processing {f}: {e}")

# Save JSON metadata
json_path = os.path.join(OUTPUT_DIR, "photos_manifest.json")
with open(json_path, "w", encoding="utf-8") as jf:
    json.dump(photos_metadata, jf, indent=2)

print(f"Successfully processed {len(photos_metadata)} photos into web_assets and created manifest!")
