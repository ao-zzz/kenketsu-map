// 外国語のページ（/en/・/zh-cn/ …）。2026-12-16、ユーザー「海外（いろんな言語）からも選ばれやすいようにして欲しい」。
//
// - いちばん大事なこと：献血の問診と医師の診察は日本語で行うので、日本語で理解して答えられない人は献血できない（日本赤十字社の英語のページ）。
//   これを最初の質問に書く。「外国人歓迎」のような言い方はしない
// - 条件は、日本赤十字社のページで確かめたことだけを書く（2026-12-16 に確認）。
//   日本語：https://www.jrc.or.jp/english/activity/blood/  年齢と体重：https://www.jrc.or.jp/donation/about/terms/ の基準の表
//   帰国・入国から4週間、本人の確認：https://www.jrc.or.jp/donation/qa/
// - 決まりは日本語のページと同じ：非公式、在庫の数字ではない、強い言葉を出さない、地域を比べない、<script> を置かない、説明（description）にその日の状況を入れない
import { BLOCKS, TYPES } from "../reader/blocks.mjs";
import { ICON_LINKS, PAGE_SCOPE, PREFS, esc, headExtra, pageFacts } from "./pages.mjs";

const ROMAN = { hkd: "Hokkaido", th: "Tohoku", ktks: "Kanto / Koshinetsu", tkhr: "Tokai / Hokuriku", kk: "Kinki (Kansai)", csk: "Chugoku / Shikoku", bc9: "Kyushu / Okinawa" };

const OFFICIAL_EN = "https://www.jrc.or.jp/english/activity/blood/";
const TERMS = "https://www.jrc.or.jp/donation/about/terms/";
const QA = "https://www.jrc.or.jp/donation/qa/";

