# HƯỚNG DẪN THIẾT KẾ ẢNH BẰNG GEMINI (IMAGEN 3) - CHUẨN VIDEO DỌC 9:16 (Bản Tối Ưu)

Tài liệu này định nghĩa hệ quy chuẩn thiết kế hình ảnh (Visual Identity) cho chuỗi video ngắn. Sử dụng tài liệu này làm chỉ dẫn đầu vào (Style Guide) để viết prompt hoặc cung cấp cho Gemini khi tạo ảnh nền cho từng phân cảnh, đảm bảo tính sắc nét của nền và tránh chồng đè giao diện.

---

## 1. PHONG CÁCH HÌNH ẢNH CHỦ ĐẠO (VISUAL IDENTITY)

Để đạt được chất lượng hình ảnh đồng nhất, chuyên nghiệp và mang tính công nghệ cao (Premium Tech), tất cả ảnh nền do Gemini tạo ra phải tuân thủ nghiêm ngặt 3 trụ cột phong cách sau:

### Trụ cột 1: Cinematic Realism & Sharp Tech
* **Chất liệu:** Kết hợp giữa ảnh chụp chân thực điện ảnh (Cinematic Photo) và các yếu tố công nghệ (sảnh văn phòng, phòng lab, server).
* **Đặc trưng:** Chi tiết cực kỳ sắc nét (highly detailed skin texture, textures of walls and tech devices), **giữ nét sâu toàn bộ khung cảnh (sharp focus throughout)**.
* **Cấm làm mờ:** Tuyệt đối không dùng hiệu ứng làm mờ hậu cảnh (no bokeh, no background blur, no shallow depth of field) để đảm bảo thấy rõ toàn bộ chi tiết của nền phía sau.

### Trụ cột 2: Safe Zone & Rule of Thirds (Quy tắc 1/3)
* **Bố cục nhân vật:** Nhân vật chính (developer, data engineer) luôn được đặt lệch hẳn sang bên phải (right third) hoặc phần đáy màn hình.
* **Chừa trống không gian:** Chừa trống hoàn toàn 2/3 không gian phía trên và bên trái làm không gian sạch (clear canvas) để Remotion vẽ đè các tiêu đề và card thông tin căn giữa.

### Trụ cột 3: Brand Color Palette (Tỷ lệ phối màu)
* **60% Dominant (Nền/Chuyển màu):** Bạc sáng, xám kim loại, trắng xám sang trọng (`#FCFCFC` đến `#CBCBCB`).
* **30% Secondary (Điểm nhấn/Cảnh báo):** Đỏ thương hiệu (`#EC1919` / `#B81918`) dạng ánh sáng neon hoặc chi tiết trang trí.
* **10% Accent (Tương phản):** Đen (`#111111`) hoặc xanh Cyan phát sáng (`#00E5FF`) tăng độ sâu.

---

## 2. QUY TẮC BỐ CỤC & TÁCH BIỆT BỐI CẢNH (LAYOUT & SEPARATION CONSTRAINTS)

> [!IMPORTANT]
> **RÀNG BUỘC PHÂN CHIA BACKGROUND & REACT UI OVERLAY:**
> * **Chỉ vẽ Bối Cảnh (Environment-Only):** Ảnh sinh ra chỉ đóng vai trò làm bối cảnh nền (không gian làm việc, phòng server, bối cảnh số). Không được chứa các chi tiết đồ họa cứng như: thanh tiến trình (progress bar), thẻ chữ, biểu đồ, nút bấm tĩnh. Tất cả các thành phần này sẽ được React/Remotion vẽ đè lên ở dạng động.
> * **Không có chữ:** Tuyệt đối không vẽ bất kỳ chữ cái, từ ngữ, ký tự hay logo nào lên màn hình thiết bị hoặc phông nền (`no text, no letters, no words, no typography, clean screen, no logos`).
> * **Không làm mờ/làm sáng nền:** Giữ nguyên chi tiết ảnh nền gốc sắc nét, không dùng bộ lọc làm mờ hoặc làm lóa.

---

## 3. THƯ VIỆN PROMPTS CHI TIẾT CHO 8 PHÂN CẢNH (NGÀY 1)

Dưới đây là danh sách prompt chuẩn hóa bằng tiếng Anh đã được tối ưu để chạy trên **Gemini Imagen 3**:

