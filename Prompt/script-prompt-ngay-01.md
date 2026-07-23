# Video Script Prompt - Ngày 01 (Bản phân cảnh nội dung)

Dưới đây là kịch bản chi tiết và yêu cầu chuyển động của từng phân cảnh cho video Ngày 01 để nạp vào hệ thống sinh code Remotion.

* **Thông tin Metadata chung:**
  * **Ngày:** 1
  * **Nhóm:** Viral / TOFU (Kéo người lạ)
  * **Tiêu đề:** "SE bão hòa, chuyển sang DE có thực sự là 'phao cứu sinh'?"
  * **Tổng thời lượng:** 60 giây (1800 frames, 30fps)
  * **Màu sắc cốt lõi:** Nền gradient bạc (`#FCFCFC` -> `#CBCBCB`), nhấn đỏ (`#EC1919` -> `#B81918`). Không đổ bóng đáy, không làm mờ/làm sáng nền.

---

## CHI TIẾT 8 PHÂN CẢNH (SCENES)

### Cảnh 1: Hook 1 (Thời lượng: 0s - 4s / 120 frames)
* **Voiceover:** "Web Dev bão hòa, lương chững... lo sợ đào thải ở tuổi 30? Đây là thực tế tuyển dụng năm nay."
* **Chữ hiển thị (On-screen text):**
  * Tiêu đề chính: "WEB DEV BÃO HÒA?" (Font: UTM Nokia, Màu: Đen `#111111`, Cỡ chữ: `54px`-`60px`)
  * Tiêu đề phụ: "TUỔI 30 ĐÀO THẢI?" (Font: UTM Nokia, Màu: Đỏ `#EC1919`, Cỡ chữ: `40px`)
* **Thành phần UI:**
  * 3 thẻ step nhỏ ở phía dưới: "Lương chững" (Trục 1), "Đào thải" (Trục 2), "Tỷ lệ chọi" (Trục 3). Các thẻ này có viền đỏ mảnh `#EC1919`, nền trong suốt hoàn toàn, chữ đen nhỏ gọn.
* **Layout & Chuyển động:**
  * Tất cả các chữ và thẻ step được xếp gọn gàng ở tâm của **Vùng Nội dung (Content Zone)** và được căn giữa toàn bộ.
  * Các thẻ step xuất hiện nảy nhẹ (scale up) sau 1s.

---

### Cảnh 2: Hook 2 (Thời lượng: 4s - 8s / 120 frames)
* **Voiceover:** "Nhưng... có một cánh cửa khác mang tên Data Engineering... đang cực kỳ khát nhân sự có gốc Backend."
* **Chữ hiển thị:**
  * Tiêu đề chính: "LỐI THOÁT NÀO CHO SE?" (Màu: Đỏ `#EC1919`, Font: UTM Nokia, Cỡ: `54px`)
* **Thành phần UI:**
  * Hộp thông tin chính giữa: "DATA ENGINEERING" (Nền đỏ trong suốt viền bạc mỏng, chữ trắng nổi bật, kích thước chữ `28px`).
  * 2 thẻ phụ bên dưới: "Học Spark/Kafka" (Bước 1), "Up Thu Nhập" (Bước 2) - viền đỏ, nền trong suốt hoàn toàn.
* **Layout & Chuyển động:**
  * Toàn bộ hộp và thẻ căn giữa tuyệt đối trong Content Zone. 
  * Tiêu đề chính trượt nhẹ từ dưới lên (Slide Up), hộp thông tin scale nảy nhẹ từ 0 lên 1.

---

### Cảnh 3: Web Dev Competition (Thời lượng: 8s - 16s / 240 frames)
* **Voiceover:** "Thị trường Web Developer hiện tại đang chứng kiến tỷ lệ chọi đỏ rực. Hàng ngàn CV chen chúc cho một vị trí Fresher."
* **Chữ hiển thị:**
  * Tiêu đề chính: "TỶ LỆ CHỌI WEB DEV" (Màu: Đen `#111111`, Cỡ: `40px`)
  * Nhấn mạnh: "CỰC KỲ CAO 🔴" (Màu: Đỏ `#EC1919`, Cỡ: `40px`)
* **Thành phần UI:**
  * Danh sách 3 dòng hiển thị lần lượt kiểu tin nhắn:
    * Dòng 1: "Web Dev: Tỷ lệ chọi đỏ rực (Bão Hòa)" (Nổi bật đỏ nhạt)
    * Dòng 2: "Fresher: Hàng ngàn CV chen chúc" (Nổi bật đỏ nhạt)
    * Dòng 3: "Data Engineer: Doanh nghiệp cực khát" (Nổi bật xanh cyan nhạt)
  * Một chấm đỏ chỉ báo (pointer node) tự động trượt dọc theo 3 dòng khi chúng kích hoạt.
* **Layout & Chuyển động:**
  * Danh sách xếp chồng dọc và căn giữa toàn bộ trong Content Zone.
  * Chấm chỉ báo di chuyển khớp theo frame tương ứng để dẫn dắt thị giác.

---

### Cảnh 4: Enterprise Big Data (Thời lượng: 16s - 25s / 270 frames)
* **Voiceover:** "Trong khi đó, các doanh nghiệp lớn, ngân hàng, thương mại điện tử đang ngập trong dữ liệu thô và cực kỳ thiếu kỹ sư xử lý Big Data."
* **Chữ hiển thị:**
  * Tiêu đề: "DOANH NGHIỆP NGẬP TRONG" (Màu: Đen, Cỡ: `40px`)
  * Nhãn nhấn mạnh: "BIG DATA" (Nền đỏ mỏng, chữ trắng, Font: UTM Nokia, Cỡ: `36px`)
