# Prompts Generate - Ngày 01 (Bản Tối Ưu)

Tài liệu tổng hợp Prompt tạo hình ảnh (Imagen 3) và video (Kling AI) dựa trên Storyboard Ngày 01, được tối ưu hóa để giữ nền sắc nét, thấy rõ chi tiết, căn chỉnh không gian an toàn (Safe Zone) và không chồng đè giao diện.

---

## 1. PROMPTS TẠO ẢNH (IMAGEN)
*Yêu cầu chung: Ảnh sắc nét toàn bộ (sharp focus), không làm mờ hậu cảnh (no background blur / no bokeh), giữ nguyên chi tiết nền, đúng màu thương hiệu (Bạc/Đỏ), không tự vẽ text/logo.*

### 1.1. Cảnh 1: Lập trình viên Web Dev bão hòa (Scene 1)
*   **Prompt:**
    ```text
    An ultra-realistic cinematic photo of a tired young Vietnamese male software developer in his late 20s, looking exhausted, sitting at a wooden desk late at night. He is positioned on the right side of the frame, resting his head on his arm. On the left side of the desk is his open laptop, casting a soft cool glow. The entire left-middle and upper-middle areas of the frame are empty, dark, and simple, with a subtle dim deep red ambient backlight. Masterpiece, highly detailed skin texture, sharp focus throughout, clear details, no background blur, no bokeh. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.
    ```

### 1.2. Cảnh 2: Kỹ sư công nghệ tự tin (Scene 2)
*   **Prompt:**
    ```text
    An ultra-realistic portrait photo of a confident, smiling young Vietnamese male data engineer in his late 20s, sitting in a modern high-tech office. The subject is positioned on the right third of the frame, looking towards his laptop. The left-middle and upper-middle areas are clean and uncluttered, showing a background of large glass windows and concrete walls. Bright, clean studio lighting with soft shadows. The color palette is dominated by clean silver-grays, whites, with subtle thin glowing deep red accent lines. Sharp focus throughout, clear background details, no blur, no bokeh, highly detailed, photorealistic, 8k resolution. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.
    ```

### 1.3. Cảnh 3: CV bị từ chối (Scene 3)
*   **Prompt:**
    ```text
    An ultra-realistic conceptual photo of a minimalist corporate tech desk. Close-up of a hand clicking a computer mouse on the bottom-right corner of the frame. The background is a clean, dark, warning-red and charcoal-gray wall, in sharp focus with clear details, no blur, no bokeh. Soft blue screen glow gently reflects on the desk. The central and upper areas are completely clean, empty negative space. Cinematic soft lighting, professional color grading. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.
    ```

### 1.4. Cảnh 4: Phòng Server chứa dữ liệu lớn (Scene 4)
*   **Prompt:** (Lưu ý: Không vẽ các node và line để tránh trùng lặp với code vẽ SVG của Remotion)
    ```text
    An ultra-realistic cinematic photo of a modern high-tech server room with rows of server racks. The server racks are in sharp focus, showing clean white and silver-gray structures with subtle blinking deep red led indicators. The entire background is sharp and clear with fully visible details, no blur, no bokeh. The center of the frame is clean and uncluttered. No floating nodes, no digital lines, no graphic diagrams, no charts. Premium technology aesthetic, soft studio lighting, clean gradients, 8k resolution. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.
    ```

### 1.5. Cảnh 5: Nền phòng Lab công nghệ tối giản (Scene 5)
*   **Prompt:** (Lưu ý: Không vẽ code và block lơ lửng để làm nổi bật lưới card của Remotion)
    ```text
    An ultra-realistic 3D render of a clean, minimalist futuristic technology laboratory background. The environment is extremely minimal, showing soft silver-gray walls and a subtle glowing red accent line in the far distance. No floating code, no database blocks, no graphics. The entire background is in sharp focus with fully visible details, no blur, no bokeh, providing a clean, uncluttered canvas for UI overlay. Masterpiece, premium tech-grey style. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.
    ```

