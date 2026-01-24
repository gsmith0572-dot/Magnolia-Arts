from PIL import Image

def remove_background(input_path, output_path):
    try:
        img = Image.open(input_path)
        img = img.convert("RGBA")
        datas = img.getdata()

        newData = []
        for item in datas:
            # Check for white or light gray (checkerboard pattern usually)
            # Threshold: r,g,b > 200 is a safe bet for white/light gray backgrounds in screenshots
            if item[0] > 200 and item[1] > 200 and item[2] > 200:
                newData.append((255, 255, 255, 0))
            else:
                newData.append(item)

        img.putdata(newData)
        # Crop the image to content to remove excess transparent space which makes it look small
        bbox = img.getbbox()
        if bbox:
            img = img.crop(bbox)
            
        img.save(output_path, "PNG")
        print("Successfully processed image")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    remove_background("public/images/logo_ref_v3.png", "public/images/logo_processed.png")
