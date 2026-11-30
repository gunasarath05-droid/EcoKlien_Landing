import type { GlossaryTerm } from "../../glossary";

/**
 * Vietnamese glossary translations: text fields only, keyed by `slug` (see src/i18n/README.md).
 * `sections` and `sources` replace the English arrays as a whole, so their ids and hrefs are
 * repeated here unchanged. Professional Vietnamese for healthcare and environmental readers.
 */

const BLW_SYSTEM = "/products/biomedical-liquid-waste-treatment-system";
const CONTACT = "/contact";

export const glossaryTerms: (Partial<GlossaryTerm> & Pick<GlossaryTerm, "slug">)[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "antimicrobial-resistance",
    title: "Kháng kháng sinh (AMR)",
    cardSummary:
      "Khi vi sinh vật không còn đáp ứng với thuốc, khiến các bệnh nhiễm trùng trở nên khó điều trị hơn.",
    intro:
      "Tìm hiểu kháng kháng sinh là gì, nguyên nhân nào thúc đẩy nó và chất thải bệnh viện đóng vai trò ra sao.",
    category: "NGUY CƠ SỨC KHỎE",
    simpleTerms:
      "Kháng kháng sinh (kháng thuốc kháng vi sinh vật) xảy ra khi vi khuẩn, virus, nấm và ký sinh trùng biến đổi theo thời gian và không còn đáp ứng với thuốc, khiến các bệnh nhiễm trùng khó điều trị hơn và làm tăng nguy cơ lây lan bệnh, bệnh nặng và tử vong.",
    sections: [
      {
        id: "what-is",
        title: "Kháng kháng sinh là gì?",
        navTitle: "AMR là gì?",
        blocks: [
          {
            type: "p",
            text: "Đây là một trong những mối đe dọa hàng đầu toàn cầu đối với sức khỏe cộng đồng và sự phát triển. Ước tính AMR do vi khuẩn đã trực tiếp gây ra 1,27 triệu ca tử vong trên toàn cầu vào năm 2019 và góp phần vào 4,95 triệu ca tử vong.",
          },
          {
            type: "definition",
            label: "THEO WHO",
            text: "Kháng kháng sinh xảy ra khi vi khuẩn, virus, nấm và ký sinh trùng biến đổi theo thời gian và không còn đáp ứng với thuốc. Hậu quả là thuốc trở nên mất tác dụng và nhiễm trùng tồn tại dai dẳng trong cơ thể, làm tăng nguy cơ lây lan sang người khác.",
            note: "Định nghĩa phỏng theo Tổ chức Y tế Thế giới (WHO).",
          },
          {
            type: "definition",
            label: "THEO CDC",
            text: "Kháng kháng sinh xảy ra khi các mầm bệnh như vi khuẩn và nấm phát triển khả năng chống lại những loại thuốc được tạo ra để tiêu diệt chúng. Điều đó có nghĩa là mầm bệnh không bị tiêu diệt mà vẫn tiếp tục phát triển. Các bệnh nhiễm trùng kháng thuốc có thể rất khó, thậm chí đôi khi không thể điều trị.",
            note: "Định nghĩa của Trung tâm Kiểm soát và Phòng ngừa Dịch bệnh Hoa Kỳ (CDC).",
          },
        ],
      },
      {
        id: "antimicrobials",
        title: "Thuốc kháng vi sinh vật là gì?",
        navTitle: "Thuốc kháng vi sinh vật",
        blocks: [
          {
            type: "p",
            text: "Thuốc kháng vi sinh vật – bao gồm thuốc kháng sinh, thuốc kháng virus, thuốc kháng nấm và thuốc chống ký sinh trùng – là các loại thuốc dùng để phòng ngừa và điều trị nhiễm trùng ở người, động vật và thực vật. Những vi sinh vật phát triển khả năng kháng thuốc đôi khi được gọi là “siêu vi khuẩn”.",
          },
        ],
      },
      {
        id: "causes",
        title: "Các nguyên nhân chính gây kháng kháng sinh",
        navTitle: "Nguyên nhân chính",
        blocks: [
          {
            type: "numbered",
            items: [
              { title: "Lạm dụng và sử dụng kháng sinh không đúng cách" },
              { title: "Chất thải bệnh viện không được xử lý hoặc xử lý không đúng cách" },
              { title: "Sử dụng kháng sinh trong nông nghiệp" },
              { title: "Du lịch và thương mại toàn cầu" },
            ],
          },
          {
            type: "cta",
            title: "Vai trò của chất thải bệnh viện đối với AMR.",
            text: "Bạn muốn biết chất thải bệnh viện và chất thải lỏng y tế chưa qua xử lý góp phần gây kháng kháng sinh như thế nào?",
            label: "Đọc bài viết",
            href: "/blog",
          },
        ],
      },
    ],
    sources: [
      {
        label: "Tổ chức Y tế Thế giới — Kháng thuốc kháng vi sinh vật",
        href: "https://www.who.int/health-topics/antimicrobial-resistance",
      },
      { label: "CDC — Về kháng kháng sinh", href: "https://www.cdc.gov/drugresistance/about.html" },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "biomedical-liquid-waste",
    title: "Chất thải lỏng y tế",
    cardSummary:
      "Chất thải lỏng từ hoạt động y tế, phòng xét nghiệm và nghiên cứu, cần được xử lý chuyên biệt.",
    intro: "Tìm hiểu chất thải lỏng y tế là gì, phát sinh từ đâu và vì sao cần xử lý ngay tại nguồn.",
    category: "DÒNG CHẤT THẢI",
    simpleTerms:
      "Chất thải lỏng phát sinh trong quá trình chăm sóc y tế, chẩn đoán, nghiên cứu và các hoạt động liên quan. Chất thải này có thể chứa vật liệu lây nhiễm, hóa chất hoặc dư lượng dược phẩm và cần được thu gom, xử lý chuyên biệt.",
    sections: [
      {
        id: "what-is",
        title: "Chất thải lỏng y tế là gì?",
        blocks: [
          {
            type: "p",
            text: "Thuật ngữ chất thải lỏng y tế thường được dùng thay thế cho chất thải lỏng bệnh viện. Tuy nhiên, chất thải này không chỉ đến từ bệnh viện: các trung tâm chẩn đoán, phòng xét nghiệm, cơ sở thú y và môi trường nghiên cứu cũng có thể phát sinh chất thải lỏng y tế.",
          },
          {
            type: "definition",
            label: "TRƯỚC HẾT, CHẤT THẢI Y TẾ LÀ GÌ?",
            text: "Chất thải phát sinh trong quá trình chẩn đoán, điều trị hoặc tiêm chủng cho người hoặc động vật, trong nghiên cứu liên quan, hoặc trong sản xuất hay thử nghiệm các chế phẩm sinh học.",
            note: "Định nghĩa phỏng theo Vikaspedia và các tài liệu đã công bố về chất thải y tế.",
          },
          {
            type: "p",
            text: "Chất thải y tế bao gồm chất thải giải phẫu và chất thải động vật, chất thải vi sinh, vật sắc nhọn, thuốc bị loại bỏ, vật liệu dính bẩn, chất thải lỏng từ khu vực lây nhiễm, tro đốt và chất thải hóa học. Phần chất thải lỏng cần được đặc biệt chú ý vì nếu xử lý không đúng cách, nó có thể xâm nhập vào sông suối và nước ngầm.",
          },
        ],
      },
      {
        id: "types",
        title: "Các loại chất thải lỏng y tế",
        navTitle: "Các loại chất thải lỏng",
        blocks: [
          {
            type: "numbered",
            items: [
              {
                title: "Chất thải lây nhiễm",
                text: "Máu và dịch cơ thể; mẫu nuôi cấy trong phòng xét nghiệm, vắc-xin bị loại bỏ và các chất lỏng có nguy cơ lây nhiễm khác.",
              },
              {
                title: "Chất thải hóa học nguy hại",
                text: "Formaldehyde, thủy ngân, dung môi và đồng vị phóng xạ từ các hoạt động lâm sàng, giải phẫu bệnh và các hoạt động liên quan.",
              },
              {
                title: "Chất thải dược phẩm dạng lỏng",
                text: "Thuốc dạng lỏng bị loại bỏ, không sử dụng hoặc đã hết hạn.",
              },
              {
                title: "Hóa chất xử lý ảnh",
                text: "Dung dịch định hình và dung dịch hiện ảnh từ các quy trình xử lý phim ảnh.",
              },
              {
                title: "Nước vệ sinh và nước rửa",
                text: "Nước bị nhiễm bẩn từ các hoạt động vệ sinh được dẫn vào hệ thống thoát nước.",
              },
            ],
          },
        ],
      },
      {
        id: "why",
        title: "Vì sao cần được xử lý đặc biệt?",
        navTitle: "Vì sao quan trọng",
        blocks: [
          {
            type: "p",
            text: "Chất thải lỏng y tế chưa qua xử lý có thể chứa vi sinh vật gây bệnh, dư lượng dược phẩm và hóa chất nguy hại. Việc thu gom, xử lý không đúng cách có thể khiến nhân viên y tế và cộng đồng bị phơi nhiễm, trong khi việc xả thải ra môi trường có thể làm ô nhiễm nguồn nước.",
          },
          {
            type: "bullets",
            items: [
              "Rò rỉ, bắn tóe và phát sinh khí dung có thể làm tăng nguy cơ phơi nhiễm trong quá trình thu gom và vận chuyển.",
              "Kháng sinh, vi khuẩn kháng thuốc và gen kháng thuốc có thể góp phần làm lây lan [kháng kháng sinh](/glossary/antimicrobial-resistance).",
              "Việc xả thải hoặc tái sử dụng không an toàn có thể đưa chất ô nhiễm vào sông suối, nước ngầm và môi trường xung quanh.",
            ],
          },
        ],
      },
      {
        id: "handling",
        title: "Thu gom và xử lý",
        blocks: [
          {
            type: "p",
            text: "Chất thải y tế cần được phân loại riêng khỏi các dòng chất thải khác và được quản lý theo đúng phân loại của nó. Việc thu gom, vận chuyển, xử lý và xả thải phải tuân thủ các yêu cầu hiện hành về y tế và môi trường.",
          },
          {
            type: "p",
            text: "Một số bệnh viện sử dụng trạm xử lý nước thải sinh hoạt (STP) hoặc trạm xử lý nước thải (ETP) riêng, với các bước xử lý sơ cấp, thứ cấp và bậc ba, sau đó là xử lý bùn. Quy trình phù hợp phụ thuộc vào dòng chất thải và các tiêu chuẩn cần đáp ứng.",
          },
          {
            type: "cta",
            title: "Biến chất thải thành cơ hội phát triển bền vững.",
            text: "Xử lý tại nguồn có thể giảm rủi ro trong quá trình thu gom, vận chuyển và hỗ trợ tiết kiệm nước. Khi được xử lý phù hợp và được cơ quan quản lý chấp thuận, nước thu hồi có thể phục vụ các mục đích không dùng để uống.",
            label: "Khám phá lợi thế của ECOKlien",
            href: BLW_SYSTEM,
          },
        ],
      },
      {
        id: "faq",
        title: "Câu hỏi thường gặp",
        blocks: [
          {
            type: "faq",
            items: [
              {
                question: "Chất thải lỏng y tế khác gì so với nước thải thông thường?",
                answer:
                  "Khác với nước thải sinh hoạt, chất thải lỏng y tế có thể chứa vi sinh vật gây bệnh, máu, dư lượng dược phẩm, hóa chất và các hợp chất kháng vi sinh vật cần được xử lý chuyên biệt.",
              },
              {
                question: "Chất thải lỏng y tế có thể góp phần gây kháng kháng sinh (AMR) không?",
                answer:
                  "Có. Trong chất thải có thể có kháng sinh, dư lượng chất kháng vi sinh vật, vi khuẩn kháng kháng sinh và gen kháng thuốc. Nếu bị thải ra mà không qua xử lý, chúng có thể góp phần làm lây lan tình trạng kháng thuốc trong môi trường.",
              },
              {
                question: "Chất thải lỏng y tế sau xử lý có thể tái sử dụng không?",
                answer:
                  "Khi được xử lý đạt các tiêu chuẩn yêu cầu, nước thu hồi có thể phù hợp cho các mục đích không dùng để uống như tưới cảnh quan, xả bồn cầu và hệ thống làm mát, tùy theo quy định của địa phương.",
              },
              {
                question: "Những quy định nào điều chỉnh việc quản lý chất thải lỏng y tế?",
                answer:
                  "Tại Ấn Độ, các cơ sở phải tuân thủ Quy định Quản lý Chất thải Y tế năm 2016 (Bio-Medical Waste Management Rules, 2016) cùng hướng dẫn của Ủy ban Kiểm soát Ô nhiễm Trung ương (Central Pollution Control Board) và Ủy ban Kiểm soát Ô nhiễm của từng bang (State Pollution Control Boards).",
              },
              {
                question: "Vì sao xử lý tại nguồn lại quan trọng?",
                answer:
                  "Xử lý chất thải ngay tại nguồn giúp giảm thiểu rủi ro trong quá trình thu gom, vận chuyển, giảm nhu cầu vận chuyển, cải thiện việc tuân thủ quy định và góp phần ngăn ngừa ô nhiễm môi trường.",
              },
              {
                question: "Chất thải lỏng y tế có thể trở thành tài nguyên không?",
                answer:
                  "Có. Xử lý đúng cách cho phép thu hồi nước để tái sử dụng phù hợp, giúp giảm tiêu thụ nước ngọt và hỗ trợ các sáng kiến kinh tế tuần hoàn trong cơ sở y tế.",
              },
              {
                question: "Vì sao đôi khi nó được gọi là “vàng lỏng”?",
                answer:
                  "Chất thải này chứa một lượng nước đáng kể có khả năng thu hồi sau khi xử lý. Việc coi nó là một nguồn tài nguyên giúp thúc đẩy các mục tiêu tiết kiệm nước và phát triển bền vững.",
              },
            ],
          },
        ],
      },
    ],
    sources: [
      {
        label: "Vikaspedia — Biomedical waste and its segregation",
        href: "https://vikaspedia.in/energy/environment/waste-management/bio-medical-waste-management/bio-medical-waste-and-its-segregation",
      },
      {
        label: "Medical Journal of Dr. D.Y. Patil Vidyapeeth — Liquid biomedical waste management",
        href: "https://journals.lww.com/mjmr/fulltext/2013/04020/liquid_biomedical_waste_management__an_emerging.11.aspx",
      },
      {
        label: "Toxics Link — Biomedical waste: Concerns and management",
        href: "https://toxicslink.org/wp-content/uploads/2022/08/Factsheet_28_BMW%20Concerns%20and%20management%28English%29.pdf",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "biomedical-waste",
    title: "Chất thải y tế",
    cardSummary: "Chất thải phát sinh trong quá trình chẩn đoán, điều trị, tiêm chủng hoặc nghiên cứu y sinh.",
    intro:
      "Tìm hiểu chất thải y tế là gì, gồm những dạng nào và vì sao cần quản lý đúng cách.",
    category: "DÒNG CHẤT THẢI",
    simpleTerms:
      "Bất kỳ chất thải nào phát sinh trong quá trình chẩn đoán, điều trị hoặc tiêm chủng cho người hoặc động vật, trong nghiên cứu liên quan, hoặc trong sản xuất hay thử nghiệm các chế phẩm sinh học. Chất thải này đòi hỏi việc thu gom, phân loại, xử lý và tiêu hủy chuyên biệt.",
    sections: [
      {
        id: "what-is",
        title: "Chất thải y tế là gì?",
        blocks: [
          {
            type: "definition",
            label: "ĐỊNH NGHĨA CỦA CPCB",
            text: "“Chất thải y tế” là bất kỳ chất thải nào phát sinh trong quá trình chẩn đoán, điều trị hoặc tiêm chủng cho người hoặc động vật, hoặc trong các hoạt động nghiên cứu liên quan, hoặc trong sản xuất hay thử nghiệm chế phẩm sinh học, hoặc tại các đợt khám chữa bệnh lưu động.",
            note: "Định nghĩa theo hướng dẫn của Ủy ban Kiểm soát Ô nhiễm Trung ương Ấn Độ (Central Pollution Control Board).",
          },
          {
            type: "p",
            text: "Chất thải y tế phát sinh ở bất cứ nơi nào cung cấp dịch vụ y tế, bao gồm bệnh viện, phòng khám, phòng xét nghiệm chẩn đoán, ngân hàng máu, cơ sở thú y, viện nghiên cứu và các đợt khám chữa bệnh lưu động. Do có khả năng lây nhiễm, nguy hại hoặc độc hại, chất thải này đòi hỏi các quy trình thu gom, phân loại, xử lý và tiêu hủy chuyên biệt để bảo vệ sức khỏe cộng đồng và môi trường.",
          },
          {
            type: "p",
            text: "Khi các hệ thống y tế tiếp tục mở rộng trên toàn cầu, quản lý hiệu quả chất thải y tế đã trở thành một thành phần then chốt của công tác kiểm soát nhiễm khuẩn, bảo vệ môi trường và tuân thủ quy định.",
          },
        ],
      },
      {
        id: "types",
        title: "Các loại chất thải y tế",
        navTitle: "Các loại chất thải",
        blocks: [
          {
            type: "p",
            text: "Chất thải y tế bao gồm nhiều dòng chất thải khác nhau, mỗi dòng đòi hỏi phương pháp xử lý và tiêu hủy riêng.",
          },
          {
            type: "numbered",
            items: [
              {
                title: "Chất thải lây nhiễm",
                text: "Máu, chế phẩm máu, mẫu nuôi cấy, chủng vi sinh và các dịch cơ thể khác có thể bị nhiễm tác nhân gây bệnh.",
              },
              {
                title: "Vật sắc nhọn",
                text: "Kim tiêm, bơm tiêm, dao mổ và các vật sắc nhọn khác. Tổn thương do kim đâm vẫn là một trong những nguy cơ nghề nghiệp phổ biến nhất mà nhân viên y tế phải đối mặt.",
              },
              {
                title: "Chất thải giải phẫu bệnh",
                text: "Chất thải giải phẫu của người, xác động vật và các bộ phận cơ thể, cần được xử lý chuyên biệt vì các lý do đạo đức, pháp lý và kiểm soát nhiễm khuẩn.",
              },
              {
                title: "Chất thải hóa học",
                text: "Dung môi, thuốc thử, chất khử trùng và các hóa chất bị loại bỏ khác từ phòng xét nghiệm và cơ sở y tế.",
              },
            ],
          },
        ],
      },
      {
        id: "why",
        title: "Vì sao quản lý đúng cách lại quan trọng",
        navTitle: "Vì sao quan trọng",
        blocks: [
          {
            type: "p",
            text: "Quản lý hiệu quả chất thải y tế không chỉ dừng lại ở việc tuân thủ quy định. Nó đóng vai trò trực tiếp trong việc bảo vệ nhân viên y tế, người bệnh, cộng đồng và hệ sinh thái tự nhiên. Chất thải được phân loại, lưu giữ, vận chuyển hoặc xử lý không đúng cách có thể trở thành nguồn lây truyền bệnh và gây ô nhiễm môi trường.",
          },
          {
            type: "bullets",
            intro: "Quản lý chất thải đúng cách giúp các cơ sở y tế:",
            items: [
              "Giảm nguy cơ lây nhiễm",
              "Bảo vệ nhân viên và người bệnh",
              "Ngăn ngừa ô nhiễm môi trường",
              "Hỗ trợ tuân thủ quy định",
              "Nâng cao hiệu quả vận hành",
              "Củng cố các sáng kiến phát triển bền vững",
            ],
          },
        ],
      },
      {
        id: "impact",
        title: "Tác động đến sức khỏe và môi trường",
        navTitle: "Sức khỏe và môi trường",
        blocks: [
          { type: "h3", text: "Tác động đến sức khỏe con người" },
          {
            type: "p",
            text: "Chất thải y tế chưa qua xử lý có thể chứa tác nhân gây bệnh dẫn đến các bệnh nhiễm trùng nghiêm trọng như HIV, viêm gan B và viêm gan C. Phơi nhiễm có thể xảy ra qua tiếp xúc trực tiếp, bề mặt bị nhiễm bẩn, tai nạn thương tích hoặc qua môi trường. Nhân viên y tế, người thu gom chất thải, nhân viên vệ sinh và cộng đồng lân cận đặc biệt dễ bị tổn thương.",
          },
          {
            type: "bullets",
            intro: "Việc xử lý vật sắc nhọn và vật liệu lây nhiễm không đúng cách làm tăng nguy cơ:",
            items: [
              "Tổn thương do kim đâm",
              "Vết cắt và vết thương đâm thủng",
              "Phơi nhiễm với [tác nhân gây bệnh lây truyền qua đường máu](/glossary/bloodborne-pathogens)",
              "Nhiễm trùng tại nơi làm việc",
            ],
          },
          { type: "h3", text: "Tác động đến môi trường" },
          {
            type: "p",
            text: "Chất thải y tế chưa qua xử lý có thể đưa tác nhân gây bệnh, dư lượng dược phẩm, hóa chất và các chất nguy hại vào đất và nước. Khi đi vào hệ thống thoát nước, bãi chôn lấp hoặc nguồn nước mặt, các chất ô nhiễm cuối cùng có thể ngấm vào nguồn nước ngầm, đe dọa chất lượng nước uống.",
          },
          {
            type: "p",
            text: "Một trong những mối lo ngại mới nổi đáng kể nhất là [kháng kháng sinh](/glossary/antimicrobial-resistance). Chất thải y tế có thể chứa dư lượng kháng sinh và vi sinh vật kháng thuốc; nếu bị thải ra mà không qua xử lý, chúng có thể góp phần làm lây lan tình trạng này.",
          },
        ],
      },
      {
        id: "treatment",
        title: "Chất thải y tế được xử lý như thế nào",
        navTitle: "Phương pháp xử lý",
        blocks: [
          {
            type: "p",
            text: "Việc xử lý gồm nhiều quy trình nhằm trung hòa các mối nguy và giảm thiểu tác động đến môi trường. Phương pháp phù hợp phụ thuộc vào loại chất thải phát sinh và các yêu cầu pháp lý hiện hành.",
          },
          {
            type: "numbered",
            items: [
              {
                title: "Phân loại",
                text: "Tách riêng chất thải lây nhiễm, vật sắc nhọn, chất thải hóa học và chất thải lỏng ngay tại nguồn để mỗi dòng chất thải được xử lý phù hợp.",
              },
              {
                title: "Hấp tiệt trùng",
                text: "Hơi nước áp suất cao tiêu diệt vi sinh vật có trong chất thải lây nhiễm.",
              },
              {
                title: "Khử trùng bằng hóa chất",
                text: "Chất khử trùng tiêu diệt các tác nhân gây bệnh có hại trong một số dòng chất thải trước khi tiêu hủy.",
              },
              {
                title: "Thiêu đốt",
                text: "Áp dụng cho một số loại chất thải y tế nguy hại cụ thể cần được tiêu hủy hoàn toàn.",
              },
              {
                title: "Cắt nhỏ và giảm thể tích",
                text: "Giảm thể tích sau xử lý và ngăn chặn việc tái sử dụng trái phép.",
              },
              {
                title: "Xử lý chất thải lỏng",
                text: "Chất thải lỏng từ phòng xét nghiệm, thủ thuật chẩn đoán, phòng mổ và hoạt động nghiên cứu thường cần được xử lý chuyên biệt trước khi xả thải.",
              },
            ],
          },
          {
            type: "cta",
            title: "Bạn đang tìm cách xử lý chất thải lỏng y tế đơn giản hơn?",
            text: "Xử lý tại nguồn có thể giúp đơn giản hóa việc tuân thủ quy định, giảm rủi ro trong quá trình thu gom, vận chuyển và hỗ trợ các phương thức quản lý nước thải bền vững.",
            label: "Tìm hiểu cách thức",
            href: BLW_SYSTEM,
          },
        ],
      },
      {
        id: "liquid-waste",
        title: "Thách thức ngày càng lớn của chất thải lỏng",
        navTitle: "Chất thải lỏng",
        blocks: [
          {
            type: "p",
            text: "Trong khi chất thải y tế rắn thường nhận được nhiều sự quan tâm, [chất thải lỏng y tế](/glossary/biomedical-liquid-waste) vẫn là một trong những thách thức phức tạp nhất mà các cơ sở y tế phải đối mặt hiện nay.",
          },
          {
            type: "bullets",
            intro: "Chất thải lỏng y tế có thể phát sinh từ:",
            items: [
              "Phòng xét nghiệm lâm sàng và khoa giải phẫu bệnh",
              "Trung tâm chẩn đoán và ngân hàng máu",
              "Phòng mổ",
              "Cơ sở nghiên cứu và cơ sở y tế",
            ],
          },
          {
            type: "p",
            text: "Các giải pháp như ECOKlien giúp cơ sở y tế giải quyết những thách thức này bằng cách cho phép xử lý ngay tại nguồn, giảm phụ thuộc vào các quy trình sử dụng nhiều hóa chất và đơn giản hóa công tác vận hành xử lý.",
          },
        ],
      },
      {
        id: "benefits",
        title: "Lợi ích chính của việc xử lý hiệu quả",
        navTitle: "Lợi ích chính",
        blocks: [
          {
            type: "numbered",
            items: [
              {
                title: "Kiểm soát nhiễm khuẩn tốt hơn",
                text: "Giảm phơi nhiễm với tác nhân lây nhiễm cho nhân viên, người bệnh, người thu gom chất thải và cộng đồng.",
              },
              {
                title: "Bảo vệ môi trường",
                text: "Góp phần ngăn ngừa ô nhiễm nguồn nước mặt, trữ lượng nước ngầm và hệ sinh thái.",
              },
              {
                title: "Tuân thủ quy định",
                text: "Giúp các tổ chức đáp ứng một cách nhất quán các quy định ngày càng thay đổi về môi trường và chất thải y tế.",
              },
              {
                title: "Hiệu quả vận hành",
                text: "Giảm can thiệp thủ công và nâng cao độ tin cậy của quy trình.",
              },
              {
                title: "Hỗ trợ các mục tiêu phát triển bền vững",
                text: "Giảm tác động đến môi trường và thúc đẩy quản lý tài nguyên có trách nhiệm.",
              },
            ],
          },
          {
            type: "p",
            text: "Quản lý chất thải y tế không chỉ là một nghĩa vụ pháp lý – đó là một trách nhiệm then chốt, tác động trực tiếp đến sức khỏe cộng đồng, kiểm soát nhiễm khuẩn, bảo vệ môi trường và an toàn cộng đồng.",
          },
        ],
      },
    ],
    sources: [
      {
        label: "CPCB — Guidelines for management of healthcare waste",
        href: "https://cpcb.nic.in/uploads/projects/bio-medical-waste/guidelines_healthcare_june_2018.pdf",
      },
      {
        label: "Tổ chức Y tế Thế giới — Chất thải y tế",
        href: "https://www.who.int/news-room/fact-sheets/detail/health-care-waste",
      },
      { label: "CDC NIOSH — Bloodborne infectious diseases", href: "https://www.cdc.gov/niosh/topics/bbp/" },
      { label: "UNEP — Healthcare waste management", href: "https://www.unep.org/resources/report/healthcare-waste-management" },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bloodborne-pathogens",
    title: "Tác nhân gây bệnh lây truyền qua đường máu",
    cardSummary: "Vi sinh vật gây bệnh có trong máu, có thể gây bệnh cho con người.",
    intro:
      "Tìm hiểu tác nhân gây bệnh lây truyền qua đường máu là gì, lây lan như thế nào và liên quan ra sao đến chất thải lỏng y tế.",
    category: "NGUY CƠ SỨC KHỎE",
    simpleTerms:
      "Các vi sinh vật như virus hoặc vi khuẩn tồn tại trong máu và có thể gây bệnh cho con người – tiêu biểu nhất là viêm gan B, viêm gan C và HIV.",
    sections: [
      {
        id: "what-is",
        title: "Tác nhân gây bệnh lây truyền qua đường máu là gì?",
        blocks: [
          {
            type: "definition",
            label: "ĐỊNH NGHĨA",
            text: "Tác nhân gây bệnh là thứ gây ra bệnh tật. Những mầm bệnh có thể tồn tại lâu dài trong máu người và gây bệnh cho con người được gọi là tác nhân gây bệnh lây truyền qua đường máu.",
            note: "Định nghĩa phỏng theo BCCDC và MedlinePlus.",
          },
          {
            type: "p",
            text: "Có nhiều tác nhân gây bệnh lây truyền qua đường máu khác nhau, bao gồm tác nhân gây sốt rét, giang mai và bệnh brucella, và tiêu biểu nhất là virus viêm gan B (HBV), virus viêm gan C (HCV) và virus gây suy giảm miễn dịch ở người (HIV).",
          },
          {
            type: "p",
            text: "Các tác nhân gây bệnh lây truyền qua đường máu như HBV và HIV có thể lây truyền khi tiếp xúc với máu người bị nhiễm và các dịch cơ thể khác có nguy cơ lây nhiễm.",
          },
        ],
      },
      {
        id: "liquid-waste",
        title: "Mối liên hệ với chất thải lỏng y tế",
        navTitle: "Liên hệ với chất thải lỏng",
        blocks: [
          {
            type: "p",
            text: "[Chất thải lỏng y tế](/glossary/biomedical-liquid-waste), bao gồm máu, dịch cơ thể và các vật liệu có nguy cơ lây nhiễm khác, có thể chứa tác nhân gây bệnh lây truyền qua đường máu. Việc thu gom và tiêu hủy không đúng cách có thể làm lây lan các tác nhân này, gây ra rủi ro đáng kể cho nhân viên y tế, người bệnh và môi trường.",
          },
          {
            type: "p",
            text: "Để giảm thiểu những rủi ro này, việc thu gom và tiêu hủy đúng cách là điều thiết yếu. Xử lý hiệu quả chất thải lỏng y tế trước khi tiêu hủy đóng vai trò then chốt trong việc bất hoạt tác nhân gây bệnh và giảm tác động đến môi trường.",
          },
          {
            type: "cta",
            title: "Đổi mới cách quản lý chất thải tại cơ sở của bạn.",
            text: "Liên hệ với chúng tôi ngay hôm nay để tìm hiểu cách ECOKlien có thể cách mạng hóa phương thức quản lý chất thải tại cơ sở của bạn.",
            label: "Liên hệ",
            href: CONTACT,
          },
        ],
      },
      {
        id: "faq",
        title: "Câu hỏi thường gặp",
        blocks: [
          {
            type: "faq",
            items: [
              {
                question: "Tác nhân gây bệnh lây truyền qua đường máu lây lan như thế nào?",
                answer:
                  "Qua tổn thương do kim đâm, vết cắt hoặc vết đâm từ vật sắc nhọn bị nhiễm bẩn, tiếp xúc với máu nhiễm bệnh qua vết thương hở hoặc niêm mạc (mắt, mũi, miệng) và dùng chung kim tiêm. Những tiếp xúc thông thường như chạm, ôm hay ăn chung không làm lây lan các tác nhân này.",
              },
              {
                question: "Ai có nguy cơ bị phơi nhiễm?",
                answer:
                  "Nhân viên y tế, kỹ thuật viên xét nghiệm, nhân viên vệ sinh và quản lý chất thải, cùng lực lượng ứng cứu khẩn cấp.",
              },
              {
                question: "“Phòng ngừa chuẩn” là gì?",
                answer:
                  "Là việc coi tất cả máu và một số dịch cơ thể nhất định đều có khả năng lây nhiễm, bất kể nguồn gốc. Điều này bao gồm đeo găng tay và trang bị bảo hộ, tiêu hủy vật sắc nhọn đúng cách, đồng thời làm sạch và khử trùng ngay các bề mặt bị nhiễm bẩn.",
              },
              {
                question: "Tác nhân gây bệnh lây truyền qua đường máu có thể tồn tại bên ngoài cơ thể không?",
                answer:
                  "Một số có thể. Ví dụ, virus viêm gan B có thể tồn tại trên bề mặt đến 7 ngày trong một số điều kiện nhất định. Vì vậy, việc khử trùng bề mặt là điều thiết yếu, chứ không chỉ làm sạch những vết bẩn nhìn thấy được.",
              },
              {
                question: "Có thể khử trùng bề mặt bằng cách nào?",
                answer:
                  "Bằng cách sử dụng chất khử trùng hóa học phù hợp (ví dụ dung dịch thuốc tẩy), đảm bảo đủ thời gian tiếp xúc và phủ kín toàn bộ khu vực bị nhiễm bẩn. Khi có lo ngại về nước thải hoặc dòng chảy bị nhiễm bẩn, các hệ thống xử lý bài bản như hệ thống do ECOKlien thiết kế có thể giúp kiểm soát các chất ô nhiễm sinh học trước khi xả thải.",
              },
            ],
          },
        ],
      },
    ],
    sources: [
      { label: "BCCDC — Bloodborne diseases", href: "http://www.bccdc.ca/health-info/disease-types/bloodborne-diseases" },
      { label: "MedlinePlus — Bloodborne pathogens", href: "https://medlineplus.gov/ency/patientinstructions/000453.htm" },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bod-biochemical-oxygen-demand",
    title: "BOD (Nhu cầu oxy sinh hóa)",
    cardSummary: "Lượng oxy mà vi sinh vật cần để phân hủy chất hữu cơ trong nước.",
    intro: "Tìm hiểu BOD đo lường điều gì và vì sao chỉ số này quan trọng trong xử lý nước thải.",
    category: "CHẤT LƯỢNG NƯỚC",
    simpleTerms:
      "Lượng oxy mà vi khuẩn và các vi sinh vật khác tiêu thụ trong quá trình phân hủy chất hữu cơ ở điều kiện hiếu khí. BOD càng cao, nước càng bị ô nhiễm chất thải hữu cơ nhiều.",
    sections: [
      {
        id: "what-is",
        title: "Nhu cầu oxy sinh hóa là gì?",
        navTitle: "BOD là gì?",
        blocks: [
          {
            type: "p",
            text: "Khi nói về chất lượng nước, một thuật ngữ thường xuyên được nhắc đến là nhu cầu oxy sinh học, thường được viết tắt là BOD.",
          },
          {
            type: "definition",
            label: "ĐỊNH NGHĨA",
            text: "Nhu cầu oxy sinh hóa là lượng oxy mà vi khuẩn và các vi sinh vật khác tiêu thụ trong quá trình phân hủy chất hữu cơ ở điều kiện hiếu khí.",
            note: "Thường được biểu thị bằng mg/L (miligam oxy trên mỗi lít nước).",
          },
        ],
      },
      {
        id: "simple-terms",
        title: "Hiểu BOD một cách đơn giản",
        navTitle: "Nói đơn giản",
        blocks: [
          {
            type: "p",
            text: "Một hồ nước hay dòng suối thông thường chứa một lượng nhỏ oxy dưới dạng oxy hòa tan – khoảng tối đa mười phân tử oxy trên một triệu phân tử nước. Đây là thành phần thiết yếu của các nguồn nước tự nhiên, có vai trò quan trọng trong việc duy trì sự sống thủy sinh và vẻ đẹp cảnh quan của sông suối, ao hồ.",
          },
          {
            type: "p",
            text: "Các tác động từ môi trường (nhiệt độ mùa hè cao) và các yếu tố do con người gây ra (dư thừa phân bón) có thể làm giảm lượng oxy hòa tan, gây áp lực lên sinh vật thủy sinh tại chỗ. BOD giúp chúng ta hiểu vi sinh vật tiêu thụ bao nhiêu oxy khi phân hủy chất hữu cơ.",
          },
        ],
      },
      {
        id: "treatment",
        title: "BOD trong xử lý nước thải",
        navTitle: "BOD trong xử lý",
        blocks: [
          {
            type: "p",
            text: "BOD là một chỉ số thiết yếu để đánh giá hiệu quả của một quy trình xử lý. Mức BOD cao cho thấy việc xử lý chưa đạt; mức thấp cho thấy các chất ô nhiễm hữu cơ đã được loại bỏ, giúp bảo vệ chất lượng nước và sức khỏe cộng đồng.",
          },
          {
            type: "numbered",
            items: [
              { title: "Sông sạch, không ô nhiễm", text: "Chỉ số BOD phải dưới 1 PPM." },
              { title: "Nước thải sinh hoạt", text: "Thường lớn hơn 200 PPM, nhiều khi lên tới 600 PPM." },
            ],
          },
          {
            type: "p",
            text: "Các ngành công nghiệp xả nước thải vào hệ thống cống đô thị hoặc sông suối phải tuân thủ quy định nghiêm ngặt về mức BOD. Chất rắn phải được giảm bớt thông qua xử lý trước khi xả thải, nếu không BOD sẽ tăng lên.",
          },
        ],
      },
      {
        id: "ecoklien",
        title: "Cách ECOKlien cân bằng BOD",
        navTitle: "Cách tiếp cận của ECOKlien",
        blocks: [
          {
            type: "p",
            text: "ECOKlien cung cấp cho các cơ sở y tế và doanh nghiệp những hệ thống xử lý lai (Hybrid) tiên tiến, được tinh chỉnh để tuân thủ mọi quy định. Hệ thống được trang bị cảm biến nhằm đảm bảo xử lý nước thải y tế liên tục mà không cần bất kỳ sự can thiệp nào của con người – đáp ứng tiêu chuẩn BOD đồng thời đảm bảo xử lý an toàn các chất độc hại.",
          },
          {
            type: "cta",
            title: "Tìm hiểu thêm về các hệ thống của chúng tôi.",
            text: "Xem cách ECOKlien giải quyết những thách thức trong xử lý chất thải lỏng y tế.",
            label: "Tìm hiểu thêm",
            href: "/products",
          },
        ],
      },
    ],
    sources: [
      { label: "BioprocessH2O — Biological oxygen demand", href: "https://www.bioprocessh2o.com/blog/biological-oxygen-demand" },
      {
        label: "USGS — Dissolved oxygen and water",
        href: "https://www.usgs.gov/special-topic/water-science-school/science/dissolved-oxygen-and-water",
      },
      {
        label: "Atlas Scientific — What is BOD in wastewater?",
        href: "https://atlas-scientific.com/blog/what-is-bod-in-wastewater/",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "communicable-diseases",
    title: "Bệnh truyền nhiễm",
    cardSummary: "Các bệnh có thể lây lan giữa người với người, từ động vật hoặc qua môi trường.",
    intro:
      "Tìm hiểu bệnh truyền nhiễm lây lan như thế nào và liên quan ra sao đến chất thải lỏng y tế.",
    category: "NGUY CƠ SỨC KHỎE",
    simpleTerms:
      "Các bệnh lây từ người này sang người khác, từ động vật sang người, hoặc từ một bề mặt hay thực phẩm.",
    sections: [
      {
        id: "transmission",
        title: "Bệnh truyền nhiễm lây truyền như thế nào?",
        navTitle: "Đường lây truyền",
        blocks: [
          {
            type: "numbered",
            items: [
              { title: "Tiếp xúc trực tiếp với người bệnh" },
              { title: "Lây lan qua giọt bắn đường hô hấp khi người bệnh hắt hơi hoặc ho" },
              { title: "Tiếp xúc với máu hoặc các dịch cơ thể khác" },
              { title: "Hít phải virus hoặc vi khuẩn trong không khí" },
              { title: "Tiếp xúc với bề mặt hoặc đồ vật bị nhiễm bẩn" },
              { title: "Bị côn trùng hoặc động vật có khả năng truyền bệnh cắn, đốt" },
              { title: "Ăn uống thực phẩm hoặc nước bị nhiễm bẩn" },
            ],
          },
        ],
      },
      {
        id: "liquid-waste",
        title: "Bệnh truyền nhiễm và chất thải lỏng",
        navTitle: "Đọc thêm",
        blocks: [
          {
            type: "p",
            text: "Chúng tôi đã trình bày chi tiết hơn về [các bệnh truyền nhiễm lây lan qua chất thải lỏng y tế](/blog/spread-communicable-diseases-biomedical-liquid-waste) và việc [các cộng đồng bị ảnh hưởng](/blog/biomedical-waste-and-communities-living-on-the-edge) bởi vấn đề này.",
          },
        ],
      },
    ],
    sources: [
      {
        label: "CDC NIOSH — Communicable diseases",
        href: "https://www.cdc.gov/niosh/topics/aircrew/communicablediseases.html",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "greywater",
    title: "Nước xám",
    cardSummary:
      "Nước thải từ hoạt động tắm giặt và các hoạt động tương tự, không bao gồm nước thải từ bồn cầu.",
    intro: "Tìm hiểu nước xám là gì và việc tái sử dụng nước xám giúp tiết kiệm nước như thế nào.",
    category: "TÁI SỬ DỤNG NƯỚC",
    simpleTerms:
      "Nước thải tương đối sạch phát sinh từ các hoạt động như tắm, rửa tay và giặt giũ. Khác với nước đen từ bồn cầu, nước xám có thể được tái chế cho các mục đích không dùng để uống.",
    sections: [
      {
        id: "what-is",
        title: "Nước xám là gì?",
        blocks: [
          {
            type: "p",
            text: "Nước xám (tiếng Anh: greywater hoặc graywater) là nước thải tương đối sạch phát sinh từ các hoạt động sinh hoạt như tắm, rửa tay và giặt giũ. Khác với nước đen – loại nước thải từ bồn cầu chứa nhiều chất ô nhiễm – nước xám có thể được tái chế và tái sử dụng, dù vẫn có thể chứa xà phòng, bụi bẩn, vụn thức ăn và các chất hữu cơ khác.",
          },
          {
            type: "bullets",
            intro:
              "Vì không bị nhiễm phân, nước xám có thể được tái chế an toàn cho các mục đích không dùng để uống như:",
            items: ["Tưới tiêu", "Xả bồn cầu", "Vệ sinh"],
          },
        ],
      },
      {
        id: "why-reuse",
        title: "Vì sao nên tái sử dụng nước xám?",
        navTitle: "Vì sao nên tái sử dụng",
        blocks: [
          {
            type: "definition",
            label: "CON SỐ ĐÁNG CHÚ Ý",
            text: "Gần 80% lượng nước sử dụng trong hộ gia đình đến từ các hoạt động tạo ra nước xám.",
            note: "Theo Cơ quan Bảo vệ Môi trường Hoa Kỳ (EPA).",
          },
          {
            type: "p",
            text: "Bằng cách tái sử dụng nước xám, các hộ gia đình có thể giảm đáng kể sự phụ thuộc vào nước ngọt – một nguồn tài nguyên quý giá và có hạn. Chỉ cần tái chế một phần nhỏ lượng nước này cũng có thể tiết kiệm đáng kể – một công cụ thiết yếu để tiết kiệm nước, đặc biệt ở những khu vực thường xuyên hạn hán.",
          },
        ],
      },
    ],
    sources: [
      {
        label: "Water Wise Group — What is greywater?",
        href: "https://waterwisegroup.com/blogs/greywater-education/what-is-greywater",
      },
      {
        label: "Ion Exchange — What is grey water and how is it recycled?",
        href: "https://us.ionexchangeglobal.com/what-is-grey-water-and-how-it-recycled/",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "hospital-wastewater",
    title: "Nước thải bệnh viện",
    cardSummary: "Nước thải phát sinh từ các hoạt động lâm sàng và sinh hoạt hằng ngày của bệnh viện.",
    intro: "Tìm hiểu nước thải bệnh viện chứa những gì và vì sao cần được xử lý.",
    category: "DÒNG CHẤT THẢI",
    simpleTerms:
      "Nước thải xả ra từ mọi hoạt động của bệnh viện, cả y tế lẫn phi y tế – từ phòng mổ, phòng xét nghiệm và khoa chẩn đoán hình ảnh đến nhà bếp và khu giặt là.",
    sections: [
      {
        id: "what-is",
        title: "Nước thải bệnh viện là gì?",
        blocks: [
          {
            type: "definition",
            label: "ĐỊNH NGHĨA",
            text: "Nước thải bệnh viện (HWW) là nước thải xả ra từ mọi hoạt động của bệnh viện, cả y tế lẫn phi y tế, bao gồm hoạt động tại phòng mổ, phòng khám bệnh, phòng xét nghiệm, phòng sơ sinh, phòng chẩn đoán hình ảnh, nhà bếp và khu giặt là.",
            note: "Định nghĩa trích từ một chương sách về nước thải bệnh viện do Springer xuất bản.",
          },
        ],
      },
      {
        id: "composition",
        title: "Nước thải bệnh viện chứa những gì?",
        navTitle: "Thành phần",
        blocks: [
          {
            type: "p",
            text: "Được gọi là nước thải bệnh viện (HWW – Hospital Wastewater) hoặc dòng thải bệnh viện, loại nước thải này được xem là có chất lượng tương tự nước thải đô thị, nhưng cũng có thể chứa các thành phần tiềm ẩn nguy hại.",
          },
          {
            type: "bullets",
            items: [
              "Các hợp chất hóa học nguy hại",
              "Kim loại nặng",
              "Chất khử trùng và chất tẩy rửa đặc thù từ các hoạt động chẩn đoán, xét nghiệm và nghiên cứu",
              "Nồng độ hợp chất dược phẩm (PhCs) cao hơn so với nước thải đô thị",
            ],
          },
        ],
      },
      {
        id: "why-treat",
        title: "Vì sao cần xử lý nước thải bệnh viện?",
        navTitle: "Vì sao cần xử lý",
        blocks: [
          {
            type: "p",
            text: "Nước thải bệnh viện chứa vô số chất ô nhiễm, gây hại không chỉ cho nguồn nước mà còn cho con người và toàn bộ môi trường. Một nguồn nước bị ô nhiễm là khởi đầu của một phản ứng dây chuyền: nếu lan rộng, các chất ô nhiễm sẽ ảnh hưởng nghiêm trọng đến hệ sinh thái và gây bệnh cho những người sống gần đó.",
          },
          {
            type: "p",
            text: "Đọc thêm về [tác động đến môi trường](/blog/biomedical-liquid-waste-and-hospital-effluent-effects-on-the-environment) và [những cộng đồng sống bên lằn ranh](/blog/biomedical-waste-and-communities-living-on-the-edge).",
          },
        ],
      },
    ],
    sources: [
      { label: "Springer — Hospital wastewater", href: "https://link.springer.com/chapter/10.1007/698_2017_5" },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "pharmaceutical-waste",
    title: "Chất thải dược phẩm",
    cardSummary: "Thuốc bị loại bỏ, không sử dụng hoặc đã hết hạn và các vật liệu dược phẩm khác.",
    intro: "Tìm hiểu chất thải dược phẩm bao gồm những gì và rủi ro của việc tiêu hủy không đúng cách.",
    category: "DÒNG CHẤT THẢI",
    simpleTerms:
      "Sản phẩm phụ của hoạt động sản xuất thuốc, nghiên cứu và chăm sóc y tế, gây ra những rủi ro đáng kể cho môi trường và sức khỏe nếu không được quản lý đúng cách.",
    sections: [
      {
        id: "what-is",
        title: "Chất thải dược phẩm là gì?",
        blocks: [
          {
            type: "definition",
            label: "ĐỊNH NGHĨA",
            text: "Loại chất thải này bao gồm các sản phẩm dược phẩm bị loại bỏ như thuốc kê đơn và thuốc không kê đơn, cũng như bùn hóa chất và nước thải phát sinh trong quá trình sản xuất dược phẩm. Nó cũng bao gồm các vật tư y tế thải bỏ đã tiếp xúc với dược phẩm, như găng tay đã qua sử dụng và vật sắc nhọn.",
            note: "Định nghĩa của VLS Environmental Solutions.",
          },
          {
            type: "p",
            text: "Do những mối nguy cho sức khỏe và rủi ro sinh thái mà loại chất thải này gây ra, nó đòi hỏi các quy trình tiêu hủy chuyên biệt nhằm đảm bảo an toàn.",
          },
        ],
      },
      {
        id: "impact",
        title: "Tác động đến môi trường",
        navTitle: "Tác động môi trường",
        blocks: [
          {
            type: "numbered",
            items: [
              {
                title: "Ô nhiễm nguồn nước",
                text: "Khi dược phẩm đi vào nguồn nước, chúng có thể gây hại cho sinh vật thủy sinh và làm xáo trộn hệ sinh thái.",
              },
              {
                title: "Ô nhiễm đất",
                text: "Bãi chôn lấp có thể giải phóng các hợp chất dược phẩm vào đất, ảnh hưởng đến chất lượng đất và nước ngầm.",
              },
              {
                title: "Kháng kháng sinh",
                text: "Việc lạm dụng và sử dụng kháng sinh không đúng cách có thể góp phần hình thành vi khuẩn kháng kháng sinh. [Đọc thêm về AMR](/glossary/antimicrobial-resistance).",
              },
            ],
          },
        ],
      },
      {
        id: "ecoklien",
        title: "Vai trò của ECOKlien",
        navTitle: "Vai trò của ECOKlien",
        blocks: [
          {
            type: "p",
            text: "Dù ECOKlien được thiết kế chủ yếu để xử lý chất thải lỏng y tế, hệ thống cũng có thể được điều chỉnh để xử lý một số loại chất thải dược phẩm, đặc biệt là chất thải dược phẩm dạng lỏng – góp phần giảm thiểu rủi ro cho môi trường và sức khỏe liên quan đến ô nhiễm dược phẩm.",
          },
          {
            type: "cta",
            title: "Xử lý chất thải lỏng ngay tại nguồn.",
            text: "Khám phá các hệ thống xử lý chất thải lỏng y tế của ECOKlien.",
            label: "Xem các hệ thống xử lý",
            href: BLW_SYSTEM,
          },
        ],
      },
    ],
    sources: [
      {
        label: "VLS — Types of pharmaceutical waste",
        href: "https://www.vlses.com/2022/10/31/types-of-pharmaceutical-waste/",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sludge",
    title: "Bùn thải",
    cardSummary: "Phần chất rắn còn lại được tách ra khỏi nước trong quá trình xử lý nước thải.",
    intro: "Tìm hiểu bùn thải là gì và vì sao việc tiêu hủy bùn thải cần được thực hiện cẩn trọng.",
    category: "SẢN PHẨM PHỤ CỦA QUÁ TRÌNH XỬ LÝ",
    simpleTerms:
      "Một chất bán rắn lắng xuống đáy bể hoặc hồ chứa trong quá trình xử lý nước thải, kể cả tại các cơ sở y tế.",
    sections: [
      {
        id: "what-is",
        title: "Bùn thải là gì?",
        blocks: [
          {
            type: "p",
            text: "Bùn thải là sản phẩm phụ của nhiều quy trình xử lý nước thải công nghiệp và đô thị, kể cả tại các cơ sở y tế, và có thể gây ra rủi ro đáng kể cho môi trường và sức khỏe nếu không được quản lý đúng cách. Đây là một chất bán rắn lắng xuống đáy bể hoặc hồ chứa trong quá trình xử lý nước thải.",
          },
        ],
      },
      {
        id: "impact",
        title: "Tác động của bùn thải đến môi trường",
        navTitle: "Tác động môi trường",
        blocks: [
          { type: "p", text: "Việc tiêu hủy bùn thải không đúng cách có thể dẫn đến nhiều vấn đề môi trường:" },
          {
            type: "numbered",
            items: [
              {
                title: "Ô nhiễm nước",
                text: "Bùn thải chưa qua xử lý có thể chứa kim loại nặng, hợp chất hữu cơ và tác nhân gây bệnh, làm suy giảm chất lượng nước và gây hại cho sinh vật thủy sinh.",
              },
              {
                title: "Ô nhiễm đất",
                text: "Việc rải bùn thải chưa qua xử lý lên đất có thể làm ô nhiễm đất và nước ngầm, gây tổn hại lâu dài cho môi trường.",
              },
              {
                title: "Ô nhiễm không khí",
                text: "Việc đốt bùn thải, nếu không được kiểm soát đúng cách, có thể phát thải các chất ô nhiễm không khí độc hại.",
              },
            ],
          },
        ],
      },
      {
        id: "ecoklien",
        title: "Vai trò của ECOKlien trong quản lý bùn thải",
        navTitle: "Vai trò của ECOKlien",
        blocks: [
          {
            type: "p",
            text: "Dù ECOKlien được thiết kế chủ yếu để xử lý chất thải lỏng, hệ thống gián tiếp góp phần giảm lượng bùn thải nhờ xử lý hiệu quả chất thải lỏng ngay tại nguồn, tại các cơ sở y tế.",
          },
        ],
      },
    ],
    sources: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "wastewater",
    title: "Nước thải",
    // The English pronunciation guide does not apply to the Vietnamese term; clear it explicitly
    // (an omitted field would fall back to the English value).
    pronunciation: undefined,
    cardSummary: "Nước có chất lượng đã bị ảnh hưởng bởi hoạt động của con người và cần được xử lý.",
    intro:
      "Tìm hiểu nước thải là gì, được phân loại như thế nào và vì sao nước thải từ các nguồn ngoài khu dân cư cần được xử lý đặc biệt.",
    category: "CHẤT LƯỢNG NƯỚC",
    simpleTerms:
      "Nước đã qua sử dụng, bị ảnh hưởng bởi các hoạt động sinh hoạt, công nghiệp và thương mại – dạng nước bị ô nhiễm phát sinh từ dòng chảy nước mưa và các hoạt động của con người.",
    sections: [
      {
        id: "definitions",
        title: "Định nghĩa",
        blocks: [
          { type: "definition", label: "MERRIAM-WEBSTER", text: "Nước đã được sử dụng." },
          {
            type: "definition",
            label: "WASTEWATER DIGEST",
            text: "Nước thải là nước đã qua sử dụng, bị ảnh hưởng bởi các hoạt động sinh hoạt, công nghiệp và thương mại.",
          },
          {
            type: "definition",
            label: "TỪ ĐIỂN OXFORD",
            text: "Nước đã được sử dụng trong gia đình, trong hoạt động kinh doanh hoặc như một phần của quy trình công nghiệp.",
          },
        ],
      },
      {
        id: "types",
        title: "Các loại nước thải",
        blocks: [
          {
            type: "p",
            text: "Nước thải thường được phân loại theo cách thức phát sinh – cụ thể là nước thải sinh hoạt, nước thải công nghiệp hoặc nước thải mưa bão (nước mưa chảy tràn).",
          },
          {
            type: "numbered",
            items: [
              {
                title: "Nước thải sinh hoạt",
                text: "Phát sinh từ việc sử dụng nước tại nhà ở, cơ sở kinh doanh và nhà hàng.",
              },
              {
                title: "Nước thải công nghiệp",
                text: "Đến từ nước xả thải của các ngành sản xuất và công nghiệp hóa chất.",
              },
              {
                title: "Nước mưa chảy tràn",
                text: "Nước mưa ở khu vực đô thị và nông nghiệp cuốn theo rác, sạn cát, chất dinh dưỡng và nhiều loại hóa chất, làm ô nhiễm dòng chảy bề mặt.",
              },
            ],
          },
        ],
      },
      {
        id: "non-residential",
        title: "Nước thải ngoài khu dân cư",
        navTitle: "Nguồn ngoài khu dân cư",
        blocks: [
          {
            type: "p",
            text: "Nước thải từ các nguồn ngoài khu dân cư thường cần thêm các bước xử lý bổ sung. Nhiều ngành – nhà máy sữa, cơ sở y tế và nhà máy bia là những ví dụ điển hình – tạo ra nước thải chứa nhiều chất ô nhiễm hóa học và sinh học, vì vậy họ thường tự xử lý hoặc xử lý sơ bộ để bảo vệ hệ thống thoát nước thải chung.",
          },
          {
            type: "p",
            text: "Xét theo khối lượng, nước thải chủ yếu là nước, nhưng các chất khác có thể hiện diện với lượng đủ lớn để gây nguy hại cho sức khỏe cộng đồng và môi trường. Những thành phần đáng lo ngại nhất là những chất có khả năng gây bệnh hoặc gây tác động bất lợi cho môi trường.",
          },
        ],
      },
      {
        id: "ecoklien",
        title: "Vai trò của ECOKlien",
        blocks: [
          {
            type: "p",
            text: "ECOKlien đóng vai trò then chốt trong quản lý nước thải, đặc biệt là xử lý chất thải lỏng y tế. Các hệ thống của ECOKlien, như [BML](/products/biomedical-liquid-waste-treatment-system), được thiết kế để khử trùng và xử lý hiệu quả chất thải lỏng nguy hại phát sinh tại các cơ sở y tế, đáp ứng các tiêu chuẩn pháp lý và góp phần bảo vệ môi trường cũng như sức khỏe cộng đồng.",
          },
        ],
      },
    ],
    sources: [
      { label: "Merriam-Webster — Wastewater", href: "https://www.merriam-webster.com/dictionary/wastewater" },
      {
        label: "Wastewater Digest — What is wastewater?",
        href: "https://www.wwdmag.com/wastewater-treatment/article/10938418/what-is-wastewater",
      },
      { label: "Britannica — Wastewater treatment", href: "https://www.britannica.com/technology/wastewater-treatment" },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "waterborne-diseases",
    title: "Bệnh lây truyền qua nước",
    cardSummary: "Các bệnh do tác nhân gây bệnh lây truyền qua nguồn nước bị ô nhiễm.",
    intro:
      "Tìm hiểu bệnh lây truyền qua nước là gì và việc xử lý an toàn chất thải lỏng giúp phòng ngừa các bệnh này như thế nào.",
    category: "NGUY CƠ SỨC KHỎE",
    simpleTerms:
      "Các bệnh do vi sinh vật gây bệnh – vi khuẩn, virus và ký sinh trùng – lây truyền qua nguồn nước bị ô nhiễm.",
    sections: [
      {
        id: "what-is",
        title: "Bệnh lây truyền qua nước là gì?",
        blocks: [
          {
            type: "p",
            text: "Bệnh lây truyền qua nước là mối đe dọa đáng kể đối với sức khỏe cộng đồng, đặc biệt ở những khu vực thiếu nguồn nước sạch và hợp vệ sinh. Các bệnh này do nhiều loại tác nhân gây bệnh có trong nước chưa qua xử lý, gây ra các vấn đề sức khỏe nghiêm trọng khi nuốt phải hoặc tiếp xúc.",
          },
          {
            type: "definition",
            label: "CÁC BỆNH LÂY TRUYỀN QUA NƯỚC CHỦ YẾU",
            text: "Các bệnh lây truyền qua nước quan trọng bao gồm bệnh tiêu chảy, tả, lỵ trực khuẩn (shigella), thương hàn, viêm gan A và E, và bại liệt.",
            note: "WHO, 2012, qua PreventionWeb.",
          },
        ],
      },
      {
        id: "ecoklien",
        title: "ECOKlien chống lại bệnh lây truyền qua nước",
        navTitle: "Vai trò của ECOKlien",
        blocks: [
          {
            type: "p",
            text: "ECOKlien đóng vai trò quan trọng trong cuộc chiến chống lại các bệnh lây truyền qua nước. Các Hệ thống xử lý chất thải lỏng y tế của ECOKlien mang đến giải pháp toàn diện cho cơ sở y tế, phòng xét nghiệm và trung tâm nghiên cứu, đảm bảo quản lý và tiêu hủy an toàn chất thải lỏng nguy hại, đồng thời tạo ra nước sau xử lý hợp vệ sinh, chất lượng cao.",
          },
          {
            type: "cta",
            title: "Nguồn nước an toàn hơn bắt đầu từ nơi phát sinh.",
            text: "Khám phá các hệ thống xử lý chất thải lỏng y tế của ECOKlien.",
            label: "Xem các hệ thống xử lý",
            href: BLW_SYSTEM,
          },
        ],
      },
    ],
    sources: [
      {
        label: "PreventionWeb — Waterborne diseases",
        href: "https://www.preventionweb.net/understanding-disaster-risk/terminology/hips/bi0018",
      },
    ],
  },
];
