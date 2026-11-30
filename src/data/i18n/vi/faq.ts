import type { FaqCategoryText } from "../../faq";

/** Vietnamese FAQ translations: text fields only, keyed by category `id` (see src/i18n/README.md). */
export const faqCategories: FaqCategoryText[] = [
  {
    id: "essentials",
    topicName: "Những điều cơ bản",
    heading: "Tìm hiểu về ECOKlien",
    items: [
      {
        question: "ECOKlien là gì?",
        answer:
          "ECOKlien là hệ thống xử lý chất thải lỏng y tế dành cho cơ sở y tế và phòng xét nghiệm. Hệ thống sử dụng công nghệ điện hóa tiên tiến để xử lý và khử trùng chất thải lỏng có nguy cơ lây nhiễm, với thiết kế nhỏ gọn, dạng module và lắp đặt là chạy để xử lý tại chỗ.\n\nNền tảng được cấu hình theo nguồn thải, lưu lượng và yêu cầu xử lý của từng cơ sở, thay vì áp dụng một giải pháp chung cho tất cả.",
      },
      {
        question: "ECOKlien được thiết kế cho những cơ sở nào?",
        answer:
          "ECOKlien được thiết kế chuyên biệt cho bệnh viện, phòng xét nghiệm y khoa, trung tâm chẩn đoán, khu thủ thuật lâm sàng, trung tâm phẫu thuật trong ngày và cơ sở nghiên cứu y sinh có phát sinh chất thải lỏng nguy hại hoặc có nguy cơ lây nhiễm.",
      },
      {
        question: "ECOKlien có thể xử lý những loại chất thải lỏng nào?",
        answer:
          "Hệ thống được cấu hình để xử lý nhiều dòng chất thải lâm sàng khác nhau, bao gồm máu, dịch cơ thể, nước tiểu, đờm, hóa chất xét nghiệm, chất thải lọc máu và nước rửa từ các thủ thuật.",
      },
    ],
  },
  {
    id: "technology",
    topicName: "Công nghệ xử lý",
    heading: "Cách thức hoạt động",
    items: [
      {
        question: "Lò phản ứng sơ cấp và Lò phản ứng thứ cấp phối hợp với nhau như thế nào?",
        answer:
          "Lò phản ứng sơ cấp làm mất ổn định các chất ô nhiễm và kết tụ chúng thành bông cặn lớn hơn, giúp việc tách dễ dàng hơn. Chất rắn tạo thành được tách khỏi chất lỏng, làm giảm tải lượng ô nhiễm. Các bước xử lý điện hóa và khử trùng tiếp theo tác động lên chất ô nhiễm hữu cơ và vi sinh vật còn lại.\n\nQuy trình xử lý được trao đổi dựa trên đặc tính nước thải đầu vào và yêu cầu của từng ứng dụng.",
      },
      {
        question: "ECOKlien có sử dụng phương pháp châm hóa chất truyền thống không?",
        answer:
          "Không. ECOKlien vận hành mà không phụ thuộc vào việc châm hóa chất. Thay vì bổ sung clo hoặc hóa chất keo tụ, hệ thống sử dụng phản ứng điện hóa để tạo chất oxy hóa ngay tại chỗ, giúp khử trùng nước thải một cách an toàn.",
      },
      {
        question: "Nước sau xử lý có thể xả thải hoặc tái sử dụng ngay không?",
        answer:
          "Có. Tùy theo cấu hình và yêu cầu cụ thể của cơ sở, nước thải sau xử lý đáp ứng các quy chuẩn môi trường để xả an toàn vào hệ thống thoát nước đô thị hoặc tái sử dụng tại chỗ cho các mục đích kỹ thuật không phải nước uống.",
      },
    ],
  },
  {
    id: "systems",
    topicName: "Hệ thống & ứng dụng",
    heading: "Tìm giải pháp phù hợp",
    items: [
      {
        question: "Ba cấu hình hệ thống là gì?",
        answer:
          "ECOKlien cung cấp ba cấu hình chính: 1) Hệ thống xử lý chất thải lỏng y tế tại nguồn cho các khoa phòng nhỏ hoặc phân tán; 2) Hệ thống xử lý nước thải bệnh viện phân tán cho lưu lượng lớn, liên tục; và 3) Hệ thống khử trùng chuyên dụng để tiêu diệt mầm bệnh có mục tiêu.",
      },
      {
        question: "Việc xử lý có thể thực hiện ngay trong cơ sở của chúng tôi không?",
        answer:
          "Có. Hệ thống nhỏ gọn và dạng module, cho phép lắp đặt trong phòng kỹ thuật, khu thiết bị dưới tầng hầm hoặc ngay cạnh các điểm xả của khoa phòng mà không cần thi công phức tạp.",
      },
      {
        question: "Hệ thống khử trùng có thể là một phần của quy trình xử lý tổng thể không?",
        answer:
          "Có. ECOKlien có thể đóng vai trò là thiết bị xử lý chuyên dụng chính, hoặc tích hợp trực tiếp làm công đoạn tiền xử lý hay xử lý hoàn thiện trong hạ tầng xử lý nước thải tập trung hiện có.",
      },
    ],
  },
  {
    id: "planning",
    topicName: "Lập kế hoạch & yêu cầu tư vấn",
    heading: "Bắt đầu trao đổi về cơ sở của bạn",
    items: [
      {
        question: "Chúng tôi nên cung cấp những thông tin gì cho đội ngũ kỹ thuật?",
        answer:
          "Những thông tin hữu ích ban đầu gồm lưu lượng chất thải lỏng ước tính mỗi ngày, các khoa phòng phát sinh chính (xét nghiệm, phẫu thuật, lọc máu), phương pháp xử lý hiện tại và diện tích lắp đặt sẵn có.",
      },
      {
        question: "Yêu cầu lắp đặt và tiện ích được xác định như thế nào?",
        answer:
          "Đội ngũ kỹ thuật của chúng tôi đánh giá mặt bằng cơ sở, nguồn điện, hệ thống thoát nước tự chảy và thời gian vận hành để đề xuất phương án lắp đặt là chạy phù hợp với địa điểm của bạn.",
      },
      {
        question: "Chúng tôi có thể yêu cầu brochure hoặc trao đổi về cấu hình ở đâu?",
        answer:
          "Bạn có thể yêu cầu brochure, bảng thông số kỹ thuật hoặc đặt lịch tư vấn kỹ thuật qua nút Liên hệ hoặc bằng cách gửi biểu mẫu yêu cầu trên trang web của chúng tôi.",
      },
    ],
  },
];
