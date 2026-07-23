# HƯỚNG DẪN THIẾT KẾ ẢNH BẰNG GEMINI (IMAGEN 3) - CHUẨN VIDEO DỌC 9:16

Tài liệu này định nghĩa hệ quy chuẩn thiết kế hình ảnh (Visual Identity) cho chuỗi video ngắn. Sử dụng tài liệu này làm chỉ dẫn đầu vào (Style Guide) để viết prompt hoặc cung cấp cho Gemini khi tạo ảnh nền cho từng phân cảnh.

---

## 1. PHONG CÁCH HÌNH ẢNH CHỦ ĐẠO (VISUAL IDENTITY)

Để đạt được chất lượng hình ảnh đồng nhất, chuyên nghiệp và mang tính công nghệ cao (Premium Tech), tất cả ảnh nền do Gemini tạo ra phải tuân thủ nghiêm ngặt 3 trụ cột phong cách sau:

### Trụ cột 1: Cinematic Realism & 3D Tech
* **Chất liệu:** Kết hợp giữa ảnh chụp chân thực điện ảnh (Cinematic Photo) và các yếu tố công nghệ 3D (Hologram, bảng mạch, hạt dữ liệu phát sáng).
* **Đặc trưng:** Chi tiết da người sắc nét (skin texture), độ sâu trường ảnh nông (shallow depth of field), phông nền mờ nhẹ (bokeh) để làm nổi bật chủ thể chính.

### Trụ cột 2: Glassmorphism (Hiệu ứng kính mờ)
* **Đặc trưng:** Các bề mặt điều khiển hoặc màn hình ảo dạng kính mờ (frosted glass) lơ lửng.
* **Viền phát sáng:** Viền kính mỏng, sắc nét, phát sáng nhẹ (neon glow) bằng tông màu xanh Cyan hoặc đỏ để tạo cảm giác công nghệ tương lai.

### Trụ cột 3: Brand Color Palette (Tỷ lệ phối màu)
* **60% Dominant (Nền/Chuyển màu):** Bạc sáng, xám kim loại, trắng xám sang trọng (`#FCFCFC` đến `#CBCBCB`).
* **30% Secondary (Điểm nhấn/Cảnh báo):** Đỏ thương hiệu (`#EC1919` / `#B81918`) dạng ánh sáng neon hoặc chi tiết máy tính.
* **10% Accent (Tương phản):** Đen bóng đêm (`#111111`) hoặc xanh Cyan phát sáng (`#00E5FF`) để tăng độ sâu.

---

## 2. QUY TẮC BỐ CỤC & TÁCH BIỆT BỐI CẢNH (LAYOUT & SEPARATION CONSTRAINTS)

> [!WARNING]
> **RÀNG BUỘC PHÂN CHIA BACKGROUND & REACT UI OVERLAY:**
> * **Chỉ vẽ Bối Cảnh (Environment-Only):** Ảnh sinh ra chỉ đóng vai trò làm bối cảnh nền (không gian làm việc, phòng server, bối cảnh số). Không được chứa các chi tiết đồ họa cứng như: thanh tiến trình (progress bar), thẻ chữ, biểu đồ, nút bấm tĩnh. Tất cả các thành phần này sẽ được React/Remotion vẽ đè lên ở dạng động.
> * **Không có chữ:** Tuyệt đối không vẽ bất kỳ chữ cái, từ ngữ, ký tự hay logo nào lên màn hình thiết bị hoặc phông nền (`no text, no letters, no words, no typography, clean screen, no logos`).
> * **Không gian phụ đề:** Chừa trống hoàn toàn 1/3 vùng phía dưới màn hình (Safe Zone cho Karaoke Subtitles).

* **Định dạng khung hình:** Tỷ lệ dọc `9:16` (Vertical).
* **Góc máy:** Ưu tiên góc máy cận cảnh (Close-up) hoặc góc máy ngang tầm mắt (Eye-level shot) với chuyển động chậm (Slow-zoom) giả lập trong Remotion.

---

## 3. THƯ VIỆN PROMPTS CHI TIẾT CHO TỪNG PHÂN CẢNH (NGÀY 1)

