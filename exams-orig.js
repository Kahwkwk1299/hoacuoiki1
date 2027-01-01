// SVG mô phỏng cho các câu hỏi file gốc
const SVG_ACID_BEAKERS = `
  <svg viewBox="0 0 460 150" class="w-full max-h-60 rounded-2xl border border-white/15 bg-slate-950/75 p-2">
    <text x="230" y="18" fill="#cbd5e1" font-size="11" text-anchor="middle" font-weight="bold">Mô phỏng mức độ phân li H+ của 4 dung dịch acid (cùng thể tích)</text>
    <g transform="translate(30,32)">
      <rect x="0" y="12" width="76" height="84" rx="6" fill="none" stroke="#94a3b8" stroke-width="2"/>
      <rect x="2" y="42" width="72" height="52" rx="4" fill="#38bdf8" fill-opacity="0.22"/>
      <circle cx="20" cy="58" r="4" fill="#fde047"/><circle cx="38" cy="68" r="4" fill="#fde047"/><circle cx="56" cy="56" r="4" fill="#fde047"/>
      <circle cx="28" cy="80" r="4" fill="#fde047"/><circle cx="48" cy="82" r="4" fill="#fde047"/><circle cx="62" cy="74" r="4" fill="#fde047"/>
      <text x="38" y="112" fill="#e2e8f0" font-size="12" text-anchor="middle" font-weight="bold">X (nhiều H+)</text>
    </g>
    <g transform="translate(135,32)">
      <rect x="0" y="12" width="76" height="84" rx="6" fill="none" stroke="#94a3b8" stroke-width="2"/>
      <rect x="2" y="42" width="72" height="52" rx="4" fill="#38bdf8" fill-opacity="0.18"/>
      <circle cx="24" cy="66" r="4" fill="#fde047"/><circle cx="46" cy="72" r="4" fill="#fde047"/><circle cx="58" cy="82" r="4" fill="#fde047"/>
      <text x="38" y="112" fill="#e2e8f0" font-size="12" text-anchor="middle" font-weight="bold">Y (ít H+)</text>
    </g>
    <g transform="translate(240,32)">
      <rect x="0" y="12" width="76" height="84" rx="6" fill="none" stroke="#94a3b8" stroke-width="2"/>
      <rect x="2" y="42" width="72" height="52" rx="4" fill="#38bdf8" fill-opacity="0.14"/>
      <circle cx="30" cy="75" r="4" fill="#fde047"/><circle cx="52" cy="82" r="4" fill="#fde047"/>
      <text x="38" y="112" fill="#e2e8f0" font-size="12" text-anchor="middle" font-weight="bold">Z (yếu)</text>
    </g>
    <g transform="translate(345,32)">
      <rect x="0" y="12" width="76" height="84" rx="6" fill="none" stroke="#94a3b8" stroke-width="2"/>
      <rect x="2" y="42" width="72" height="52" rx="4" fill="#38bdf8" fill-opacity="0.12"/>
      <circle cx="38" cy="78" r="4" fill="#fde047"/>
      <text x="38" y="112" fill="#e2e8f0" font-size="12" text-anchor="middle" font-weight="bold">T (yếu)</text>
    </g>
  </svg>
`;

const SVG_MS_88 = `
  <svg viewBox="0 0 440 155" class="w-full max-h-60 rounded-2xl border border-white/15 bg-slate-950/75 p-2">
    <line x1="45" y1="122" x2="415" y2="122" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="45" y1="22" x2="45" y2="122" stroke="#94a3b8" stroke-width="1.5"/>
    <text x="16" y="30" fill="#94a3b8" font-size="11">%</text>
    <text x="382" y="142" fill="#94a3b8" font-size="11">m/z</text>
    <g stroke="#22d3ee" stroke-width="3">
      <line x1="82" y1="122" x2="82" y2="68"/>
      <line x1="128" y1="122" x2="128" y2="86"/>
      <line x1="180" y1="122" x2="180" y2="34"/>
      <line x1="236" y1="122" x2="236" y2="96"/>
      <line x1="280" y1="122" x2="280" y2="103"/>
      <line x1="322" y1="122" x2="322" y2="74"/>
      <line x1="372" y1="122" x2="372" y2="54"/>
    </g>
    <g fill="#e2e8f0" font-size="10" text-anchor="middle">
      <text x="82" y="135">15</text><text x="128" y="135">29</text><text x="180" y="135">43</text>
      <text x="236" y="135">61</text><text x="280" y="135">70</text><text x="322" y="135">73</text>
      <text x="372" y="135" fill="#fde047" font-weight="bold">88</text>
    </g>
  </svg>
`;