### 1.6. Cảnh 6: Nền không gian ảo Cloud tối giản (Scene 6)
*   **Prompt:**
    ```text
    An ultra-realistic 3D render of a futuristic clean virtual technology room. The environment is highly minimal, with soft silver-white gradients, clean metallic textures, and a subtle glowing red ambient light. No floating network nodes, no digital diagrams, no lines. The entire background is in sharp focus with fully visible details, no blur, no bokeh. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.
    ```

### 1.7. Cảnh 7: Kỹ sư bước đi tự tin ở sảnh (Scene 7)
*   **Prompt:**
    ```text
    An ultra-realistic photo of a confident and smiling young Vietnamese male engineer in smart casual clothes, walking forward. He is positioned on the right third of the frame, looking self-assured. The left side of the frame shows a clean, spacious, high-end corporate office lobby with glass walls and indoor plants. The entire scene is in sharp focus with clear details, no blur, no bokeh. Soft natural daylight, cinematic lighting, clean gray and silver palette with red accents. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.
    ```

### 1.8. Cảnh 8: Mockup Ebook trên bàn (Scene 8)
*   **Prompt:**
    ```text
    An ultra-realistic 3D mockup of a modern digital tablet lying flat on a sleek metallic silver desk, positioned in the lower third of the frame. The tablet screen shows a clean abstract tech pattern glowing in deep red and silver-white. The upper and middle areas of the frame are a clean, empty, minimal silver-gray gradient background, in sharp focus with clear details, no blur, no bokeh. High-end product photography style, clean reflections, photorealistic texture. No text, no letters, no words, no logos on the tablet cover. Aspect ratio 9:16.
    ```

---

## 2. PROMPTS TẠO VIDEO (KLING AI)
*Yêu cầu chung: Camera chuyển động mượt mà, giữ nét sâu toàn bộ khung cảnh (deep focus, no blur, no bokeh).*

### 2.1. Cảnh 1: Dev mệt mỏi
*   **Prompt:**
    ```text
    Camera movement: Slow and smooth zoom in on the subject's face.
    Subject: A tired young Vietnamese male software developer in his late 20s, resting his chin on his hands, looking exhausted at his laptop, blinking slowly, showing stress. He is positioned on the right side of the frame.
    Environment: A dark room late at night, a laptop keyboard on a wooden desk.
    Lighting: Laptop screen casts soft white glow on his face, with dim deep red ambient backlight.
    Constraint: Sharp focus throughout, no background blur, no bokeh. Clean screen, no text, no letters, no words, no subtitles.
    Duration: 8 seconds video clip.
    ```

### 2.2. Cảnh 2: Kỹ sư công nghệ tự tin
*   **Prompt:**
    ```text
    Camera movement: Slow horizontal pan from left to right (Pan right).
    Subject: A confident young Vietnamese male IT professional, typing on a laptop, smiling slightly, positioned on the right third of the frame.
    Environment: A modern tech office, clean silver-gray desks, glass walls.
    Lighting: Clean daylight, desk edge has glowing red accent lines.
    Constraint: Sharp focus throughout, no blur, no bokeh. Clean screen, no text, no letters, no words.
    Duration: 8 seconds video clip.
    ```

### 2.3. Cảnh 3: CV bị từ chối
*   **Prompt:**
    ```text
    Camera movement: Static close-up shot.
    Subject: A close-up of a hand clicking a computer mouse on a desk at the bottom-right corner.
    Environment: Minimalist dark office desk, with warning-red light illuminating the background wall.
    Constraint: Sharp focus throughout, clear details, no blur, no bokeh. Clean screen, no text, no letters, no words.
    Duration: 8 seconds video clip.
    ```

### 2.4. Cảnh 4: Dòng chảy Big Data (Nền phòng server)
*   **Prompt:**
    ```text
    Camera movement: Slow crane shot, zooming out.
    Subject: Rows of high-tech modern server racks with blinking red LED indicators. The center of the frame is clean and empty.
    Environment: Futuristic white and silver server room.
    Constraint: Sharp focus throughout, no blur, no bokeh. Clean screen, no text, no letters, no words.
    Duration: 8 seconds video clip.
    ```