export const LANGS = [
  {
    slug: "en", lang: "en", locale: "en-US", label: "English", blocks: ROMAN,
    title: "Blood donation in Japan: which blood types are donors asked for? (unofficial)",
    desc: "An unofficial page that shows which blood types (A, O, B, AB) Japanese Red Cross blood centers are asking donors for, by region, updated once a day. Also: can foreigners donate blood in Japan, and the basic conditions.",
    notice: "This is an unofficial page. It is not affiliated with the Japanese Red Cross Society or its blood centers.",
    patient: ["For people receiving transfusions and their families", "These are messages asking people to donate. They are not stock levels. Please ask your doctor about your own transfusion."],
    h1: "Blood donation in Japan: which blood types are donors asked for now?",
    lead: "This unofficial page collects the requests for donors published by Red Cross blood centers across Japan, once a day.",
    readAt: (d) => `Read on ${d} (Japan time).`,
    tableTitle: "Requests for donors by region (400 mL donation)", region: "Region", ask: "Donors requested", ok: "Secured for now",
    stopped: "The blood centers’ pages could not be read today, so the table is not shown. Please check the official pages.",
    tableNote: "These are not stock levels, and they are not meant for comparing regions. Each center may update its page on a different day. The words in this table are this page’s own.",
    faqTitle: "Questions about donating blood in Japan",
    faq: [
      ["Can foreigners donate blood in Japan?", "Yes, if you can understand and answer in Japanese. The health questionnaire and the doctor’s interview are in Japanese. The Japanese Red Cross Society says it cannot accept donations from people who are unable to understand and respond in Japanese. This is for the donor’s safety.", OFFICIAL_EN],
      ["What are the basic conditions for a 400 mL donation?", "Men aged 17 to 69 or women aged 18 to 69, weighing 50 kg or more. People aged 65 to 69 must have donated between the ages of 60 and 64. There are other conditions, such as blood pressure and hemoglobin, and the decision is made on the day.", TERMS],
      ["I have just arrived in Japan. Can I donate?", "Not within 4 weeks of the day you entered or returned to Japan. Some countries and regions have longer limits, for example because of malaria.", QA],
      ["What should I bring?", "First-time donors are asked for identification, such as a passport, a driver’s license or an Individual Number Card.", QA],
    ],
    source: "Japanese Red Cross Society",
    linksTitle: "Official pages", book: "Book a donation (Love Blood, in Japanese)", english: "Blood program (Japanese Red Cross Society, in English)", terms: "Donation criteria (in Japanese)",
    map: "See the map of Japan (in Japanese)", prefs: "By prefecture (in Japanese)", others: "Other languages",
    fine: "This translation is for reference. If it differs from the Japanese official pages, the official pages are correct. Conditions were checked on December 16, 2026.",
  },
  {
    slug: "zh-cn", lang: "zh-CN", locale: "zh-CN", label: "简体中文",
    blocks: { hkd: "北海道", th: "东北", ktks: "关东、甲信越", tkhr: "东海、北陆", kk: "近畿（关西）", csk: "中国、四国地区", bc9: "九州、冲绳" },
    title: "在日本献血：现在需要哪些血型？（非官方）",
    desc: "非官方页面，按地区整理日本各地红十字血液中心正在请求哪些血型（A、O、B、AB）的献血，每天更新一次。并说明外国人能否在日本献血以及基本条件。",
    notice: "这是非官方页面，与日本红十字会及各血液中心没有关系。",
    patient: ["致接受输血的人和家属", "这里显示的是请求大家献血的信息，不是库存数字。关于您自己的输血，请咨询主治医生。"],
    h1: "在日本献血：现在正在请求哪些血型的献血？",
    lead: "本页每天一次，整理日本各地红十字血液中心发布的献血请求，是非官方页面。",
    readAt: (d) => `读取时间：${d}（日本时间）。`,
    tableTitle: "各地区的献血请求（400mL献血）", region: "地区", ask: "请求献血", ok: "目前已确保",
    stopped: "今天未能读取血液中心的页面，因此不显示表格。请查看官方页面。",
    tableNote: "这不是库存数字，也不是用来比较各地区的。各中心更新页面的日期可能不同。表中的说法是本页自己的用语。",
    faqTitle: "关于在日本献血的问题",
    faq: [
      ["外国人可以在日本献血吗？", "如果能用日语理解并回答，就可以。健康问诊和医生的检查都用日语进行。日本红十字会表示，为了献血者的安全，不能接受无法用日语理解和回答的人献血。", OFFICIAL_EN],
      ["400mL献血的基本条件是什么？", "男性17至69岁，女性18至69岁，体重50公斤以上。65至69岁的人，须在60至64岁期间献过血。此外还有血压、血红蛋白等条件，当天由工作人员判断。", TERMS],
      ["刚到日本，可以献血吗？", "入境或回国之日起4周内不能献血。有些国家和地区因疟疾等原因，限制时间更长。", QA],
      ["需要带什么？", "第一次献血的人需要出示身份证明，例如护照、驾照或个人编号卡。", QA],
    ],
    source: "日本红十字会",
    linksTitle: "官方页面", book: "预约献血（Love Blood，日语）", english: "血液事业（日本红十字会，英语）", terms: "献血标准（日语）",
    map: "查看日本地图（日语）", prefs: "按都道府县查看（日语）", others: "其他语言",
    fine: "本翻译仅供参考。如与日语官方页面不同，以官方页面为准。条件确认日期：2026年12月16日。",
  },
  {
    slug: "zh-tw", lang: "zh-TW", locale: "zh-TW", label: "繁體中文",
    blocks: { hkd: "北海道", th: "東北", ktks: "關東、甲信越", tkhr: "東海、北陸", kk: "近畿（關西）", csk: "中國、四國地區", bc9: "九州、沖繩" },
    title: "在日本捐血：現在需要哪些血型？（非官方）",
    desc: "非官方頁面，依地區整理日本各地紅十字血液中心正在請求哪些血型（A、O、B、AB）的捐血，每天更新一次。並說明外國人能否在日本捐血以及基本條件。",
    notice: "這是非官方頁面，與日本紅十字會及各血液中心沒有關係。",
    patient: ["給接受輸血的人與家屬", "這裡顯示的是請求大家捐血的訊息，不是庫存數字。關於您自己的輸血，請詢問主治醫師。"],
    h1: "在日本捐血：現在正在請求哪些血型的捐血？",
    lead: "本頁每天一次，整理日本各地紅十字血液中心發布的捐血請求，是非官方頁面。",
    readAt: (d) => `讀取時間：${d}（日本時間）。`,
    tableTitle: "各地區的捐血請求（400mL捐血）", region: "地區", ask: "請求捐血", ok: "目前已確保",
    stopped: "今天未能讀取血液中心的頁面，因此不顯示表格。請查看官方頁面。",
    tableNote: "這不是庫存數字，也不是用來比較各地區的。各中心更新頁面的日期可能不同。表中的說法是本頁自己的用語。",
    faqTitle: "關於在日本捐血的問題",
    faq: [
      ["外國人可以在日本捐血嗎？", "如果能用日語理解並回答，就可以。健康問診與醫師的檢查都以日語進行。日本紅十字會表示，為了捐血者的安全，無法接受不能用日語理解和回答的人捐血。", OFFICIAL_EN],
      ["400mL捐血的基本條件是什麼？", "男性17至69歲，女性18至69歲，體重50公斤以上。65至69歲的人，須在60至64歲期間捐過血。此外還有血壓、血紅素等條件，當天由工作人員判斷。", TERMS],
      ["剛到日本，可以捐血嗎？", "入境或回國當天起4週內不能捐血。有些國家和地區因瘧疾等原因，限制時間更長。", QA],
      ["需要帶什麼？", "第一次捐血的人需要出示身分證明，例如護照、駕照或個人編號卡。", QA],
    ],
    source: "日本紅十字會",
    linksTitle: "官方頁面", book: "預約捐血（Love Blood，日語）", english: "血液事業（日本紅十字會，英語）", terms: "捐血標準（日語）",
    map: "查看日本地圖（日語）", prefs: "依都道府縣查看（日語）", others: "其他語言",
    fine: "本翻譯僅供參考。如與日語官方頁面不同，以官方頁面為準。條件確認日期：2026年12月16日。",
  },
  {
    slug: "ko", lang: "ko", locale: "ko-KR", label: "한국어",
    blocks: { hkd: "홋카이도", th: "도호쿠", ktks: "간토·고신에쓰", tkhr: "도카이·호쿠리쿠", kk: "긴키(간사이)", csk: "주고쿠·시코쿠", bc9: "규슈·오키나와" },
    title: "일본에서 헌혈: 지금 어떤 혈액형의 헌혈을 부탁하고 있나요? (비공식)",
    desc: "일본 각지의 적십자 혈액센터가 어떤 혈액형(A, O, B, AB)의 헌혈을 부탁하고 있는지 지역별로 정리한 비공식 페이지입니다. 하루 한 번 갱신합니다. 외국인이 일본에서 헌혈할 수 있는지와 기본 조건도 정리했습니다.",
    notice: "비공식 페이지입니다. 일본적십자사 및 각 혈액센터와 관계가 없습니다.",
    patient: ["수혈을 받는 분과 가족께", "이 표시는 헌혈을 부탁하는 메시지이며 재고 수치가 아닙니다. 본인의 수혈에 대해서는 담당 의사와 상담해 주세요."],
    h1: "일본에서 헌혈: 지금 어떤 혈액형의 헌혈을 부탁하고 있나요?",
    lead: "일본 각지의 적십자 혈액센터가 내고 있는 헌혈 부탁을 하루 한 번 정리하는 비공식 페이지입니다.",
    readAt: (d) => `읽은 시각: ${d}(일본 시간).`,
    tableTitle: "지역별 헌혈 부탁(400mL 헌혈)", region: "지역", ask: "헌혈 부탁 중", ok: "현재 확보됨",
    stopped: "오늘은 혈액센터 페이지를 읽지 못해 표를 표시하지 않습니다. 공식 페이지를 확인해 주세요.",
    tableNote: "재고 수치가 아니며, 지역을 비교하기 위한 것도 아닙니다. 센터마다 페이지를 갱신하는 날이 다를 수 있습니다. 표의 표현은 이 페이지에서 쓰는 말입니다.",
    faqTitle: "일본에서의 헌혈에 대한 질문",
    faq: [
      ["외국인도 일본에서 헌혈할 수 있나요?", "일본어로 이해하고 대답할 수 있으면 가능합니다. 건강 문진과 의사의 진찰은 일본어로 진행됩니다. 일본적십자사는 헌혈자의 안전을 위해 일본어로 이해하고 대답할 수 없는 사람의 헌혈은 받을 수 없다고 안내합니다.", OFFICIAL_EN],
      ["400mL 헌혈의 기본 조건은 무엇인가요?", "남성 17~69세, 여성 18~69세이며 체중 50kg 이상입니다. 65~69세는 60~64세 사이에 헌혈한 적이 있어야 합니다. 혈압, 혈색소 등 다른 조건도 있으며 당일에 판단합니다.", TERMS],
      ["일본에 막 도착했는데 헌혈할 수 있나요?", "입국일 또는 귀국일부터 4주 이내에는 할 수 없습니다. 말라리아 등으로 제한이 더 긴 나라와 지역도 있습니다.", QA],
      ["무엇을 가져가야 하나요?", "처음 헌혈하는 분은 여권, 운전면허증, 마이넘버카드 등 신분증이 필요합니다.", QA],
    ],
    source: "일본적십자사",
    linksTitle: "공식 페이지", book: "헌혈 예약(러브 블러드, 일본어)", english: "혈액 사업(일본적십자사, 영어)", terms: "헌혈 기준(일본어)",
    map: "일본 지도로 보기(일본어)", prefs: "도도부현별로 보기(일본어)", others: "다른 언어",
    fine: "이 번역은 참고용입니다. 일본어 공식 페이지와 다를 경우 공식 페이지가 맞습니다. 조건 확인일: 2026년 12월 16일.",
  },
  {
    slug: "vi", lang: "vi", locale: "vi-VN", label: "Tiếng Việt", blocks: ROMAN,
    title: "Hiến máu ở Nhật Bản: đang kêu gọi nhóm máu nào? (không chính thức)",
    desc: "Trang không chính thức, tổng hợp theo khu vực các trung tâm máu Chữ thập đỏ Nhật Bản đang kêu gọi hiến nhóm máu nào (A, O, B, AB), cập nhật mỗi ngày một lần. Có giải thích người nước ngoài có thể hiến máu ở Nhật không và điều kiện cơ bản.",
    notice: "Đây là trang không chính thức, không liên quan đến Hội Chữ thập đỏ Nhật Bản và các trung tâm máu.",
    patient: ["Gửi người được truyền máu và gia đình", "Đây là lời kêu gọi hiến máu, không phải số liệu tồn kho. Về việc truyền máu của bạn, hãy hỏi bác sĩ điều trị."],
    h1: "Hiến máu ở Nhật Bản: hiện đang kêu gọi nhóm máu nào?",
    lead: "Trang không chính thức này tổng hợp mỗi ngày một lần lời kêu gọi hiến máu của các trung tâm máu Chữ thập đỏ trên khắp Nhật Bản.",
    readAt: (d) => `Thời điểm đọc: ${d} (giờ Nhật Bản).`,
    tableTitle: "Lời kêu gọi hiến máu theo khu vực (hiến 400 mL)", region: "Khu vực", ask: "Đang kêu gọi", ok: "Hiện đã đủ",
    stopped: "Hôm nay không đọc được trang của các trung tâm máu nên không hiển thị bảng. Hãy xem các trang chính thức.",
    tableNote: "Đây không phải số liệu tồn kho và không dùng để so sánh các khu vực. Mỗi trung tâm có thể cập nhật vào ngày khác nhau. Cách gọi trong bảng là của trang này.",
    faqTitle: "Câu hỏi về hiến máu ở Nhật Bản",
    faq: [
      ["Người nước ngoài có thể hiến máu ở Nhật không?", "Có, nếu bạn hiểu và trả lời được bằng tiếng Nhật. Phiếu hỏi sức khỏe và phần khám của bác sĩ đều bằng tiếng Nhật. Vì an toàn của người hiến máu, Hội Chữ thập đỏ Nhật Bản cho biết không thể nhận người không hiểu và không trả lời được bằng tiếng Nhật.", OFFICIAL_EN],
      ["Điều kiện cơ bản để hiến 400 mL là gì?", "Nam từ 17 đến 69 tuổi, nữ từ 18 đến 69 tuổi, nặng từ 50 kg trở lên. Người từ 65 đến 69 tuổi phải từng hiến máu trong độ tuổi 60 đến 64. Còn có các điều kiện khác như huyết áp, huyết sắc tố, và sẽ được quyết định trong ngày hiến.", TERMS],
      ["Tôi vừa đến Nhật, có hiến máu được không?", "Không được trong vòng 4 tuần kể từ ngày nhập cảnh hoặc trở về Nhật. Một số nước và khu vực có thời gian hạn chế dài hơn, ví dụ vì bệnh sốt rét.", QA],
      ["Tôi cần mang theo gì?", "Người hiến máu lần đầu cần xuất trình giấy tờ tùy thân như hộ chiếu, bằng lái xe hoặc thẻ My Number.", QA],
    ],
    source: "Hội Chữ thập đỏ Nhật Bản",
    linksTitle: "Trang chính thức", book: "Đặt lịch hiến máu (Love Blood, tiếng Nhật)", english: "Chương trình máu (Hội Chữ thập đỏ Nhật Bản, tiếng Anh)", terms: "Tiêu chuẩn hiến máu (tiếng Nhật)",
    map: "Xem bản đồ Nhật Bản (tiếng Nhật)", prefs: "Theo tỉnh, thành phố (tiếng Nhật)", others: "Ngôn ngữ khác",
    fine: "Bản dịch này chỉ để tham khảo. Nếu khác với trang chính thức bằng tiếng Nhật thì trang chính thức là đúng. Ngày kiểm tra điều kiện: 16/12/2026.",
  },
  {
    slug: "pt-br", lang: "pt-BR", locale: "pt-BR", label: "Português", blocks: ROMAN,
    title: "Doar sangue no Japão: quais tipos sanguíneos estão sendo pedidos? (não oficial)",
    desc: "Página não oficial que mostra, por região, quais tipos sanguíneos (A, O, B, AB) os centros de sangue da Cruz Vermelha Japonesa estão pedindo aos doadores. Atualizada uma vez por dia. Explica também se estrangeiros podem doar sangue no Japão e as condições básicas.",
    notice: "Esta é uma página não oficial. Não tem ligação com a Cruz Vermelha Japonesa nem com os centros de sangue.",
    patient: ["Para quem recebe transfusões e suas famílias", "Estas são mensagens que pedem doações, não são números de estoque. Sobre a sua transfusão, fale com o seu médico."],
    h1: "Doar sangue no Japão: quais tipos sanguíneos estão sendo pedidos agora?",
    lead: "Esta página não oficial reúne, uma vez por dia, os pedidos de doação publicados pelos centros de sangue da Cruz Vermelha em todo o Japão.",
    readAt: (d) => `Lido em ${d} (horário do Japão).`,
    tableTitle: "Pedidos de doação por região (doação de 400 mL)", region: "Região", ask: "Pedindo doadores", ok: "Garantido por enquanto",
    stopped: "Hoje não foi possível ler as páginas dos centros de sangue, por isso a tabela não aparece. Consulte as páginas oficiais.",
    tableNote: "Não são números de estoque e não servem para comparar regiões. Cada centro pode atualizar sua página em um dia diferente. Os termos da tabela são desta página.",
    faqTitle: "Perguntas sobre doar sangue no Japão",
    faq: [
      ["Estrangeiros podem doar sangue no Japão?", "Sim, se você consegue entender e responder em japonês. O questionário de saúde e a consulta com o médico são em japonês. Para a segurança do doador, a Cruz Vermelha Japonesa informa que não pode aceitar pessoas que não conseguem entender e responder em japonês.", OFFICIAL_EN],
      ["Quais são as condições básicas para doar 400 mL?", "Homens de 17 a 69 anos e mulheres de 18 a 69 anos, com 50 kg ou mais. Quem tem de 65 a 69 anos precisa ter doado entre os 60 e os 64 anos. Há outras condições, como pressão arterial e hemoglobina, e a decisão é tomada no dia.", TERMS],
      ["Acabei de chegar ao Japão. Posso doar?", "Não nas 4 semanas seguintes ao dia em que você entrou ou voltou ao Japão. Alguns países e regiões têm restrições mais longas, por exemplo por causa da malária.", QA],
      ["O que devo levar?", "Na primeira doação é preciso mostrar um documento de identidade, como passaporte, carteira de motorista ou cartão My Number.", QA],
    ],
    source: "Cruz Vermelha Japonesa",
    linksTitle: "Páginas oficiais", book: "Agendar doação (Love Blood, em japonês)", english: "Programa de sangue (Cruz Vermelha Japonesa, em inglês)", terms: "Critérios de doação (em japonês)",
    map: "Ver o mapa do Japão (em japonês)", prefs: "Por província (em japonês)", others: "Outros idiomas",
    fine: "Esta tradução é apenas para referência. Se for diferente das páginas oficiais em japonês, valem as oficiais. Condições verificadas em 16 de dezembro de 2026.",
  },
  {
    slug: "id", lang: "id", locale: "id-ID", label: "Bahasa Indonesia", blocks: ROMAN,
    title: "Donor darah di Jepang: golongan darah apa yang sedang diminta? (tidak resmi)",
    desc: "Halaman tidak resmi yang merangkum per wilayah golongan darah apa (A, O, B, AB) yang sedang diminta oleh pusat darah Palang Merah Jepang. Diperbarui sekali sehari. Juga menjelaskan apakah orang asing bisa donor darah di Jepang dan syarat dasarnya.",
    notice: "Ini halaman tidak resmi, tidak terkait dengan Palang Merah Jepang maupun pusat-pusat darahnya.",
    patient: ["Untuk penerima transfusi dan keluarga", "Ini adalah pesan ajakan donor darah, bukan angka persediaan. Untuk transfusi Anda sendiri, tanyakan kepada dokter Anda."],
    h1: "Donor darah di Jepang: golongan darah apa yang sedang diminta sekarang?",
    lead: "Halaman tidak resmi ini merangkum sekali sehari permintaan donor dari pusat darah Palang Merah di seluruh Jepang.",
    readAt: (d) => `Dibaca pada ${d} (waktu Jepang).`,
    tableTitle: "Permintaan donor per wilayah (donor 400 mL)", region: "Wilayah", ask: "Donor diminta", ok: "Sementara tercukupi",
    stopped: "Hari ini halaman pusat darah tidak bisa dibaca, jadi tabel tidak ditampilkan. Silakan lihat halaman resmi.",
    tableNote: "Ini bukan angka persediaan dan bukan untuk membandingkan wilayah. Setiap pusat bisa memperbarui halamannya pada hari yang berbeda. Istilah di tabel ini adalah istilah halaman ini.",
    faqTitle: "Pertanyaan tentang donor darah di Jepang",
    faq: [
      ["Apakah orang asing bisa donor darah di Jepang?", "Bisa, jika Anda dapat memahami dan menjawab dalam bahasa Jepang. Kuesioner kesehatan dan pemeriksaan dokter dilakukan dalam bahasa Jepang. Demi keselamatan pendonor, Palang Merah Jepang menyatakan tidak dapat menerima orang yang tidak bisa memahami dan menjawab dalam bahasa Jepang.", OFFICIAL_EN],
      ["Apa syarat dasar donor 400 mL?", "Pria usia 17–69 tahun dan wanita usia 18–69 tahun, dengan berat badan 50 kg atau lebih. Usia 65–69 tahun harus pernah donor pada usia 60–64 tahun. Ada syarat lain seperti tekanan darah dan hemoglobin, dan keputusannya dibuat pada hari itu.", TERMS],
      ["Saya baru tiba di Jepang. Bolehkah donor?", "Tidak dalam 4 minggu sejak hari Anda masuk atau kembali ke Jepang. Beberapa negara dan wilayah memiliki batas lebih lama, misalnya karena malaria.", QA],
      ["Apa yang harus dibawa?", "Pendonor pertama kali diminta menunjukkan identitas seperti paspor, SIM, atau kartu My Number.", QA],
    ],
    source: "Palang Merah Jepang",
    linksTitle: "Halaman resmi", book: "Reservasi donor (Love Blood, bahasa Jepang)", english: "Program darah (Palang Merah Jepang, bahasa Inggris)", terms: "Kriteria donor (bahasa Jepang)",
    map: "Lihat peta Jepang (bahasa Jepang)", prefs: "Per prefektur (bahasa Jepang)", others: "Bahasa lain",
    fine: "Terjemahan ini hanya untuk referensi. Jika berbeda dengan halaman resmi berbahasa Jepang, halaman resmi yang benar. Syarat diperiksa pada 16 Desember 2026.",
  },
  {
    slug: "es", lang: "es", locale: "es-ES", label: "Español", blocks: ROMAN,
    title: "Donar sangre en Japón: ¿qué tipos de sangre se piden? (no oficial)",
    desc: "Página no oficial que muestra, por región, qué tipos de sangre (A, O, B, AB) piden a los donantes los centros de sangre de la Cruz Roja Japonesa. Se actualiza una vez al día. También explica si los extranjeros pueden donar sangre en Japón y las condiciones básicas.",
    notice: "Esta es una página no oficial. No tiene relación con la Cruz Roja Japonesa ni con sus centros de sangre.",
    patient: ["Para quienes reciben transfusiones y sus familias", "Son mensajes que piden donaciones, no cifras de reservas. Sobre su propia transfusión, consulte a su médico."],
    h1: "Donar sangre en Japón: ¿qué tipos de sangre se piden ahora?",
    lead: "Esta página no oficial reúne, una vez al día, las peticiones de donación que publican los centros de sangre de la Cruz Roja en todo Japón.",
    readAt: (d) => `Leído el ${d} (hora de Japón).`,
    tableTitle: "Peticiones de donación por región (donación de 400 mL)", region: "Región", ask: "Se piden donantes", ok: "Cubierto por ahora",
    stopped: "Hoy no se pudieron leer las páginas de los centros de sangre, así que no se muestra la tabla. Consulte las páginas oficiales.",
    tableNote: "No son cifras de reservas ni sirven para comparar regiones. Cada centro puede actualizar su página en un día distinto. Las palabras de la tabla son de esta página.",
    faqTitle: "Preguntas sobre donar sangre en Japón",
    faq: [
      ["¿Los extranjeros pueden donar sangre en Japón?", "Sí, si puede entender y responder en japonés. El cuestionario de salud y la entrevista con el médico son en japonés. Por la seguridad del donante, la Cruz Roja Japonesa indica que no puede aceptar a personas que no puedan entender y responder en japonés.", OFFICIAL_EN],
      ["¿Cuáles son las condiciones básicas para donar 400 mL?", "Hombres de 17 a 69 años y mujeres de 18 a 69 años, con un peso de 50 kg o más. Las personas de 65 a 69 años deben haber donado entre los 60 y los 64 años. Hay otras condiciones, como la presión arterial y la hemoglobina, y se decide el mismo día.", TERMS],
      ["Acabo de llegar a Japón. ¿Puedo donar?", "No durante las 4 semanas siguientes al día en que entró o volvió a Japón. Algunos países y regiones tienen límites más largos, por ejemplo por la malaria.", QA],
      ["¿Qué debo llevar?", "En la primera donación se pide una identificación, como el pasaporte, el permiso de conducir o la tarjeta My Number.", QA],
    ],
    source: "Cruz Roja Japonesa",
    linksTitle: "Páginas oficiales", book: "Reservar una donación (Love Blood, en japonés)", english: "Programa de sangre (Cruz Roja Japonesa, en inglés)", terms: "Criterios de donación (en japonés)",
    map: "Ver el mapa de Japón (en japonés)", prefs: "Por prefectura (en japonés)", others: "Otros idiomas",
    fine: "Esta traducción es solo de referencia. Si difiere de las páginas oficiales en japonés, valen las oficiales. Condiciones comprobadas el 16 de diciembre de 2026.",
  },
];