* **Thành phần UI:**
  * Phía bên trái: 3 thẻ nhỏ xếp chồng "Banking", "E-Commerce", "Mobile App".
  * Phía bên phải: 1 vòng tròn lớn biểu diễn "Data Pipeline".
  * 3 đường nét đứt SVG mảnh màu đỏ nối từ 3 thẻ bên trái vào vòng tròn bên phải, với các hạt tròn phát sáng chạy dọc theo đường nối.
* **Layout & Chuyển động:**
  * Sơ đồ kết nối này được gom cụm và căn giữa toàn bộ trong Content Zone.
  * Hạt tròn dữ liệu di chuyển tuần hoàn dọc theo đường dẫn từ trái qua phải.

---

### Cảnh 5: Skill Transfer 50% (Thời lượng: 25s - 35s / 300 frames)
* **Voiceover:** "Lợi thế lớn nhất của Software Engineer khi chuyển sang DE là gì? Bạn đã có sẵn tư duy logic, và kỹ năng code Python, Java tốt... Nghĩa là... bạn đã đi được 50% chặng đường rồi!"
* **Chữ hiển thị:**
  * Tiêu đề chính: "BẠN ĐÃ ĐI ĐƯỢC" (Cỡ: `44px`)
  * Tiêu đề nhấn mạnh: "50% CHẶNG ĐƯỜNG!" (Màu: Đỏ `#EC1919`, Cỡ: `54px`)
* **Thành phần UI:**
  * 1 thanh tiến trình (Progress Bar) chạy từ 0% đến 50%. Bên trong hiện chữ "50% Đã Có (Gốc SE)".
  * Lưới 4 thẻ kỹ năng sẵn có: "Python/Java", "Tư duy logic", "Database SQL", "Hệ thống Backend" (Viền mảnh, nền trong suốt).
* **Layout & Chuyển động:**
  * Thanh tiến trình và lưới 4 thẻ xếp chồng dọc, căn giữa trong Content Zone.
  * Tiến trình chạy mượt từ trái sang phải dừng ở 50%. 4 thẻ xuất hiện tuần tự.

---

### Cảnh 6: Skill Transfer Complete (Thời lượng: 35s - 45s / 300 frames)
* **Voiceover:** "Chỉ cần đắp thêm 50% kiến thức dữ liệu lớn còn lại như Spark, Airflow, và Kafka..."
* **Chữ hiển thị:**
  * Tiêu đề chính: "ĐẮP THÊM 50% KIẾN THỨC" (Cỡ: `40px`)
  * Tiêu đề phụ: "ĐỂ CHẠM MỐC 100%!" (Màu: Đỏ, Cỡ: `54px`)
* **Thành phần UI:**
  * Thanh tiến trình tiếp tục chạy từ 50% đến 100% với hiệu ứng quét sáng.
  * 3 thẻ lớn xếp chồng dọc hiển thị các công cụ bổ sung:
    1. "Hạ tầng Big Data (Spark)"
    2. "Hệ thống real-time (Kafka)"
    3. "Điều phối quy trình (Airflow)"
* **Layout & Chuyển động:**
  * Căn giữa toàn bộ trong Content Zone. Thanh tiến trình chạy tiếp đến 100%. Các thẻ công cụ xuất hiện nảy lên khi thanh đạt mốc tương ứng.

---

### Cảnh 7: Career Upgrade (Thời lượng: 45s - 52s / 210 frames)
* **Voiceover:** "Đừng kẹt lại vùng bão hòa. Hãy nâng cấp lên Data Engineer để đón đầu kỷ nguyên Big Data."
* **Chữ hiển thị:**
  * Tiêu đề: "NÂNG CẤP SỰ NGHIỆP" (Cỡ: `44px`)
  * Nhấn mạnh: "VỚI DATA ENGINEER" (Màu: Đỏ, Cỡ: `54px`)
* **Thành phần UI:**
  * Danh sách 3 thẻ lựa chọn xếp chồng dọc:
    * Thẻ A: "Tránh kẹt vùng bão hòa"
    * Thẻ B: "Đón đầu kỷ nguyên AI & Big Data" (Có highlight đỏ nhẹ ở viền)
    * Thẻ C: "Lộ trình chuẩn SA từ Tech Lead"
* **Layout & Chuyển động:**
  * Căn giữa toàn bộ trong Content Zone. Các thẻ xuất hiện so le từ trên xuống dưới.

---

### Cảnh 8: CTA Ebook Mockup (Thời lượng: 52s - 60s / 240 frames)
* **Voiceover:** "Hãy bình luận ngay chữ 'DE'... để nhận lộ trình chuyển ngành tối ưu từ Tech Lead Rikkeisoft!"
* **Chữ hiển thị:**
  * Tiêu đề chính: "BÌNH LUẬN 'DE' NHẬN LỘ TRÌNH!" (Font: UTM Nokia, Cỡ: `48px`)
* **Thành phần UI:**
  * 1 thẻ lớn chứa thông tin: "Quà Tặng Lộ Trình Chuyển Ngành DE".
  * Phía dưới là một ô bình luận mô phỏng (Comment input bar): Hiện biểu tượng chat, dòng chữ "DE" tự động gõ vào và nút "Gửi".
* **Layout & Chuyển động:**
  * Căn giữa toàn bộ trong Content Zone.
  * Chữ "DE" xuất hiện từng ký tự (hiệu ứng typing) đi kèm con trỏ nhấp nháy, sau đó nút "Gửi" scale nhẹ mô phỏng cú click.