### Cảnh 1: Lập trình viên Web Dev bão hòa (Scene 1)
```text
An ultra-realistic cinematic photo of a tired young Vietnamese male software developer in his late 20s, looking exhausted, sitting at a wooden desk late at night. He is positioned on the right side of the frame, resting his head on his arm. On the left side of the desk is his open laptop, casting a soft cool glow. The entire left-middle and upper-middle areas of the frame are empty, dark, and simple, with a subtle dim deep red ambient backlight. Masterpiece, highly detailed skin texture, sharp focus throughout, clear details, no background blur, no bokeh. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.
```

### Cảnh 2: Lối thoát Data Engineering tự tin (Scene 2)
```text
An ultra-realistic portrait photo of a confident, smiling young Vietnamese male data engineer in his late 20s, sitting in a modern high-tech office. The subject is positioned on the right third of the frame, looking towards his laptop. The left-middle and upper-middle areas are clean and uncluttered, showing a background of large glass windows and concrete walls. Bright, clean studio lighting with soft shadows. The color palette is dominated by clean silver-grays, whites, with subtle thin glowing deep red accent lines. Sharp focus throughout, clear background details, no blur, no bokeh, highly detailed, photorealistic, 8k resolution. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.
```

### Cảnh 3: Tỷ lệ chọi cực cao - CV bị gạt bỏ (Scene 3)
```text
An ultra-realistic conceptual photo of a minimalist corporate tech desk. Close-up of a hand clicking a computer mouse on the bottom-right corner of the frame. The background is a clean, dark, warning-red and charcoal-gray wall, in sharp focus with clear details, no blur, no bokeh. Soft blue screen glow gently reflects on the desk. The central and upper areas are completely clean, empty negative space. Cinematic soft lighting, professional color grading. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.
```

### Cảnh 4: Dòng chảy dữ liệu Big Data bùng nổ (Scene 4)
```text
An ultra-realistic cinematic photo of a modern high-tech server room with rows of server racks. The server racks are in sharp focus, showing clean white and silver-gray structures with subtle blinking deep red led indicators. The entire background is sharp and clear with fully visible details, no blur, no bokeh. The center of the frame is clean and uncluttered. No floating nodes, no digital lines, no graphic diagrams, no charts. Premium technology aesthetic, soft studio lighting, clean gradients, 8k resolution. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.
```

### Cảnh 5: Lợi thế sẵn có 50% (Scene 5)
```text
An ultra-realistic 3D render of a clean, minimalist futuristic technology laboratory background. The environment is extremely minimal, showing soft silver-gray walls and a subtle glowing red accent line in the far distance. No floating code, no database blocks, no graphics. The entire background is in sharp focus with fully visible details, no blur, no bokeh, providing a clean, uncluttered canvas for UI overlay. Masterpiece, premium tech-grey style. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.
```

### Cảnh 6: Đắp thêm 50% Big Data tools (Scene 6)
```text
An ultra-realistic 3D render of a futuristic clean virtual technology room. The environment is highly minimal, with soft silver-white gradients, clean metallic textures, and a subtle glowing red ambient light. No floating network nodes, no digital diagrams, no lines. The entire background is in sharp focus with fully visible details, no blur, no bokeh. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.
```

### Cảnh 7: Nâng cấp sự nghiệp tự tin (Scene 7)
```text
An ultra-realistic photo of a confident and smiling young Vietnamese male engineer in smart casual clothes, walking forward. He is positioned on the right third of the frame, looking self-assured. The left side of the frame shows a clean, spacious, high-end corporate office lobby with glass walls and indoor plants. The entire scene is in sharp focus with clear details, no blur, no bokeh. Soft natural daylight, cinematic lighting, clean gray and silver palette with red accents. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.
```

### Cảnh 8: Ebook mockup quà tặng (Scene 8)
```text
An ultra-realistic 3D mockup of a modern digital tablet lying flat on a sleek metallic silver desk, positioned in the lower third of the frame. The tablet screen shows a clean abstract tech pattern glowing in deep red and silver-white. The upper and middle areas of the frame are a clean, empty, minimal silver-gray gradient background, in sharp focus with clear details, no blur, no bokeh. High-end product photography style, clean reflections, photorealistic texture. No text, no letters, no words, no logos on the tablet cover. Aspect ratio 9:16.
```