const SVG_DISTILLATION = `
  <svg viewBox="0 0 460 155" class="w-full max-h-60 rounded-2xl border border-white/15 bg-slate-950/75 p-2">
    <text x="230" y="18" fill="#cbd5e1" font-size="11" text-anchor="middle" font-weight="bold">Sơ đồ mô phỏng phương pháp chưng cất</text>
    <circle cx="110" cy="100" r="30" fill="#38bdf8" fill-opacity="0.22" stroke="#e2e8f0" stroke-width="2"/>
    <path d="M98 135 Q110 124 122 135" stroke="#fb923c" stroke-width="3" fill="none"/>
    <rect x="102" y="45" width="16" height="28" fill="none" stroke="#e2e8f0" stroke-width="2"/>
    <line x1="118" y1="54" x2="310" y2="96" stroke="#e2e8f0" stroke-width="14" stroke-linecap="round"/>
    <line x1="122" y1="55" x2="306" y2="95" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>
    <path d="M310 96 L355 124 L380 124 L380 136 L345 136 Z" fill="#22d3ee" fill-opacity="0.25" stroke="#e2e8f0" stroke-width="2"/>
    <text x="110" y="149" fill="#bae6fd" font-size="10" text-anchor="middle">Bình cầu (hỗn hợp)</text>
    <text x="215" y="64" fill="#fde047" font-size="10" text-anchor="middle">Ống sinh hàn</text>
    <text x="362" y="149" fill="#86efac" font-size="10" text-anchor="middle">Bình hứng</text>
  </svg>
`;

const SVG_TITRATION = `
  <svg viewBox="0 0 460 155" class="w-full max-h-60 rounded-2xl border border-white/15 bg-slate-950/75 p-2">
    <text x="230" y="18" fill="#cbd5e1" font-size="11" text-anchor="middle" font-weight="bold">Sơ đồ mô phỏng chuẩn độ acid – base</text>
    <line x1="145" y1="28" x2="145" y2="138" stroke="#94a3b8" stroke-width="3"/>
    <line x1="115" y1="138" x2="275" y2="138" stroke="#94a3b8" stroke-width="3"/>
    <rect x="192" y="30" width="16" height="58" fill="#e2e8f0" fill-opacity="0.15" stroke="#e2e8f0" stroke-width="2"/>
    <rect x="194" y="45" width="12" height="41" fill="#38bdf8" fill-opacity="0.45"/>
    <line x1="200" y1="88" x2="200" y2="100" stroke="#e2e8f0" stroke-width="2"/>
    <path d="M180 136 L220 136 L210 105 L190 105 Z" fill="#f472b6" fill-opacity="0.3" stroke="#e2e8f0" stroke-width="2"/>
    <text x="278" y="62" fill="#bae6fd" font-size="11">Burette: NaOH 0,10M</text>
    <text x="278" y="122" fill="#f9a8d4" font-size="11">Erlen: HCl + phenolphthalein</text>
  </svg>
`;

