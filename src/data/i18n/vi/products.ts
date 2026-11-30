import type { ProductTranslation } from "../../products";

/**
 * Vietnamese product translations: text fields only, keyed by `slug` (see src/i18n/README.md).
 * Lists (stages, steps, streams, facilities) follow the English order item by item.
 */
export const products: ProductTranslation[] = [
  {
    slug: "biomedical-liquid-waste-treatment-system",
    productname: "Hệ thống xử lý chất thải lỏng y tế",
    eyebrow: "XỬ LÝ CHẤT THẢI LỎNG Y TẾ TIÊN TIẾN",
    hero: {
      eyebrow: "XỬ LÝ CHẤT THẢI LỎNG Y TẾ TIÊN TIẾN",
      title: "Hệ thống xử lý chất thải lỏng y tế",
      subtitle: "Xử lý chất thải lỏng y tế. Ngay tại nguồn.",
      description:
        "Hệ thống xử lý điện hóa được thiết kế để xử lý chất thải lỏng y tế chứa máu, dịch cơ thể, nước tiểu, đờm và các dòng thải có nguy cơ lây nhiễm khác, trong một hệ thống xử lý nhỏ gọn và tự động.",
      ctaText: "Gửi yêu cầu",
      secondaryCtaText: "Xem brochure + bảng thông số",
    },
    sourcesSection: {
      eyebrow: "Vấn đề",
      heading: "Chất thải lỏng y tế không đến từ một nguồn duy nhất.",
      subtitle: "Thiết kế chuyên biệt cho những nơi diễn ra hoạt động chăm sóc y tế và nghiên cứu khoa học.",
      sources: ["Phòng xét nghiệm", "Khu chẩn đoán", "Phòng thủ thuật", "Cơ sở lâm sàng"],
      description: [
        "Bệnh viện và cơ sở y tế phát sinh chất thải lỏng từ phòng xét nghiệm, khu chẩn đoán, phòng mổ, trung tâm lọc máu và các môi trường lâm sàng khác. Những dòng thải này có thể chứa tác nhân sinh học, chất ô nhiễm hữu cơ và các chất khác cần được xử lý phù hợp trước khi xả thải hoặc tái sử dụng.",
        "Thách thức không chỉ nằm ở việc thu gom chất thải.",
        "Mà là xử lý chúng một cách an toàn, hiệu quả và thiết thực.",
      ],
    },
    technologySection: {
      eyebrow: "Công nghệ",
      heading: "Giới thiệu BML của ECOKlien — Một hệ thống. Nhiều giai đoạn xử lý.",
      description:
        "ECOKlien sử dụng công nghệ điện hóa tiên tiến để xử lý và khử trùng chất thải lỏng có nguy cơ lây nhiễm ngay tại chỗ, với hệ thống nhỏ gọn, dạng module được thiết kế để giảm phụ thuộc vào xử lý hóa chất truyền thống và hạ tầng lớn, phức tạp.",
      ctaText: "Xem cấu hình",
      imageBadge: "ECOKlien / HỆ THỐNG LAI TẠI CHỖ",
      stages: [
        {
          title: "Lò phản ứng sơ cấp",
          description:
            "Các chất ô nhiễm bị mất ổn định và kết tụ thành bông cặn lớn hơn, giúp dễ dàng tách khỏi chất lỏng.",
        },
        {
          title: "Khử trùng",
          description:
            "Quá trình khử trùng điện hóa tác động lên vi sinh vật, giảm tải lượng mầm bệnh mà không cần thao tác với hóa chất nguy hại.",
        },
        {
          title: "Lò phản ứng thứ cấp",
          description:
            "Quá trình oxy hóa điện hóa phân hủy các chất ô nhiễm hữu cơ khó xử lý và các hợp chất hóa học có trong dòng thải y tế.",
        },
        {
          title: "Giảm dư lượng",
          description:
            "Quy trình xử lý đa giai đoạn tiên tiến giúp giảm đáng kể dư lượng hóa chất và tác động môi trường trước khi xả thải.",
        },
      ],
    },
    closerSection: {
      eyebrow: "PHƯƠNG PHÁP",
      headingLeft: "Đưa việc xử lý đến gần nơi phát sinh chất thải hơn.",
      headingRight:
        "Xử lý nước thải truyền thống có thể đòi hỏi chất thải lỏng nhiễm bẩn phải được thu gom và dẫn qua một quy trình xử lý tập trung. ECOKlien mang đến một cách tiếp cận khác.",
      steps: [
        {
          tag: "BƯỚC 1",
          title: "Phát sinh",
          subtitle: "Tại nguồn",
          description: "Chất thải lỏng y tế phát sinh khắp cơ sở.",
        },
        {
          tag: "BƯỚC 2",
          title: "Xử lý",
          subtitle: "Tiếp nhận tại chỗ",
          description: "Chất thải được đưa vào hệ thống xử lý ECOKlien.",
        },
        {
          tag: "BƯỚC 3",
          title: "Tách & khử trùng",
          subtitle: "Giai đoạn điện hóa",
          description: "Quá trình xử lý điện hóa loại bỏ chất ô nhiễm và ô nhiễm vi sinh.",
        },
        {
          tag: "BƯỚC 4",
          title: "Tái sử dụng / xả thải / xử lý tiếp",
          subtitle: "Đầu ra Eco Safe",
          description: "Nước sau xử lý được sử dụng tiếp theo ứng dụng và các yêu cầu hiện hành.",
        },
      ],
      footerNote: "Quy trình xử lý nhỏ gọn, được thiết kế phù hợp với thực tế vận hành của cơ sở y tế.",
    },
    fluidsSection: {
      eyebrow: "ECOKLIEN XỬ LÝ NHỮNG GÌ",
      heading: "Từ máu đến dịch cơ thể.",
      footerText:
        "Quá trình xử lý có thể được cấu hình theo đặc tính của nước thải đầu vào và yêu cầu của từng ứng dụng.",
      streams: [
        { title: "Quy trình xét nghiệm" },
        { title: "Chất thải lọc máu" },
        { title: "Đờm" },
        { title: "Nước tiểu" },
        { title: "Dịch cơ thể" },
        { title: "Máu" },
      ],
    },
    applicationsSection: {
      eyebrow: "Ứng dụng",
      heading: "Dành cho những môi trường không thể ngừng hoạt động.",
      subtitle: "Thiết kế cho cơ sở y tế và phòng xét nghiệm phát sinh chất thải lỏng y tế.",
      image1Title: "Cơ sở y tế",
      image2Title: "Phòng xét nghiệm y khoa",
      facilities: [
        { title: "Bệnh viện & phòng khám", subtitle: "Chất thải lỏng y tế từ hoạt động chăm sóc lâm sàng." },
        { title: "Phòng xét nghiệm y khoa", subtitle: "Chất thải lỏng phát sinh từ các quy trình xét nghiệm." },
        { title: "Trung tâm chẩn đoán", subtitle: "Dành cho cơ sở thực hiện xét nghiệm chẩn đoán." },
        { title: "Cơ sở phẫu thuật", subtitle: "Chất thải lỏng từ môi trường chăm sóc phẫu thuật." },
        { title: "Phòng thí nghiệm nghiên cứu", subtitle: "Dành cho hoạt động nghiên cứu y sinh và phòng thí nghiệm." },
        { title: "Phòng khám cấp cứu", subtitle: "Môi trường chăm sóc tại chỗ" },
        { title: "Trung tâm chuyên khoa", subtitle: "Quy trình lâm sàng chuyên biệt" },
        { title: "Trung tâm phẫu thuật trong ngày", subtitle: "Dành cho khu thủ thuật ngoại trú" },
        { title: "Viện dưỡng lão", subtitle: "Dành cho cơ sở hỗ trợ y tế 24/7" },
      ],
    },
    configurationsSection: {
      eyebrow: "CẤU HÌNH HỆ THỐNG",
      heading: "Chọn hệ thống theo ứng dụng của bạn.",
      subtitle:
        "Mỗi cơ sở y tế có lưu lượng, đặc tính nước thải và yêu cầu xử lý khác nhau. ECOKlien có nhiều cấu hình được thiết kế cho các ứng dụng khác nhau.",
      ctaCard: { buttonText: "Tải brochure" },
      footerNote:
        "Yêu cầu brochure và trao đổi với đội ngũ kỹ thuật về lắp đặt, tiện ích, thành phần chất thải và yêu cầu vận hành.",
    },
  },
  {
    slug: "hospital-effluent-treatment-systems",
    productname: "Hệ thống xử lý nước thải bệnh viện",
    eyebrow: "XỬ LÝ PHÂN TÁN TẠI CƠ SỞ",
    hero: {
      eyebrow: "XỬ LÝ PHÂN TÁN TẠI CƠ SỞ",
      title: "Hệ thống xử lý nước thải bệnh viện",
      subtitle: "Xử lý liên tục nước thải bệnh viện lưu lượng lớn",
      description:
        "Dành cho cơ sở y tế phát sinh chất thải lỏng y tế với lưu lượng lớn và liên tục hơn. Hệ thống xử lý nhỏ gọn, được thiết kế để tích hợp vào hạ tầng hiện có của cơ sở, đồng thời đảm bảo xử lý có kiểm soát trước khi xả thải hoặc xử lý tiếp.",
      ctaText: "Khám phá",
    },
    sourcesSection: {
      eyebrow: "Thách thức",
      heading: "Xử lý nước thải liên tục từ nhiều khoa phòng.",
      subtitle: "Thiết kế cho các dòng nước thải bệnh viện phức tạp.",
      sources: ["Khu điều trị nội trú", "ICU & Cấp cứu", "Phòng xét nghiệm trung tâm", "Trung tâm lọc máu"],
      description: [
        "Nước thải bệnh viện chứa hỗn hợp chất hữu cơ, hoạt chất dược phẩm và tác nhân vi sinh.",
        "Các hệ thống xử lý nước thải (STP) sinh học truyền thống gặp khó khăn với chất khử trùng độc hại và kháng sinh.",
        "Hệ thống điện hóa lai của ECOKlien đảm bảo làm mất ổn định và phá hủy nhanh các chất ô nhiễm khó xử lý.",
      ],
    },
    technologySection: {
      eyebrow: "Công nghệ",
      heading: "Xử lý lai liên tục, công suất lớn",
      description:
        "Kết hợp Lò phản ứng sơ cấp và Lò phản ứng thứ cấp để xử lý ổn định nước thải bệnh viện phức tạp từ nhiều khoa phòng.",
      ctaText: "Xem cấu hình",
      imageBadge: "ECOKlien / HỆ THỐNG XỬ LÝ CHO CƠ SỞ",
      stages: [
        {
          title: "Lò phản ứng sơ cấp",
          description:
            "Làm mất ổn định chất rắn lơ lửng, dược phẩm và chất ô nhiễm hữu cơ, tạo thành bông cặn dễ tách.",
        },
        {
          title: "Tiêu diệt mầm bệnh",
          description:
            "Tạo chất oxy hóa tại chỗ để tiêu diệt vi khuẩn bệnh viện đa kháng thuốc mà không cần hóa chất nguy hiểm.",
        },
        {
          title: "Lò phản ứng thứ cấp",
          description: "Phân hủy kháng sinh khó phân hủy, chất gây rối loạn nội tiết và dư lượng hóa chất.",
        },
        {
          title: "Giảm thiểu bùn thải",
          description:
            "Tạo ra ít hơn tới 70% bùn thải so với phương pháp keo tụ bằng hóa chất truyền thống.",
        },
      ],
    },
    closerSection: {
      eyebrow: "HỆ THỐNG TÍCH HỢP",
      headingLeft: "Tích hợp liền mạch vào hạ tầng kỹ thuật của bệnh viện.",
      headingRight: "Thiết kế dạng module cho phép lắp đặt trong tầng hầm hoặc phòng kỹ thuật hiện có.",
      steps: [
        {
          tag: "ĐẦU VÀO",
          title: "Dòng thải bệnh viện",
          subtitle: "Nước thải tổng hợp",
          description: "Nước thải được thu gom từ các khu lâm sàng và phi lâm sàng của bệnh viện.",
        },
        {
          tag: "ĐIỀU HÒA",
          title: "Bể điều hòa",
          subtitle: "Điều tiết lưu lượng",
          description: "Ổn định pH và tải lượng hữu cơ trước khi vào các lò phản ứng điện hóa.",
        },
        {
          tag: "LÕI XỬ LÝ",
          title: "Buồng điện hóa lai",
          subtitle: "Xử lý liên tục",
          description: "Các lò phản ứng dạng module công suất cao xử lý nước thải liên tục.",
        },
        {
          tag: "ĐẦU RA",
          title: "Tái sử dụng hoặc xả thải an toàn",
          subtitle: "Đạt chuẩn quy định",
          description: "Nước sau xử lý phù hợp để xả bồn cầu, tưới cây hoặc xả vào hệ thống thoát nước.",
        },
      ],
      footerNote:
        "Cấu hình tùy chỉnh được thiết kế để đáp ứng tiêu chuẩn của PCB (Pollution Control Board – Cơ quan kiểm soát ô nhiễm).",
    },
    fluidsSection: {
      eyebrow: "PHỔ NƯỚC THẢI",
      heading: "Xử lý toàn diện nước thải bệnh viện.",
      footerText: "Có khả năng trung hòa nhiều tác nhân hóa học, sinh học và dược phẩm khác nhau.",
      streams: [
        { title: "Chất thải lọc máu" },
        { title: "Chất thải hóa chất xét nghiệm" },
        { title: "Nước rửa chứa chất khử trùng" },
        { title: "Nước thải khoa giải phẫu bệnh" },
        { title: "Chất thải lỏng phòng mổ" },
        { title: "Nước thải sinh học chung" },
      ],
    },
    applicationsSection: {
      eyebrow: "Cơ sở mục tiêu",
      heading: "Thiết kế cho quy mô lớn và vận hành liên tục.",
      subtitle: "Lý tưởng cho bệnh viện quy mô vừa đến lớn, mạng lưới y tế và khu phức hợp y khoa.",
      image1Title: "Bệnh viện đa khoa",
      image2Title: "Khu nghiên cứu y khoa",
      facilities: [
        { title: "Bệnh viện đa khoa", subtitle: "Cơ sở từ hơn 100 đến hơn 1000 giường" },
        { title: "Phòng khám đa khoa", subtitle: "Khối phẫu thuật và nội trú" },
        { title: "Trường đại học y", subtitle: "Phòng xét nghiệm bệnh viện và phòng thí nghiệm học thuật" },
        { title: "Trung tâm điều trị ung thư", subtitle: "Nước thải hóa trị & xạ trị" },
        { title: "Trung tâm chấn thương", subtitle: "Chất thải thủ thuật tải lượng cao, liên tục" },
        { title: "Chuỗi trung tâm lọc máu", subtitle: "Dòng dịch muối và axit lưu lượng lớn" },
      ],
    },
    configurationsSection: {
      eyebrow: "CÔNG SUẤT",
      heading: "Công suất linh hoạt theo nhu cầu của cơ sở.",
      subtitle: "Phù hợp với lưu lượng nước thải phát sinh hằng ngày.",
      ctaCard: { buttonText: "Tải brochure" },
      footerNote: "*Cung cấp trọn gói chìa khóa trao tay gồm xây dựng, điện và tự động hóa theo yêu cầu.",
    },
  },
  {
    slug: "biomedical-liquid-waste-disinfection-system",
    productname: "Hệ thống khử trùng chất thải lỏng y tế",
    eyebrow: "HỆ THỐNG TẠI NGUỒN",
    hero: {
      eyebrow: "HỆ THỐNG TẠI NGUỒN",
      title: "Hệ thống khử trùng chất thải lỏng y tế",
      subtitle: "Khử trùng vi sinh nhanh chóng, không dùng hóa chất độc hại",
      description:
        "Hệ thống khử trùng điện hóa xử lý ô nhiễm vi sinh trong chất thải lỏng y tế. Nhỏ gọn và linh hoạt, có thể dùng làm công đoạn xử lý chuyên biệt tích hợp trong một quy trình xử lý nước thải tổng thể khi cần.",
      ctaText: "Khám phá",
    },
    sourcesSection: {
      eyebrow: "Nguy cơ vi sinh",
      heading: "Trung hòa tải lượng mầm bệnh ngay tại nơi phát sinh.",
      subtitle: "Loại bỏ mối nguy an toàn sinh học trước khi xả vào hệ thống thoát nước.",
      sources: ["Phòng xét nghiệm vi sinh", "Khoa bệnh truyền nhiễm", "Ngân hàng máu", "Khu chuẩn bị mẫu"],
      description: [
        "Vi sinh vật gây bệnh tiềm ẩn nguy cơ lây nhiễm nghiêm trọng cho hệ thống đường ống và nhân viên vệ sinh môi trường.",
        "Việc châm clo hoặc hypoclorit thủ công tạo ra hợp chất clo hữu cơ độc hại và khí độc nguy hiểm.",
        "Hệ thống khử trùng ECOKlien sử dụng gốc tự do điện hóa tạo ra tại chỗ để trung hòa mầm bệnh ngay lập tức.",
      ],
    },
    technologySection: {
      eyebrow: "Công nghệ",
      heading: "Khử trùng vi sinh bằng điện hóa",
      description:
        "Ứng dụng bộ tạo chất oxy hóa hỗn hợp để tiêu diệt vi khuẩn, vi rút và nấm với thời gian tiếp xúc ngắn.",
      ctaText: "Xem cấu hình",
      imageBadge: "ECOKlien / THIẾT BỊ KHỬ TRÙNG",
      stages: [
        {
          title: "Tiền làm trong",
          description: "Ổn định tải lượng sinh học lơ lửng để tối ưu khả năng xuyên thấu của tia UV và quá trình điện hóa.",
        },
        {
          title: "Điện phân tạo clo",
          description: "Tạo clo hoạt tính và gốc hydroxyl từ các muối tự nhiên có trong chất lỏng.",
        },
        {
          title: "Phá vỡ màng tế bào",
          description: "Buồng điện hóa phá vỡ thành tế bào vi sinh vật, ngăn ngừa hình thành tính kháng.",
        },
        {
          title: "Không để lại dấu vết hóa chất",
          description: "Không để lại dư lượng hóa chất độc hại tồn lưu trong dòng nước thải sau xử lý.",
        },
      ],
    },
    closerSection: {
      eyebrow: "AN TOÀN SINH HỌC",
      headingLeft: "Khử trùng tại nguồn cho các khu vực nguy cơ cao.",
      headingRight: "Kết nối trực tiếp với bồn rửa phòng xét nghiệm và các điểm xả lâm sàng.",
      steps: [
        {
          tag: "THU NHẬN",
          title: "Giao diện bồn rửa / ống thoát",
          subtitle: "Tiếp nhận tức thì",
          description: "Kết nối đường ống trực tiếp với bồn rửa an toàn sinh học của phòng xét nghiệm.",
        },
        {
          tag: "CẢM BIẾN",
          title: "Cảm biến mức tự động",
          subtitle: "Kích hoạt tức thì",
          description: "Hệ thống tự động kích hoạt khi có chất lỏng chảy vào.",
        },
        {
          tag: "KHỬ TRÙNG",
          title: "Buồng tiếp xúc nhanh",
          subtitle: "Tỷ lệ tiêu diệt 99.99%",
          description: "Gốc tự do tạo ra bằng điện hóa loại bỏ tải lượng vi sinh chỉ trong vài giây.",
        },
        {
          tag: "THOÁT AN TOÀN",
          title: "Đầu ra đã khử khuẩn",
          subtitle: "Nước thải đã trung hòa",
          description: "Chất lỏng không nguy hại chảy an toàn vào hệ thống thoát nước thông thường.",
        },
      ],
      footerNote:
        "Tuân thủ hướng dẫn khử trùng trong quản lý chất thải y tế của WHO và CPCB.",
    },
    fluidsSection: {
      eyebrow: "ĐỐI TƯỢNG VI SINH",
      heading: "Tiêu diệt mầm bệnh phổ rộng.",
      footerText: "Hiệu quả với vi khuẩn, vi sinh vật sinh bào tử, vi rút có vỏ lipid và không có vỏ lipid.",
      streams: [
        { title: "Môi trường nuôi cấy vi khuẩn" },
        { title: "Môi trường vi rút" },
        { title: "Đờm lâm sàng" },
        { title: "Mẫu máu" },
        { title: "Chất thải ly tâm" },
        { title: "Dịch huyết thanh" },
      ],
    },
    applicationsSection: {
      eyebrow: "Ứng dụng chuyên biệt",
      heading: "Thiết kế cho môi trường yêu cầu cao về an toàn sinh học.",
      subtitle: "Nơi việc trung hòa vi sinh tức thì là ưu tiên hàng đầu.",
      image1Title: "Khoa giải phẫu bệnh",
      image2Title: "Phòng xét nghiệm vi sinh",
      facilities: [
        { title: "Phòng xét nghiệm vi sinh", subtitle: "Chuẩn bị môi trường nuôi cấy & bồn rửa thải bỏ" },
        { title: "Khu rửa ngân hàng máu", subtitle: "Tách & rửa chế phẩm máu" },
        { title: "Đơn vị xét nghiệm vi rút", subtitle: "Ngăn chặn sinh học và thải bỏ mẫu" },
        { title: "Bồn rửa khu cách ly", subtitle: "Nước thải chứa mầm bệnh truyền nhiễm" },
      ],
    },
    configurationsSection: {
      eyebrow: "CÔNG SUẤT",
      heading: "Thiết bị khử trùng nhỏ gọn, lắp đặt là chạy.",
      subtitle: "Có các mẫu treo tường và đặt dưới bàn.",
      ctaCard: { buttonText: "Tải brochure" },
      footerNote: "*Có vỏ thép không gỉ đạt chuẩn y tế, chống bắn nước IP65.",
    },
  },
];