// 同じ中身の、ほかの言語のページ（検索の機械が、見る人の言語に合うページを出せるように）
export function langAlternates(config) {
  if (!config.siteUrl) return "";
  const base = config.siteUrl.replace(/\/$/, "");
  return [
    `<link rel="alternate" hreflang="ja" href="${esc(base)}/">`,
    ...LANGS.map((l) => `<link rel="alternate" hreflang="${esc(l.lang)}" href="${esc(base)}/${esc(l.slug)}/">`),
    `<link rel="alternate" hreflang="x-default" href="${esc(base)}/en/">`,
  ].join("\n");
}

export function langLinks(current = null) {
  return [...(current ? [{ slug: "", lang: "ja", label: "日本語" }] : []), ...LANGS.filter((l) => l.slug !== current)]
    .map((l) => `<li><a href="/${l.slug ? `${esc(l.slug)}/` : ""}" lang="${esc(l.lang)}" hreflang="${esc(l.lang)}">${esc(l.label)}</a></li>`)
    .join("");
}

export function readAtText(l, data) {
  const t = data.status === "ok" ? Date.parse(data.checkedAt) : NaN;
  if (Number.isNaN(t)) return null;
  return l.readAt(new Intl.DateTimeFormat(l.locale, { timeZone: "Asia/Tokyo", year: "numeric", month: "long", day: "numeric", hour: "numeric", minute: "2-digit", hourCycle: "h23" }).format(t));
}

