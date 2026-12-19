/* VL M&C — 2027 site: language switch, header, menu, inquiry form */
(function () {
  "use strict";

  var MAIL = "trade@vlmnc.net";
  var LANG_KEY = "vl-lang";
  var LANGS = ["ko", "id", "en", "zh"];
  var HTML_LANG = { ko: "ko", id: "id", en: "en", zh: "zh-CN" };

  var T = {
    ko: {
      "skip": "본문으로 건너뛰기",
      "nav.menu": "메뉴",
      "nav.desks": "취급 데스크",
      "nav.trade": "거래 방식",
      "nav.compliance": "컴플라이언스",
      "nav.presence": "거점",
      "nav.company": "회사",
      "nav.cta": "거래 문의",
      "ny.tag": "2027 신년 인사",
      "ny.text": "먼 길을 함께해 주신 파트너 여러분께 감사드립니다. 새해에도 신뢰로 답하겠습니다.",
      "hero.eyebrow": "VL M&C · Physical Commodities",
      "hero.title": "실물 원자재.<br><em>산지에서 검증하고, 계약대로 인도합니다.</em>",
      "hero.lead": "VL M&C는 인천에 본사를 둔 원자재 트레이딩 회사입니다. 비철금속·에너지·귀금속을 소싱해 아시아의 산업 수요처에 공급합니다.",
      "r.id": "Indonesia", "r.ea": "East Africa", "r.kr": "Korea", "r.cn": "China",
      "hero.cta1": "취급 데스크 보기",
      "hero.cta2": "거래 문의",
      "p1.k": "SPEC", "p1.t": "사양 확정 후에만 발주",
      "p2.k": "INSPECTION", "p2.t": "독립 검사기관의 선적 전 검사",
      "p3.k": "PAYMENT", "p3.t": "법인 계좌로만 대금 수수",
      "p4.k": "INTEGRITY", "p4.t": "선지급 수수료 요구 없음",
      "desks.title": "취급 데스크",
      "desks.lead": "품목을 데스크별로 운영합니다. 각 거래는 사양·검사 방법·정산 기준을 계약에 먼저 고정한 뒤 진행합니다.",
      "d1.t": "비철금속", "d1.i1": "구리 스크랩 · 구리 캐소드", "d1.i2": "주석 괴", "d1.i3": "니켈", "d1.i4": "알루미늄 잉곳 · 황동 괴", "d1.n": "LME 기준가 연동 · 분석 성적 기준 정산",
      "d2.t": "에너지", "d2.i1": "EN590 경유 (10ppm)", "d2.n": "FOB · CIF · 선적항 수량·품질 검사",
      "d3.t": "귀금속", "d3.i1": "금 (도어 · 바)", "d3.n": "분석 성적서와 출처 증빙 서류 필수",
      "d4.t": "발전 · 신재생", "d4.i1": "유틸리티급 태양광 발전", "d4.n": "2027년 개시 예정",
      "desks.other": "기타 문의: 수산물 · 팜유 제품 · 천연고무 · 우드펠릿은 <a href=\"#contact\">문의</a> 시 개별 검토합니다.",
      "trade.title": "거래 방식",
      "trade.lead": "모든 거래는 같은 순서로 진행합니다. 상대방 확인이 먼저이고, 사양과 검사 방법이 고정되기 전에는 계약하지 않습니다.",
      "s1.t": "문의 · 상대방 확인", "s1.p": "품목·수량·인도조건을 받고, 법인 서류로 거래 상대를 확인합니다.",
      "s2.t": "사양 · 오퍼", "s2.p": "등급·성분을 고정하고, 기준가와 인도조건을 명시한 오퍼를 드립니다.",
      "s3.t": "계약 · 검사", "s3.p": "계약서에 검사기관과 정산 기준을 넣고, 선적 전 검사를 진행합니다.",
      "s4.t": "결제 · 인도", "s4.p": "신용장 또는 전신송금으로 법인 계좌 간 결제하고, 선적 서류와 함께 인도합니다.",
      "t.insp": "검사", "t.insp.v": "SGS · Intertek · Bureau Veritas 또는 합의한 검사기관",
      "t.inco": "인도조건", "t.inco.v": "FOB · CFR · CIF (Incoterms 2020)",
      "t.pay": "결제", "t.pay.v": "L/C 또는 T/T · 법인 계좌 간 결제만",
      "t.docs": "선적 서류", "t.docs.v": "B/L · 분석 성적서(CoA) · 원산지 증명서(CoO) · 포장명세서 · 검사 증명서",
      "comp.title": "컴플라이언스",
      "comp.lead": "원자재 거래에서 신뢰는 절차에서 나옵니다. 저희는 아래 원칙을 지키지 않는 거래는 진행하지 않습니다.",
      "c1.t": "상대방 확인 (KYC)", "c1.p": "계약 전에 거래 상대의 법인 서류와 실소유자를 확인합니다.",
      "c2.t": "제재 준수", "c2.p": "제재 대상 개인·법인·원산지·선박과는 거래하지 않습니다.",
      "c3.t": "선지급 수수료 없음", "c3.p": "물량 배정이나 서류 발급을 이유로 선지급 수수료나 개인 계좌 송금을 요구하지 않습니다.",
      "notice.k": "사칭 주의",
      "notice.p1": "VL M&C의 공식 도메인은 <strong>vlmnc.net</strong>과 <strong>vlmnc.com</strong>뿐이며, 공식 메일은 <strong>trade@vlmnc.net</strong>입니다.",
      "notice.p2": "입금 계좌 변경 통보를 받으시면 송금 전에 반드시 전화나 WhatsApp으로 저희에게 직접 확인해 주십시오.",
      "pr.title": "거점",
      "pr.lead": "계약·서류·정산은 인천 본사에서 직접 처리하고, 산지 소싱과 검수는 지역별 현지 파트너 네트워크와 함께합니다.",
      "pl1.t": "인천 본사", "pl1.p": "계약 · 서류 · 정산 · 트레이드 파이낸스",
      "pl2.t": "인도네시아", "pl2.p": "비철금속 · 주석 소싱과 현지 검수",
      "pl3.t": "동아프리카", "pl3.p": "구리 스크랩 소싱",
      "pl4.t": "중국", "pl4.p": "제련소 · 산업 수요처",
      "co.title": "VL M&C",
      "co.p1": "VL M&C는 작고 단단한 실물 원자재 트레이딩 회사입니다.",
      "co.p2": "물건과 상대를 직접 확인할 수 있는 거래만 하고, 계약 이행만큼은 타협하지 않습니다.",
      "f.name": "회사명", "f.biz": "사업", "f.biz.v": "실물 원자재 트레이딩",
      "f.hq": "본사", "f.hq.v": "대한민국 인천",
      "f.lang": "업무 언어", "f.lang.v": "한국어 · English · Bahasa Indonesia · 中文",
      "ct.title": "거래 문의",
      "ct.lead": "품목·수량·인도조건을 보내 주시면 취급 가능 여부와 조건을 회신드립니다.",
      "ct.email": "이메일", "ct.addr": "주소", "ct.addr.v": "인천광역시 서구 청라한내로72번길 7-15",
      "fm.title": "문의 양식", "fm.co": "회사명", "fm.contact": "담당자 이메일 · 전화", "fm.item": "품목", "fm.pick": "선택하세요",
      "o.cs": "구리 스크랩", "o.cc": "구리 캐소드", "o.tin": "주석 괴", "o.ni": "니켈", "o.al": "알루미늄 · 황동 괴", "o.en": "EN590 경유", "o.au": "금", "o.pv": "태양광 발전", "o.other": "기타",
      "fm.qty": "수량", "fm.qty.ph": "예: 월 500 MT",
      "fm.inco": "인도조건 · 목적지", "fm.inco.ph": "예: CIF 부산",
      "fm.origin": "원산지",
      "fm.msg": "사양 · 보유 서류", "fm.msg.ph": "등급·성분, 보유한 서류(성적서·원산지 증명서 등)를 적어 주세요.",
      "fm.send": "메일로 보내기",
      "fm.note": "보내기를 누르면 trade@vlmnc.net 앞으로 메일 앱이 열립니다.",
      "fm.err": "* 표시 항목을 모두 채워 주세요.",
      "fm.subject": "거래 문의",
      "ft.blurb": "산지에서 검증하고, 계약대로 인도합니다.",
      "ft.go": "바로가기", "ft.ct": "연락처", "ft.fortune": "2027 신년운세", "ft.top": "맨 위로"
    },

    en: {
      "skip": "Skip to content",
      "nav.menu": "Menu",
      "nav.desks": "Desks",
      "nav.trade": "How we trade",
      "nav.compliance": "Compliance",
      "nav.presence": "Presence",
      "nav.company": "Company",
      "nav.cta": "Inquiry",
      "ny.tag": "Happy New Year 2027",
      "ny.text": "Thank you for walking a long road with us. In the new year, we will continue to answer with trust.",
      "hero.eyebrow": "VL M&C · Physical Commodities",
      "hero.title": "Physical commodities.<br><em>Verified at origin, delivered on contract.</em>",
      "hero.lead": "VL M&C is an Incheon-based trading company. We source base metals, energy and precious metals for industrial buyers across Asia.",
      "r.id": "Indonesia", "r.ea": "East Africa", "r.kr": "Korea", "r.cn": "China",
      "hero.cta1": "View our desks",
      "hero.cta2": "Send an inquiry",
      "p1.k": "SPEC", "p1.t": "Orders only after the specification is locked",
      "p2.k": "INSPECTION", "p2.t": "Independent pre-shipment inspection",
      "p3.k": "PAYMENT", "p3.t": "Company accounts only",
      "p4.k": "INTEGRITY", "p4.t": "No advance fees, ever",
      "desks.title": "Commodity desks",
      "desks.lead": "We run each commodity as a desk. Every trade fixes specification, inspection method and settlement basis in the contract before it proceeds.",
      "d1.t": "Base Metals", "d1.i1": "Copper scrap · Copper cathode", "d1.i2": "Tin ingot", "d1.i3": "Nickel", "d1.i4": "Aluminium ingot · Brass ingot", "d1.n": "LME-referenced pricing · assay-based settlement",
      "d2.t": "Energy", "d2.i1": "EN590 diesel (10 ppm)", "d2.n": "FOB · CIF · quantity and quality inspected at load port",
      "d3.t": "Precious Metals", "d3.i1": "Gold (doré · bars)", "d3.n": "Assay certificates and provenance documents required",
      "d4.t": "Power & Renewables", "d4.i1": "Utility-scale solar PV", "d4.n": "Opening in 2027",
      "desks.other": "Other inquiries: seafood, palm products, natural rubber and wood pellets are reviewed case by case — <a href=\"#contact\">contact us</a>.",
      "trade.title": "How we trade",
      "trade.lead": "Every trade follows the same sequence. The counterparty is verified first, and nothing is signed until specification and inspection are fixed.",
      "s1.t": "Inquiry · KYC", "s1.p": "We take commodity, quantity and delivery terms, and verify the counterparty against corporate documents.",
      "s2.t": "Specification · Offer", "s2.p": "Grade and assay are locked, and our offer states the price basis and delivery terms.",
      "s3.t": "Contract · Inspection", "s3.p": "The contract names the inspector and settlement basis; pre-shipment inspection follows.",
      "s4.t": "Payment · Delivery", "s4.p": "Settlement by L/C or T/T between company accounts, with delivery against shipping documents.",
      "t.insp": "Inspection", "t.insp.v": "SGS · Intertek · Bureau Veritas, or as agreed",
      "t.inco": "Incoterms", "t.inco.v": "FOB · CFR · CIF (Incoterms 2020)",
      "t.pay": "Payment", "t.pay.v": "L/C or T/T · company accounts only",
      "t.docs": "Documents", "t.docs.v": "B/L · Certificate of Analysis · Certificate of Origin · Packing list · Inspection certificate",
      "comp.title": "Compliance & integrity",
      "comp.lead": "In commodities, trust comes from process. We do not proceed with any trade that falls outside these principles.",
      "c1.t": "Know your counterparty", "c1.p": "Before contract, we verify each counterparty's corporate documents and beneficial ownership.",
      "c2.t": "Sanctions", "c2.p": "We do not deal with sanctioned persons, entities, origins or vessels.",
      "c3.t": "No advance fees", "c3.p": "We never ask for upfront fees for allocations or documents, or for payment to personal accounts.",
      "notice.k": "Fraud notice",
      "notice.p1": "VL M&C's only official domains are <strong>vlmnc.net</strong> and <strong>vlmnc.com</strong>. Our official email is <strong>trade@vlmnc.net</strong>.",
      "notice.p2": "If you receive notice of a change in our bank details, confirm with us directly by phone or WhatsApp before you send any payment.",
      "pr.title": "Presence",
      "pr.lead": "Contracts, documents and settlement are handled directly at our Incheon head office. Sourcing and inspection at origin run through local partner networks.",
      "pl1.t": "Incheon HQ", "pl1.p": "Contracts · documents · settlement · trade finance",
      "pl2.t": "Indonesia", "pl2.p": "Base metals and tin sourcing, on-site inspection",
      "pl3.t": "East Africa", "pl3.p": "Copper scrap sourcing",
      "pl4.t": "China", "pl4.p": "Smelters and industrial buyers",
      "co.title": "VL M&C",
      "co.p1": "VL M&C is a lean, physical commodities trading company.",
      "co.p2": "We trade only where we can verify both the material and the counterparty, and we do not compromise on contract performance.",
      "f.name": "Company", "f.biz": "Business", "f.biz.v": "Physical commodities trading",
      "f.hq": "Head office", "f.hq.v": "Incheon, Republic of Korea",
      "f.lang": "Working languages", "f.lang.v": "Korean · English · Bahasa Indonesia · Chinese",
      "ct.title": "Inquiry",
      "ct.lead": "Send us the commodity, quantity and delivery terms. We will reply with availability and conditions.",
      "ct.email": "Email", "ct.addr": "Address", "ct.addr.v": "7-15, Cheongna Hannae-ro 72beon-gil, Seo-gu, Incheon, Republic of Korea",
      "fm.title": "Inquiry form", "fm.co": "Company", "fm.contact": "Email · phone", "fm.item": "Commodity", "fm.pick": "Select",
      "o.cs": "Copper scrap", "o.cc": "Copper cathode", "o.tin": "Tin ingot", "o.ni": "Nickel", "o.al": "Aluminium · Brass ingot", "o.en": "EN590 diesel", "o.au": "Gold", "o.pv": "Solar PV", "o.other": "Other",
      "fm.qty": "Quantity", "fm.qty.ph": "e.g. 500 MT / month",
      "fm.inco": "Incoterms · destination", "fm.inco.ph": "e.g. CIF Busan",
      "fm.origin": "Origin",
      "fm.msg": "Specification · documents available", "fm.msg.ph": "Grade, assay and the documents you hold (CoA, CoO, etc.).",
      "fm.send": "Send by email",
      "fm.note": "Sending opens your mail app addressed to trade@vlmnc.net.",
      "fm.err": "Please fill in all fields marked *.",
      "fm.subject": "Trade inquiry",
      "ft.blurb": "Verified at origin, delivered on contract.",
      "ft.go": "Explore", "ft.ct": "Contact", "ft.fortune": "2027 Korean New Year Fortune", "ft.top": "Back to top"
    },

    id: {
      "skip": "Langsung ke konten",
      "nav.menu": "Menu",
      "nav.desks": "Desk komoditas",
      "nav.trade": "Cara kami bertransaksi",
      "nav.compliance": "Kepatuhan",
      "nav.presence": "Jaringan",
      "nav.company": "Perusahaan",
      "nav.cta": "Pertanyaan dagang",
      "ny.tag": "Selamat Tahun Baru 2027",
      "ny.text": "Terima kasih telah menempuh perjalanan panjang bersama kami. Di tahun baru ini, kami akan terus menjaga kepercayaan Anda.",
      "hero.eyebrow": "VL M&C · Physical Commodities",
      "hero.title": "Komoditas fisik.<br><em>Diverifikasi di asal, dikirim sesuai kontrak.</em>",
      "hero.lead": "VL M&C adalah perusahaan perdagangan yang berkantor pusat di Incheon. Kami memasok logam dasar, energi, dan logam mulia untuk pembeli industri di Asia.",
      "r.id": "Indonesia", "r.ea": "Afrika Timur", "r.kr": "Korea", "r.cn": "Tiongkok",
      "hero.cta1": "Lihat desk komoditas",
      "hero.cta2": "Kirim pertanyaan",
      "p1.k": "SPESIFIKASI", "p1.t": "Pesanan hanya setelah spesifikasi dikunci",
      "p2.k": "INSPEKSI", "p2.t": "Inspeksi pra-pengapalan oleh lembaga independen",
      "p3.k": "PEMBAYARAN", "p3.t": "Hanya melalui rekening perusahaan",
      "p4.k": "INTEGRITAS", "p4.t": "Tanpa biaya di muka",
      "desks.title": "Desk komoditas",
      "desks.lead": "Setiap komoditas dikelola sebagai desk tersendiri. Spesifikasi, metode inspeksi, dan dasar penyelesaian ditetapkan dalam kontrak sebelum transaksi berjalan.",
      "d1.t": "Logam Dasar", "d1.i1": "Skrap tembaga · Katoda tembaga", "d1.i2": "Timah batangan", "d1.i3": "Nikel", "d1.i4": "Ingot aluminium · Ingot kuningan", "d1.n": "Harga mengacu LME · penyelesaian berdasarkan hasil assay",
      "d2.t": "Energi", "d2.i1": "Solar EN590 (10 ppm)", "d2.n": "FOB · CIF · inspeksi kuantitas dan kualitas di pelabuhan muat",
      "d3.t": "Logam Mulia", "d3.i1": "Emas (doré · batangan)", "d3.n": "Wajib sertifikat assay dan dokumen asal-usul",
      "d4.t": "Pembangkit & Energi Terbarukan", "d4.i1": "PLTS skala utilitas", "d4.n": "Dimulai tahun 2027",
      "desks.other": "Pertanyaan lain: hasil laut, produk sawit, karet alam, dan wood pellet ditinjau per kasus — <a href=\"#contact\">hubungi kami</a>.",
      "trade.title": "Cara kami bertransaksi",
      "trade.lead": "Setiap transaksi mengikuti urutan yang sama. Mitra diverifikasi lebih dulu, dan tidak ada kontrak sebelum spesifikasi dan inspeksi ditetapkan.",
      "s1.t": "Pertanyaan · KYC", "s1.p": "Kami menerima komoditas, jumlah, dan syarat penyerahan, lalu memverifikasi mitra melalui dokumen perusahaan.",
      "s2.t": "Spesifikasi · Penawaran", "s2.p": "Grade dan kadar dikunci; penawaran mencantumkan dasar harga dan syarat penyerahan.",
      "s3.t": "Kontrak · Inspeksi", "s3.p": "Kontrak menyebut lembaga inspeksi dan dasar penyelesaian; inspeksi pra-pengapalan menyusul.",
      "s4.t": "Pembayaran · Penyerahan", "s4.p": "Pembayaran dengan L/C atau T/T antar rekening perusahaan, penyerahan dengan dokumen pengapalan.",
      "t.insp": "Inspeksi", "t.insp.v": "SGS · Intertek · Bureau Veritas, atau sesuai kesepakatan",
      "t.inco": "Incoterms", "t.inco.v": "FOB · CFR · CIF (Incoterms 2020)",
      "t.pay": "Pembayaran", "t.pay.v": "L/C atau T/T · hanya rekening perusahaan",
      "t.docs": "Dokumen", "t.docs.v": "B/L · Sertifikat Analisis · Surat Keterangan Asal · Packing list · Sertifikat inspeksi",
      "comp.title": "Kepatuhan & integritas",
      "comp.lead": "Dalam perdagangan komoditas, kepercayaan lahir dari proses. Kami tidak menjalankan transaksi yang menyimpang dari prinsip berikut.",
      "c1.t": "Kenali mitra (KYC)", "c1.p": "Sebelum kontrak, kami memverifikasi dokumen perusahaan dan pemilik manfaat setiap mitra.",
      "c2.t": "Sanksi", "c2.p": "Kami tidak bertransaksi dengan orang, badan, asal barang, atau kapal yang terkena sanksi.",
      "c3.t": "Tanpa biaya di muka", "c3.p": "Kami tidak pernah meminta biaya di muka untuk alokasi atau dokumen, maupun pembayaran ke rekening pribadi.",
      "notice.k": "Waspada penipuan",
      "notice.p1": "Domain resmi VL M&C hanya <strong>vlmnc.net</strong> dan <strong>vlmnc.com</strong>. Email resmi kami adalah <strong>trade@vlmnc.net</strong>.",
      "notice.p2": "Jika Anda menerima pemberitahuan perubahan rekening bank kami, konfirmasikan langsung kepada kami melalui telepon atau WhatsApp sebelum melakukan pembayaran.",
      "pr.title": "Jaringan",
      "pr.lead": "Kontrak, dokumen, dan penyelesaian ditangani langsung di kantor pusat Incheon. Pengadaan dan inspeksi di lokasi asal dijalankan bersama jaringan mitra lokal.",
      "pl1.t": "Kantor pusat Incheon", "pl1.p": "Kontrak · dokumen · penyelesaian · pembiayaan dagang",
      "pl2.t": "Indonesia", "pl2.p": "Pengadaan logam dasar dan timah, inspeksi di lokasi",
      "pl3.t": "Afrika Timur", "pl3.p": "Pengadaan skrap tembaga",
      "pl4.t": "Tiongkok", "pl4.p": "Smelter dan pembeli industri",
      "co.title": "VL M&C",
      "co.p1": "VL M&C adalah perusahaan perdagangan komoditas fisik yang ramping dan solid.",
      "co.p2": "Kami hanya bertransaksi jika barang dan mitranya dapat kami verifikasi, dan kami tidak berkompromi soal pelaksanaan kontrak.",
      "f.name": "Perusahaan", "f.biz": "Bidang usaha", "f.biz.v": "Perdagangan komoditas fisik",
      "f.hq": "Kantor pusat", "f.hq.v": "Incheon, Republik Korea",
      "f.lang": "Bahasa kerja", "f.lang.v": "Korea · Inggris · Indonesia · Mandarin",
      "ct.title": "Pertanyaan dagang",
      "ct.lead": "Kirimkan komoditas, jumlah, dan syarat penyerahan. Kami akan membalas dengan ketersediaan dan syaratnya.",
      "ct.email": "Email", "ct.addr": "Alamat", "ct.addr.v": "7-15, Cheongna Hannae-ro 72beon-gil, Seo-gu, Incheon, Republik Korea",
      "fm.title": "Formulir pertanyaan", "fm.co": "Perusahaan", "fm.contact": "Email · telepon", "fm.item": "Komoditas", "fm.pick": "Pilih",
      "o.cs": "Skrap tembaga", "o.cc": "Katoda tembaga", "o.tin": "Timah batangan", "o.ni": "Nikel", "o.al": "Ingot aluminium · kuningan", "o.en": "Solar EN590", "o.au": "Emas", "o.pv": "PLTS", "o.other": "Lainnya",
      "fm.qty": "Jumlah", "fm.qty.ph": "mis. 500 MT / bulan",
      "fm.inco": "Incoterms · tujuan", "fm.inco.ph": "mis. CIF Busan",
      "fm.origin": "Asal barang",
      "fm.msg": "Spesifikasi · dokumen tersedia", "fm.msg.ph": "Grade, kadar, dan dokumen yang Anda miliki (CoA, SKA, dll.).",
      "fm.send": "Kirim lewat email",
      "fm.note": "Tombol kirim akan membuka aplikasi email ke trade@vlmnc.net.",
      "fm.err": "Mohon isi semua kolom bertanda *.",
      "fm.subject": "Pertanyaan dagang",
      "ft.blurb": "Diverifikasi di asal, dikirim sesuai kontrak.",
      "ft.go": "Navigasi", "ft.ct": "Kontak", "ft.fortune": "Ramalan Tahun Baru Korea 2027", "ft.top": "Kembali ke atas"
    },

    zh: {
      "skip": "跳至正文",
      "nav.menu": "菜单",
      "nav.desks": "业务品类",
      "nav.trade": "交易方式",
      "nav.compliance": "合规",
      "nav.presence": "网络",
      "nav.company": "公司",
      "nav.cta": "贸易询价",
      "ny.tag": "2027 新年问候",
      "ny.text": "感谢各位合作伙伴一路同行。新的一年，我们将继续以诚信回报您的信任。",
      "hero.eyebrow": "VL M&C · Physical Commodities",
      "hero.title": "实物大宗商品。<br><em>产地核验，按合同交付。</em>",
      "hero.lead": "VL M&C 是总部位于韩国仁川的贸易公司，为亚洲工业买家采购供应基本金属、能源及贵金属。",
      "r.id": "印度尼西亚", "r.ea": "东非", "r.kr": "韩国", "r.cn": "中国",
      "hero.cta1": "查看业务品类",
      "hero.cta2": "提交询价",
      "p1.k": "规格", "p1.t": "规格确定后方可下单",
      "p2.k": "检验", "p2.t": "独立机构装运前检验",
      "p3.k": "付款", "p3.t": "仅限公司账户收付",
      "p4.k": "诚信", "p4.t": "绝不预收任何费用",
      "desks.title": "业务品类",
      "desks.lead": "各品类独立运作。每笔交易均先在合同中确定规格、检验方式和结算依据，然后执行。",
      "d1.t": "基本金属", "d1.i1": "废铜 · 阴极铜", "d1.i2": "锡锭", "d1.i3": "镍", "d1.i4": "铝锭 · 黄铜锭", "d1.n": "参照 LME 定价 · 按化验结果结算",
      "d2.t": "能源", "d2.i1": "EN590 柴油（10 ppm）", "d2.n": "FOB · CIF · 装货港数量与质量检验",
      "d3.t": "贵金属", "d3.i1": "黄金（合质金 · 金条）", "d3.n": "须提供化验证书及来源证明文件",
      "d4.t": "电力与可再生能源", "d4.i1": "大型光伏电站", "d4.n": "2027 年启动",
      "desks.other": "其他品类：水产品、棕榈产品、天然橡胶及木颗粒可个案评估——请<a href=\"#contact\">联系我们</a>。",
      "trade.title": "交易方式",
      "trade.lead": "所有交易遵循同一流程：先核实交易方；规格与检验方式确定之前，不签署合同。",
      "s1.t": "询价 · 尽职调查", "s1.p": "接收品类、数量和交货条件，并以公司文件核实交易方。",
      "s2.t": "规格 · 报价", "s2.p": "锁定品级与成分，报价中明确定价基准和交货条件。",
      "s3.t": "合同 · 检验", "s3.p": "合同中写明检验机构与结算依据，随后进行装运前检验。",
      "s4.t": "付款 · 交付", "s4.p": "以信用证或电汇在公司账户之间结算，凭装运单据交付。",
      "t.insp": "检验", "t.insp.v": "SGS · Intertek · Bureau Veritas，或双方约定机构",
      "t.inco": "贸易术语", "t.inco.v": "FOB · CFR · CIF（Incoterms 2020）",
      "t.pay": "付款", "t.pay.v": "L/C 或 T/T · 仅限公司账户",
      "t.docs": "单据", "t.docs.v": "提单 · 化验证书 · 原产地证 · 装箱单 · 检验证书",
      "comp.title": "合规与诚信",
      "comp.lead": "大宗商品交易的信任来自流程。凡不符合以下原则的交易，我们一概不做。",
      "c1.t": "了解交易方（KYC）", "c1.p": "签约前核实每一交易方的公司文件及最终受益人。",
      "c2.t": "制裁合规", "c2.p": "不与受制裁的个人、实体、原产地或船舶交易。",
      "c3.t": "不收预付费用", "c3.p": "我们绝不以配额或出具文件为由收取预付费用，也不要求汇入个人账户。",
      "notice.k": "防骗提示",
      "notice.p1": "VL M&C 的官方域名仅有 <strong>vlmnc.net</strong> 和 <strong>vlmnc.com</strong>，官方邮箱为 <strong>trade@vlmnc.net</strong>。",
      "notice.p2": "如收到我方银行账户变更的通知，请在付款前通过电话或 WhatsApp 直接向我们确认。",
      "pr.title": "业务网络",
      "pr.lead": "合同、单据与结算由仁川总部直接处理；产地采购与检验由各地合作伙伴网络执行。",
      "pl1.t": "仁川总部", "pl1.p": "合同 · 单据 · 结算 · 贸易融资",
      "pl2.t": "印度尼西亚", "pl2.p": "基本金属与锡采购、现场检验",
      "pl3.t": "东非", "pl3.p": "废铜采购",
      "pl4.t": "中国", "pl4.p": "冶炼厂与工业买家",
      "co.title": "VL M&C",
      "co.p1": "VL M&C 是一家精干务实的实物大宗商品贸易公司。",
      "co.p2": "我们只做能够核实货物与交易方的交易，在合同履约上绝不妥协。",
      "f.name": "公司名称", "f.biz": "业务", "f.biz.v": "实物大宗商品贸易",
      "f.hq": "总部", "f.hq.v": "韩国仁川",
      "f.lang": "工作语言", "f.lang.v": "韩语 · 英语 · 印尼语 · 中文",
      "ct.title": "贸易询价",
      "ct.lead": "请发送品类、数量和交货条件，我们将回复可供情况与条件。",
      "ct.email": "邮箱", "ct.addr": "地址", "ct.addr.v": "7-15, Cheongna Hannae-ro 72beon-gil, Seo-gu, Incheon, Republic of Korea",
      "fm.title": "询价表", "fm.co": "公司名称", "fm.contact": "邮箱 · 电话", "fm.item": "品类", "fm.pick": "请选择",
      "o.cs": "废铜", "o.cc": "阴极铜", "o.tin": "锡锭", "o.ni": "镍", "o.al": "铝锭 · 黄铜锭", "o.en": "EN590 柴油", "o.au": "黄金", "o.pv": "光伏电站", "o.other": "其他",
      "fm.qty": "数量", "fm.qty.ph": "例：每月 500 吨",
      "fm.inco": "贸易术语 · 目的地", "fm.inco.ph": "例：CIF 釜山",
      "fm.origin": "原产地",
      "fm.msg": "规格 · 现有单据", "fm.msg.ph": "请填写品级、成分及现有单据（化验证书、原产地证等）。",
      "fm.send": "通过邮件发送",
      "fm.note": "点击发送将打开邮件应用，收件人为 trade@vlmnc.net。",
      "fm.err": "请填写所有带 * 的项目。",
      "fm.subject": "贸易询价",
      "ft.blurb": "产地核验，按合同交付。",
      "ft.go": "快速链接", "ft.ct": "联系方式", "ft.fortune": "2027 韩国新年运势", "ft.top": "返回顶部"
    }
  };

  /* Extra strings registered by sub-pages (e.g. /partners) */
  if (window.VL_EXTRA) {
    LANGS.forEach(function (l) {
      var x = window.VL_EXTRA[l] || {};
      for (var k in x) { if (Object.prototype.hasOwnProperty.call(x, k)) T[l][k] = x[k]; }
    });
  }

  function store(key, val) {
    try {
      if (val === undefined) return window.localStorage.getItem(key);
      window.localStorage.setItem(key, val);
    } catch (e) { return null; }
    return null;
  }

  function detect() {
    var q = new URLSearchParams(window.location.search).get("lang");
    if (q && LANGS.indexOf(q) !== -1) return q;
    var s = store(LANG_KEY);
    if (s && LANGS.indexOf(s) !== -1) return s;
    var n = (navigator.language || "ko").toLowerCase();
    if (n.indexOf("ko") === 0) return "ko";
    if (n.indexOf("id") === 0 || n.indexOf("ms") === 0) return "id";
    if (n.indexOf("zh") === 0) return "zh";
    return "en";
  }

  var current = "ko";

  function t(key) {
    return (T[current] && T[current][key]) || T.en[key] || T.ko[key] || "";
  }

  function apply(lang) {
    current = lang;
    document.documentElement.lang = HTML_LANG[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (v) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n-html"));
      if (v) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n-ph"));
      if (v) el.setAttribute("placeholder", v);
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
    var canon = document.getElementById("canonicalLink");
    if (canon) {
      var base = canon.getAttribute("data-base") || canon.getAttribute("href").split("?")[0];
      canon.setAttribute("data-base", base);
      canon.setAttribute("href", lang === "ko" ? base : base + "?lang=" + lang);
    }
  }

  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      var l = b.getAttribute("data-lang");
      apply(l);
      store(LANG_KEY, l);
      try {
        var u = new URL(window.location.href);
        u.searchParams.set("lang", l);
        window.history.replaceState(null, "", u.toString());
      } catch (e) { /* ignore */ }
    });
  });

  /* Header */
  var hdr = document.getElementById("hdr");
  function syncHdr() {
    if (!hdr) return;
    var solid = window.scrollY > 40 || document.body.classList.contains("solid-hdr");
    hdr.classList.toggle("is-solid", solid);
  }
  window.addEventListener("scroll", syncHdr, { passive: true });
  syncHdr();

  /* Mobile menu */
  var btn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open && hdr) hdr.classList.add("is-solid");
      else syncHdr();
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Inquiry form → mail app */
  var form = document.getElementById("inq");
  var note = document.getElementById("fmNote");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = form.elements;
      var need = ["company", "contact", "item", "qty", "inco", "origin"];
      var missing = need.filter(function (n) { return !String(f[n].value || "").trim(); });
      if (missing.length) {
        if (note) { note.textContent = t("fm.err"); note.classList.add("is-err"); }
        f[missing[0]].focus();
        return;
      }
      if (note) { note.textContent = t("fm.note"); note.classList.remove("is-err"); }
      var lines = [
        t("fm.co") + ": " + f.company.value.trim(),
        t("fm.contact") + ": " + f.contact.value.trim(),
        t("fm.item") + ": " + f.item.value,
        t("fm.qty") + ": " + f.qty.value.trim(),
        t("fm.inco") + ": " + f.inco.value.trim(),
        t("fm.origin") + ": " + f.origin.value.trim(),
        "",
        t("fm.msg") + ":",
        f.msg.value.trim()
      ];
      var subject = "[VL M&C] " + t("fm.subject") + " — " + f.item.value + " / " + f.company.value.trim();
      window.location.href = "mailto:" + MAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
    });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());

  apply(detect());
})();