Dưới đây là danh sách prompt chuẩn hóa bằng tiếng Anh đã được tối ưu để chạy trên **Gemini Imagen 3**:

### Cảnh 1: Lập trình viên Web Dev bão hòa (Scene 1)
* **Prompt:**
  ```text
  An ultra-realistic cinematic photo of a tired young Vietnamese male software developer in his late 20s, looking exhausted, resting his head on his arm on a wooden desk next to his open laptop late at night. The laptop screen is open, casting a soft cool white and blue glow onto his face. The background is a dark room with a very subtle, dim deep red ambient light. Masterpiece, highly detailed skin texture, realistic reflection on the screen, raw photo style, professional color grading with grays, blacks, and subtle red accents. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.
  ```

### Cảnh 2: Lối thoát Data Engineering tự tin (Scene 2)
* **Prompt:**
  ```text
  An ultra-realistic portrait photo of a confident, smiling young Vietnamese male data engineer in his late 20s, sitting at a clean desk in a modern high-tech corporate office. He is looking at his laptop screen. Bright and clean studio lighting with soft shadows. The office has large glass windows and concrete walls in the background. The color palette is dominated by clean silver-grays, whites, and subtle thin glowing deep red accent lines on the desk edge. Sharp focus, shallow depth of field, highly detailed, photorealistic, 8k resolution. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.
  ```

### Cảnh 3: Tỷ lệ chọi cực cao - CV bị gạt bỏ (Scene 3)
* **Prompt:**
  ```text
  An ultra-realistic conceptual photo of a minimalist dark office desk, close-up of a hand clicking a computer mouse. On the monitor in the background, multiple blurred document cards are being swept away quickly. Soft blue screen glow reflecting on the hand, contrasted by a warning-red light illuminating the background wall. Cinematic lighting, dramatic atmosphere. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.
  ```

### Cảnh 4: Dòng chảy dữ liệu Big Data bùng nổ (Scene 4)
* **Prompt:**
  ```text
  An ultra-realistic 3D conceptual visualization of a futuristic big data processing network system. A clean central core database node connected to multiple surrounding smaller node spheres through glowing data pipeline lines. The lines are flowing with small bright particles. The entire system is rendered in metallic silver-gray, clean white, and glowing deep red colors. The background is a clean, minimal gradient of silver-white and gray. Soft corporate studio lighting, premium technology aesthetic, sharp details, glassmorphism elements, 8k resolution. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.
  ```

### Cảnh 5: Lợi thế sẵn có 50% (Scene 5)
* **Prompt:**
  ```text
  An ultra-realistic 3D visualization of a futuristic technology laboratory workspace, with abstract holographic code structures and logical database blocks floating in a clean, minimal environment. Neon red and bright white ambient glow, clean silver-gray background. Masterpiece, high-tech aesthetic. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.
  ```

### Cảnh 6: Đắp thêm 50% Big Data tools (Scene 6)
* **Prompt:**
  ```text
  An ultra-realistic 3D visualization of abstract cloud database nodes and network cluster architectures floating in a dark virtual tech space. Glowing lines connecting database structures, neon red and bright white accent lighting. Futuristic cyber atmosphere. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.
  ```

### Cảnh 7: Nâng cấp sự nghiệp tự tin (Scene 7)
* **Prompt:**
  ```text
  An ultra-realistic photo of a confident and successful young Vietnamese male engineer in smart casual clothes, walking forward through the office lobby, smiling, looking self-assured. High-end spacious corporate office lobby with floor-to-ceiling glass windows, indoor green plants, and clean gray architecture. Soft natural sunlight filling the room, cinematic daylight. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.
  ```

### Cảnh 8: Ebook mockup quà tặng (Scene 8)
* **Prompt:**
  ```text
  An ultra-realistic 3D mockup of a modern digital tablet displaying a clean cover page of a tech guidebook, lying flat on a sleek metallic silver desk. The cover design on the tablet screen features an abstract minimalist technology network pattern with clean lines glowing in deep red and silver-white. The environment is a clean, bright studio setup with soft shadows and a minimal silver-gray gradient background. High-end product photography style, clean reflections, photorealistic texture. Clean screen, no text, no letters, no words, no logos. Aspect ratio 9:16.
  ```