window.ORIG_EXAMS = [
  {
    id: 1,
    source: 'orig',
    badge: 'Đề gốc + SVG',
    title: 'Đề Ôn Tập 1',
    subtitle: 'Nguồn gốc • Có SVG 4 bình acid & phổ MS',
    questions: [
      {
        part: 'Phần I',
        q: 'Câu 1: Dịch dạ dày (pH = 2) có môi trường gì?',
        opts: ['A. acid', 'B. base', 'C. trung tính', 'D. lưỡng tính'],
        ans: 0,
        exp: 'Ở 25°C, pH < 7 là môi trường acid.'
      },
      {
        part: 'Phần I',
        q: 'Câu 2: Chất nào sau đây là chất điện li mạnh?',
        opts: ['A. CH3COOH', 'B. H2O', 'C. HCl', 'D. C2H5OH'],
        ans: 2,
        exp: 'HCl phân li hoàn toàn trong nước thành H+ và Cl-.'
      },
      {
        part: 'Phần II - Đúng/Sai',
        q: 'Câu 1: Dựa vào hình 4 dung dịch acid (cùng thể tích, cùng nồng độ ban đầu), xét nhận định (a) X mạnh hơn Y và (d) pH(X) < pH(Y):',
        svg: SVG_ACID_BEAKERS,
        opts: ['A. Cả (a) và (d) đều ĐÚNG', 'B. (a) Đúng, (d) Sai', 'C. (a) Sai, (d) Đúng', 'D. Cả hai Sai'],
        ans: 0,
        exp: 'Bình X phân li nhiều ion H+ hơn bình Y nên X là acid mạnh hơn và có pH nhỏ hơn.'
      },
      {
        part: 'Phần III - TLN',
        q: 'Câu 5: Dựa vào phổ khối lượng (MS) của chất X, phân tử khối của X là:',
        svg: SVG_MS_88,
        opts: ['A. 43', 'B. 61', 'C. 73', 'D. 88'],
        ans: 3,
        exp: 'Peak có giá trị m/z lớn nhất là 88 → M(X) = 88.'
      },
      {
        part: 'Phần I',
        q: 'Câu 6: Công thức phân tử của hợp chất có %C = 40%, %H = 6,67%, %O = 53,33% và M = 60 là:',
        opts: ['A. CH2O', 'B. C2H4O2', 'C. C3H6O2', 'D. C2H6O'],
        ans: 1,
        exp: 'CTĐGN là CH2O (30); M = 60 → n = 2 → C2H4O2.'
      },
      {
        part: 'Phần I',
        q: 'Câu 7: Trong công nghiệp, khí NH3 được tổng hợp theo phản ứng N2 + 3H2 ⇌ 2NH3 (ΔH < 0). Để tăng hiệu suất tạo NH3 cần:',
        opts: ['A. Giảm áp suất', 'B. Tăng áp suất', 'C. Tăng nhiệt độ rất cao', 'D. Bỏ chất xúc tác'],
        ans: 1,
        exp: 'Phản ứng thuận giảm số mol khí (4 → 2) nên tăng áp suất làm cân bằng dịch chuyển thuận.'
      }
    ]
  },
  {
    id: 2,
    source: 'orig',
    badge: 'Đề gốc + SVG',
    title: 'Đề Ôn Tập 2',
    subtitle: 'Nguồn gốc • Có SVG chưng cất & chuẩn độ',
    questions: [
      {
        part: 'Phần I',
        q: 'Câu 1: Phản ứng nào sau đây là phản ứng thuận nghịch?',
        opts: ['A. NaOH + HCl → NaCl + H2O', 'B. Cl2 + H2O ⇌ HCl + HClO', 'C. AgNO3 + KCl → AgCl + KNO3', 'D. S + Fe → FeS'],
        ans: 1,
        exp: 'Phản ứng của Cl2 với H2O xảy ra theo hai chiều ngược nhau.'
      },
      {
        part: 'Phần I',
        q: 'Câu 14: Sơ đồ dụng cụ dưới đây mô phỏng phương pháp tách chất nào?',
        svg: SVG_DISTILLATION,
        opts: ['A. Chiết', 'B. Sắc kí cột', 'C. Chưng cất', 'D. Kết tinh'],
        ans: 2,
        exp: 'Hệ gồm bình cầu đun nóng, ống sinh hàn và bình hứng là sơ đồ phương pháp chưng cất.'
      },
      {
        part: 'Phần II - Đúng/Sai',
        q: 'Câu 1: Trong thí nghiệm chuẩn độ HCl bằng dung dịch NaOH 0,10 M với chỉ thị phenolphthalein, tại điểm tương đương:',
        svg: SVG_TITRATION,
        opts: ['A. Dung dịch còn dư nhiều HCl', 'B. Xuất hiện màu hồng nhạt khi chuyển sang môi trường kiềm nhẹ', 'C. Không cần phản ứng xảy ra hết', 'D. Dùng sai dụng cụ'],
        ans: 1,
        exp: 'Phenolphthalein không màu trong môi trường acid/trung tính và chuyển hồng nhạt khi dư nhẹ base.'
      },
      {
        part: 'Phần I',
        q: 'Câu 15: Phương pháp nào dùng để tách chất rắn không tan ra khỏi chất lỏng?',
        opts: ['A. Chưng cất', 'B. Lọc', 'C. Chiết lỏng – lỏng', 'D. Sắc kí'],
        ans: 1,
        exp: 'Dùng phễu lọc và giấy lọc để giữ lại chất rắn không tan.'
      },
      {
        part: 'Phần I',
        q: 'Câu 16: Dung dịch H2SO4 đặc có tính chất đặc trưng nào mà H2SO4 loãng không có?',
        opts: ['A. Làm quỳ tím hóa đỏ', 'B. Tác dụng với NaOH', 'C. Tính oxi hóa mạnh và tính háo nước', 'D. Tác dụng với CaCO3'],
        ans: 2,
        exp: 'H2SO4 đặc có tính oxi hóa mạnh (nhờ S+6) và tính háo nước rất mạnh.'
      }
    ]
  },
  {
    id: 3,
    source: 'orig',
    badge: 'Đề gốc + SVG',
    title: 'Đề Ôn Tập 3',
    subtitle: 'Nguồn gốc • Cân bằng, N–S & Hữu cơ',
    questions: [
      {
        part: 'Phần I',
        q: 'Câu 1: Phản ứng SO2 + 2H2S → 3S + 2H2O chứng minh SO2 có:',
        opts: ['A. Tính acid', 'B. Tính khử', 'C. Tính lưỡng tính', 'D. Tính oxi hóa'],
        ans: 3,
        exp: 'Số oxi hóa của S trong SO2 giảm từ +4 xuống 0 nên SO2 là chất oxi hóa.'
      },
      {
        part: 'Phần I',
        q: 'Câu 2: Dung dịch nào sau đây có pH > 7?',
        opts: ['A. HCl', 'B. NaCl', 'C. NaOH', 'D. H2SO4'],
        ans: 2,
        exp: 'NaOH là base mạnh nên pH > 7.'
      },
      {
        part: 'Phần I',
        q: 'Câu 3: Khi cho BaCl2 vào dung dịch Na2SO4 sẽ thấy hiện tượng:',
        opts: ['A. Kết tủa trắng BaSO4', 'B. Sủi bọt khí', 'C. Dung dịch hóa xanh', 'D. Không có hiện tượng'],
        ans: 0,
        exp: 'Ba2+ + SO4^2- → BaSO4↓ (trắng).'
      },
      {
        part: 'Phần III - TLN',
        q: 'Câu 1: Tổng số liên kết sigma (σ) trong phân tử C4H10 là:',
        opts: ['A. 12', 'B. 13', 'C. 14', 'D. 10'],
        ans: 1,
        exp: 'Với alkane CnH2n+2, số liên kết σ = 3n + 1 = 3(4) + 1 = 13.'
      },
      {
        part: 'Phần III - TLN',
        q: 'Câu 2: Số đồng phân cấu tạo mạch hở của C4H10 là:',
        opts: ['A. 1', 'B. 2', 'C. 3', 'D. 4'],
        ans: 1,
        exp: 'Butane (CH3-CH2-CH2-CH3) và isobutane (CH3-CH(CH3)-CH3).'
      }
    ]
  },
  {
    id: 4,
    source: 'orig',
    badge: 'Đề gốc + SVG',
    title: 'Đề Ôn Tập 4',
    subtitle: 'Nguồn gốc • Đồng đẳng, Đồng phân & Nhóm chức',
    questions: [
      {
        part: 'Phần I',
        q: 'Câu 3: Cặp chất nào sau đây là đồng đẳng của nhau?',
        opts: ['A. CH3OCH3 và CH3CHO', 'B. CH3OH và CH3OCH3', 'C. CH3OH và C2H5OH', 'D. CH3CH2OH và C3H6(OH)2'],
        ans: 2,
        exp: 'Cùng cấu tạo tương tự (alcohol no, đơn chức, mạch hở) và hơn kém nhau 1 nhóm CH2.'
      },
      {
        part: 'Phần II - Đúng/Sai',
        q: 'Câu 1: Xét phân tử ethyl acetate (CH3COOC2H5, CTPT C4H8O2), phát biểu nào đúng?',
        opts: ['A. Có 6 nguyên tử C', 'B. Có 1 liên kết π trong nhóm C=O và CTPT C4H8O2', 'C. Có CTĐGN là CH2O', 'D. Có 2 liên kết π'],
        ans: 1,
        exp: 'C4H8O2 có k = 1 (1 liên kết π ở nhóm C=O); CTĐGN là C2H4O.'
      },
      {
        part: 'Phần I',
        q: 'Câu 4: Nhóm chức nào sau đây đặc trưng cho ketone?',
        opts: ['A. -OH', 'B. -COOH', 'C. -CO- (gắn với 2 gốc hydrocarbon)', 'D. -NH2'],
        ans: 2,
        exp: 'Ketone chứa nhóm carbonyl liên kết với hai nguyên tử carbon.'
      },
      {
        part: 'Phần I',
        q: 'Câu 5: Khi sục khí NH3 dư vào dung dịch CuSO4 thu được hiện tượng:',
        opts: ['A. Kết tủa trắng không tan', 'B. Kết tủa xanh lam sau đó tan tạo dung dịch xanh thẫm', 'C. Khí màu nâu đỏ', 'D. Không hiện tượng'],
        ans: 1,
        exp: 'Tạo kết tủa Cu(OH)2 rồi tan trong NH3 dư tạo phức [Cu(NH3)4]2+ màu xanh thẫm.'
      }
    ]
  },
  {
    id: 5,
    source: 'orig',
    badge: 'Đề gốc + SVG',
    title: 'Đề Kiểm Tra Cuối Kì 1 (Đề 5)',
    subtitle: 'Nguồn gốc • Tổng hợp',
    questions: [
      {
        part: 'Phần I',
        q: 'Câu 6: Số oxi hóa của nguyên tử N trong phân tử NH3 là:',
        opts: ['A. -5', 'B. +3', 'C. -3', 'D. +1'],
        ans: 2,
        exp: 'Vì H là +1 nên x + 3(+1) = 0 → x = -3.'
      },
      {
        part: 'Phần III - TLN',
        q: 'Câu 1: Trong các chất: CaC2, CO2, HCOOH, C2H6O, CH3COOH, CH3Cl, NaCl, K2CO3 có bao nhiêu hợp chất hữu cơ?',
        opts: ['A. 3', 'B. 4', 'C. 5', 'D. 6'],
        ans: 1,
        exp: 'Có 4 hợp chất hữu cơ: HCOOH, C2H6O, CH3COOH, CH3Cl.'
      },
      {
        part: 'Phần I',
        q: 'Câu 7: Dung dịch H2SO4 đặc làm đen giấy hoặc đường ăn do tính chất nào?',
        opts: ['A. Tính acid mạnh', 'B. Tính háo nước', 'C. Tính dễ bay hơi', 'D. Tính khử'],
        ans: 1,
        exp: 'H2SO4 đặc rút nước từ carbohydrate để lại carbon màu đen.'
      },
      {
        part: 'Phần I',
        q: 'Câu 8: Để tách hai chất lỏng không trộn lẫn vào nhau (ví dụ dầu ăn và nước), dùng phương pháp:',
        opts: ['A. Chiết', 'B. Chưng cất', 'C. Kết tinh', 'D. Sắc kí'],
        ans: 0,
        exp: 'Dùng phễu chiết dựa vào sự khác nhau về khối lượng riêng và tính không trộn lẫn.'
      }
    ]
  }
];
