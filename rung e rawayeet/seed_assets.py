import os
import sys

def main():
    assets_dir = r"c:\Users\Bombay Trader\Desktop\rung e rawayeet\assets"
    os.makedirs(assets_dir, exist_ok=True)
    
    # We will try to use Pillow to draw gorgeous premium gradient banners. 
    # If Pillow is not installed, we will install it using pip or write custom light files.
    try:
        from PIL import Image, ImageDraw, ImageFont
        print("Pillow is installed. Generating premium lookbook images...")
    except ImportError:
        print("Pillow is not installed. Installing Pillow...")
        import subprocess
        subprocess.check_call([sys.executable, "-m", "pip", "install", "Pillow"])
        from PIL import Image, ImageDraw, ImageFont

    # Palette
    maroon = (88, 15, 30)
    gold = (197, 168, 128)
    ivory = (253, 251, 247)
    beige = (245, 239, 235)
    charcoal = (17, 17, 17)
    gold_dark = (164, 131, 86)
    
    images_to_create = [
        # Banners
        {"name": "hero_2.jpg", "size": (1920, 1080), "bg": maroon, "fg": gold, "title": "Sartorial Grace", "sub": "Traditional Wear Collection"},
        {"name": "hero_3.jpg", "size": (1920, 1080), "bg": charcoal, "fg": gold, "title": "Modern Fusion", "sub": "Contemporary Cuts Reimagined"},
        {"name": "banner_traditional.jpg", "size": (960, 1080), "bg": maroon, "fg": gold, "title": "Timeless Classics", "sub": "Atelier Traditional Wear"},
        {"name": "banner_modern.jpg", "size": (960, 1080), "bg": charcoal, "fg": gold, "title": "Contemporary Cuts", "sub": "Modern Silhouette Edit"},
        
        # Traditional Outfits
        {"name": "traditional_1.jpg", "size": (600, 800), "bg": maroon, "fg": gold, "title": "Shahzadi Anarkali", "sub": "Luxe Chiffon Edit"},
        {"name": "traditional_1_detail1.jpg", "size": (600, 800), "bg": maroon, "fg": gold, "title": "Shahzadi Anarkali", "sub": "Gold Zardozi Bodice Detail"},
        {"name": "traditional_1_detail2.jpg", "size": (600, 800), "bg": maroon, "fg": gold, "title": "Shahzadi Anarkali", "sub": "Organza Dupatta Hemline"},
        {"name": "traditional_2.jpg", "size": (600, 800), "bg": beige, "fg": maroon, "title": "Zari Linen Kurta", "sub": "Resham Neckline Embroidery"},
        {"name": "traditional_2_detail1.jpg", "size": (600, 800), "bg": beige, "fg": maroon, "title": "Zari Linen Kurta", "sub": "Classic Zari Thread Cuff Detail"},
        {"name": "traditional_3.jpg", "size": (600, 800), "bg": (0, 75, 35), "fg": gold, "title": "Emerald Peshwas Gown", "sub": "24-Kali Raw Silk Gota Kinari"},
        
        # Modern Outfits
        {"name": "modern_1.jpg", "size": (600, 800), "bg": charcoal, "fg": gold, "title": "Velvet Blazer", "sub": "Charcoal Black Hybrid Fit"},
        {"name": "modern_1_detail1.jpg", "size": (600, 800), "bg": charcoal, "fg": gold, "title": "Velvet Blazer", "sub": "Hand-embroidered Gold Bullion Buttons"},
        {"name": "modern_2.jpg", "size": (600, 800), "bg": ivory, "fg": maroon, "title": "Ivory Grace Jumpsuit", "sub": "Kashmiri Waist Belt Accent"},
        
        # Accessories
        {"name": "acc_1.jpg", "size": (600, 800), "bg": beige, "fg": gold_dark, "title": "Sartorial Gold Jhumkas", "sub": "24k Plated Mughal Filigree"},
        {"name": "acc_2.jpg", "size": (600, 800), "bg": ivory, "fg": charcoal, "title": "Premium Khussas", "sub": "Soft Hand-painted Floral motif"},
        
        # About / Story
        {"name": "about_story.jpg", "size": (600, 800), "bg": maroon, "fg": gold, "title": "Our Atelier", "sub": "Where heritage stitching comes alive"},
        
        # Lookbook Gallery
        {"name": "gallery_1.jpg", "size": (800, 800), "bg": maroon, "fg": gold, "title": "Velvet Suite", "sub": "Luxe 2026 Collection"},
        {"name": "gallery_2.jpg", "size": (600, 600), "bg": beige, "fg": maroon, "title": "Block Prints", "sub": "Handmade Heritage"},
        {"name": "gallery_3.jpg", "size": (600, 600), "bg": (0, 75, 35), "fg": gold, "title": "Silk Peshwas", "sub": "Mughal Craftsmanship"},
        {"name": "gallery_4.jpg", "size": (600, 600), "bg": ivory, "fg": gold_dark, "title": "Gold Accessories", "sub": "Traditional Jewellery"},
        {"name": "gallery_5.jpg", "size": (600, 600), "bg": charcoal, "fg": gold, "title": "Luxury Footwear", "sub": "Atelier Slippers"},
        
        # Client Testimonials
        {"name": "client_1.jpg", "size": (200, 200), "bg": maroon, "fg": gold, "title": "ZH", "sub": "Zahra Hashmi"},
        {"name": "client_2.jpg", "size": (200, 200), "bg": gold_dark, "fg": ivory, "title": "FB", "sub": "Fatima Bilal"},
        {"name": "client_3.jpg", "size": (200, 200), "bg": charcoal, "fg": beige, "title": "HA", "sub": "Hamza Abbasi"}
    ]

    for item in images_to_create:
        filepath = os.path.join(assets_dir, item["name"])
        # Check if file already exists (so we don't overwrite hero_1.jpg or others)
        if os.path.exists(filepath):
            continue
            
        print(f"Creating {item['name']}...")
        w, h = item["size"]
        bg_color = item["bg"]
        fg_color = item["fg"]
        
        # Create gradient image
        image = Image.new("RGB", (w, h), bg_color)
        draw = ImageDraw.Draw(image)
        
        # Draw a beautiful subtle luxury border
        border_inset = min(w, h) // 25
        draw.rectangle(
            [(border_inset, border_inset), (w - border_inset, h - border_inset)],
            outline=fg_color,
            width=2
        )
        
        # Draw text labels
        # We can use default font since custom fonts may not exist on system paths
        try:
            # Try to load a standard system font
            font_title = ImageFont.truetype("arial.ttf", min(w, h) // 12)
            font_sub = ImageFont.truetype("arial.ttf", min(w, h) // 22)
        except IOError:
            font_title = ImageFont.load_default()
            font_sub = ImageFont.load_default()
            
        title_text = item["title"]
        sub_text = item["sub"]
        
        # Simple text positioning (centered)
        # Use text length to approximate
        tw_t = len(title_text) * (min(w, h) // 22)
        th_t = min(w, h) // 12
        tw_s = len(sub_text) * (min(w, h) // 40)
        th_s = min(w, h) // 22
        
        draw.text(((w - tw_t)//2, (h // 2) - th_t), title_text, fill=fg_color, font=font_title)
        draw.text(((w - tw_s)//2, (h // 2) + th_s), sub_text, fill=fg_color, font=font_sub)
        
        image.save(filepath, "JPEG", quality=90)
        
    print("All mock lookbook assets generated successfully!")

if __name__ == "__main__":
    main()