const cap = (s) => s[0].toUpperCase() + s.slice(1);

export function langPage(l, data, config) {
  const ok = data.status === "ok";
  const readAt = readAtText(l, data);
  const rows = BLOCKS.map((b) => {
    const blk = ok ? data.blocks.find((x) => x.id === b.id) : null;
    const cells = TYPES.map((_, i) => `<td>${esc(blk ? (blk.values["400"][i] === 100 ? l.ok : l.ask) : "—")}</td>`).join("");
    return `<tr><th scope="row">${esc(l.blocks[b.id])}</th>${cells}</tr>`;
  }).join("");
  const faq = l.faq.map(([q, a, url]) => `
    <li itemprop="mainEntity" itemscope itemtype="https://schema.org/Question"><b itemprop="name">${esc(q)}</b>
      <span itemprop="acceptedAnswer" itemscope itemtype="https://schema.org/Answer"><span itemprop="text">${esc(a)}</span></span> (<a href="${esc(url)}" rel="noopener">${esc(l.source)}</a>)</li>`).join("");
  return `<!doctype html>
<html lang="${esc(l.lang)}" ${PAGE_SCOPE}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${headExtra(config, `/${l.slug}/`)}
${langAlternates(config)}
${pageFacts({ name: l.title, desc: l.desc, data, basedOn: BLOCKS.map((b) => `https://www.bs.jrc.or.jp/${b.id}/${b.center}/`), lang: l.lang })}
<meta name="theme-color" content="#3c2829">
<title>${esc(l.title)}</title>
<meta name="description" content="${esc(l.desc)}">
<meta property="og:title" content="${esc(l.title)}">
<meta property="og:description" content="${esc(l.desc)}">
${ICON_LINKS}
<link rel="stylesheet" href="../style.css">
</head>
<body>
<p class="notice">${esc(l.notice)}</p>
<div class="wrap one">
  <p class="patient"><b>${esc(l.patient[0])}</b><br>${esc(l.patient[1])}</p>
  <h1>${esc(l.h1)}</h1>
  <p class="note">${esc(l.lead)}${readAt ? ` ${esc(readAt)}` : ""}</p>
  <section class="block">
    <h2>${esc(l.tableTitle)}</h2>
    ${ok ? `<table class="lang-table">
      <thead><tr><th scope="col">${esc(l.region)}</th>${TYPES.map((t) => `<th scope="col">${esc(t)}</th>`).join("")}</tr></thead>
      <tbody>${rows}</tbody>
    </table>` : `<p class="stopped">${esc(l.stopped)}</p>`}
    <p class="prose">${esc(l.tableNote)}</p>
  </section>
  <section class="block" itemscope itemtype="https://schema.org/FAQPage">
    <h2>${esc(l.faqTitle)}</h2>
    <ul class="lang-faq">${faq}
    </ul>
  </section>
  <section class="block">
    <h2>${esc(l.linksTitle)}</h2>
    <ul>
      <li><a href="${OFFICIAL_EN}" rel="noopener">${esc(l.english)}</a></li>
      <li><a href="${TERMS}" rel="noopener">${esc(l.terms)}</a></li>
      <li><a href="https://www.kenketsu.jp/" rel="noopener">${esc(l.book)}</a></li>
    </ul>
  </section>
  <a class="to-map" href="../">${esc(l.map)}</a>
  <section class="block">
    <h2>${esc(l.prefs)}</h2>
    <ul class="pref-links">${PREFS.map((p) => `<li><a href="../${esc(p.slug)}/">${esc(cap(p.slug))} <span lang="ja">${esc(p.full)}</span></a></li>`).join("")}</ul>
  </section>
  <section class="block">
    <h2>${esc(l.others)}</h2>
    <ul class="pref-links">${langLinks(l.slug)}</ul>
  </section>
  <p class="fine">${esc(l.fine)}</p>
</div>
</body>
</html>
`;
}
