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
      "ny.text": "한 해 동안 보내주신 신뢰에 감사드립니다. 2027년에도 계약대로 인도하겠습니다.",
      "hero.eyebrow": "VL M&C · Physical Commodities",
      "hero.title": "실물 원자재.<br><em>산지에서 검증하고,<br>계약대로 인도합니다.</em>",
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
      "voy.voyt": "산지에서 인도까지", "voy.stept": "계약 순서", "voy.v1": "산지", "voy.v1p": "공급사의 법인 서류와 채굴·수출 허가를 확인합니다.", "voy.v2": "검수", "voy.v2p": "합의한 검사기관이 선적 전에 수량과 성분을 검사합니다.", "voy.v3": "선적", "voy.v3p": "계약한 인도조건으로 싣고, 선적 서류를 갖춥니다.", "voy.v4": "인도", "voy.v4p": "법인 계좌 간 결제와 선적 서류로 인도를 마칩니다.",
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
      "co.motto": "신대륙을 찾듯, 자원을 찾아 나섭니다.",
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
      "fm.send": "문의 보내기",
      "fm.note": "보내기를 누르면 trade@vlmnc.net으로 바로 전송됩니다.",
      "fm.err": "* 표시 항목을 모두 채워 주세요.",
      "fm.subject": "거래 문의",
      "ft.blurb": "산지에서 검증하고, 계약대로 인도합니다.",
      "ft.go": "바로가기", "ft.ct": "연락처", "ft.fortune": "2027 신년운세", "ft.top": "맨 위로",
      "d1.i1": "구리 스크랩",
      "d1.s1": "Millberry · Berry/Candy · Birch/Cliff (ISRI)",
      "d1.i5": "구리 캐소드",
      "d1.s5": "LME Grade A · Cu ≥ 99.99%",
      "d1.i2": "주석 괴",
      "d1.s2": "Sn ≥ 99.9%",
      "d1.i3": "니켈",
      "d1.s3": "Ni ≥ 99.8%",
      "d1.i4": "알루미늄 잉곳",
      "d1.s4": "P1020A · Al ≥ 99.7%",
      "d1.i6": "황동 괴",
      "d1.s6": "성분 분석표 기준",
      "d2.i1": "EN590 경유",
      "d2.s1": "EN 590 · 황 10ppm",
      "d2.i2": "인도",
      "d2.s2": "FOB · CIF",
      "d2.i3": "검사",
      "d2.s3": "선적항 수량·품질 검사",
      "d3.i1": "금 바",
      "d3.s1": "Au 99.99%",
      "d3.i2": "금 도어",
      "d3.s2": "정련소 분석 후 정산",
      "d3.i3": "필수 서류",
      "d3.s3": "수출 허가 · 원산지 · 분석 성적서",
      "d4.i1": "유틸리티급 태양광",
      "d4.s1": "MW급 발전소",
      "d4.i2": "사업 구조",
      "d4.s2": "전력구매계약(PPA) 기반",
      "d4.i3": "역할",
      "d4.s3": "사업 개발 · EPC 파트너 연계",
      "sb.title": "공급사 · 구매사",
      "sb.lead": "산지의 공급사와 중국·한국의 구매사 사이에서 계약·검사·결제를 한 흐름으로 묶습니다. 양쪽에 요청하는 것과 드리는 것은 처음부터 분명히 합니다.",
      "sb.need": "요청하는 것",
      "sb.give": "드리는 것",
      "sb.s.k": "공급사 · 산지",
      "sb.s.t": "공급사에게",
      "sb.s.n1": "법인 서류와 광업·수출 허가",
      "sb.s.n2": "최근 분석 성적서와 화물 사진·영상",
      "sb.s.n3": "월 공급 가능량과 선적항",
      "sb.s.n4": "독립 검사기관의 선적 전 검사 수용",
      "sb.s.g1": "LME 기준가 연동 단가",
      "sb.s.g2": "확인된 구매처와 반복 물량",
      "sb.s.g3": "신용장 또는 법인 간 송금 결제",
      "sb.s.g4": "계약·선적 서류 작성 지원",
      "sb.b.k": "구매사 · 제련소",
      "sb.b.t": "구매사에게",
      "sb.b.n1": "법인 서류와 수입 자격",
      "sb.b.n2": "구매 수량·사양·인도조건",
      "sb.b.n3": "결제 방식과 신용장 개설 은행",
      "sb.b.g1": "선적항 독립 검사 성적서",
      "sb.b.g2": "중국·한국 주요 항만 CIF 인도",
      "sb.b.g3": "원산지·수출 서류 일체",
      "sb.b.g4": "사양 불일치 시 계약상 정산 기준",
      "map.cap": "주요 해상 경로: 동아프리카 · 인도네시아 → 중국 · 한국",
      "nav.docs": "자료",
      "g.cs": "구리 스크랩",
      "g.br": "황동 괴",
      "g.al": "알루미늄 잉곳",
      "g.tin": "주석 괴",
      "g.ni": "니켈 바",
      "g.en": "EN590 저장 터미널",
      "g.au": "금 바",
      "g.wh": "창고 · 선적 전 검수",
      "doc.title": "자료",
      "doc.lead": "품목별 판매 제안서를 영문·중문·국문으로 바로 내려받을 수 있습니다. 가격 조건이 담긴 전체 제안서와 회사 소개서는 거래 상대를 확인한 뒤 보내 드립니다.",
      "doc.tin.t": "인도네시아산 주석 괴 공급 안내",
      "doc.tin.p": "Grade A·B, LME 주석 기준, 수출 요건과 거래 절차",
      "doc.al.t": "인도네시아산 1차 알루미늄 잉곳 공급 안내",
      "doc.al.p": "GB/T 1196 Al99.70, LME + 등급 프리미엄, FOB 인도네시아",
      "doc.pv.t": "태양광 발전소 구성 해설서",
      "doc.pv.p": "50 MW 표준 블록을 예로 든 설비 구성과 사업 검토 수치 해설",
      "doc.req.k": "요청 시 제공",
      "doc.req.t": "회사 소개서 · 자원무역 브리핑",
      "doc.req.p": "회사 소개서(9p)와 자원무역 브리핑(7p)은 문의 양식으로 요청해 주십시오.",
      "doc.req.a1": "회사 소개서 요청",
      "doc.req.a2": "브리핑 요청",
      "o.prof": "회사 소개서 요청",
      "o.brief": "자원무역 브리핑 요청",
      "fm.req.note": "요청하실 자료를 선택해 두었습니다. 회사명과 연락처를 적어 주세요.",
      "fm.copied": "내용을 복사했습니다. trade@vlmnc.net 또는 WhatsApp으로 보내 주십시오.",
      "fm.copy": "내용 복사",
      "fm.mailapp": "메일 앱으로 보내기",
      "fm.fail": "전송하지 못했습니다. 아래 버튼으로 메일 앱에서 보내거나 내용을 복사해 trade@vlmnc.net 또는 WhatsApp으로 보내 주십시오.",
      "fm.ok": "문의가 접수되었습니다. 확인 후 회신드리겠습니다.",
      "fm.sending": "보내는 중입니다…",
      "doc.au.p": "정련소 분석 기준 정산, 면허·수출허가 확인, 은행 송금만",
      "doc.au": "금 도레바 (동아프리카)",
      "doc.al": "인도네시아산 1차 알루미늄 잉곳 (A7)",
      "doc.tin": "인도네시아산 주석 괴",
      "doc.cu.p": "탄자니아·인도네시아산, Cu 99.70% 이상, CIF 부산",
      "doc.cu": "구리 와이어 스크랩 (밀베리)",
      "doc.kind": "판매 제안서 · PDF 3p"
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
      "ny.text": "Thank you to our partners for a year of trust. In 2027, we will continue to deliver on contract.",
      "hero.eyebrow": "VL M&C · Physical Commodities",
      "hero.title": "Physical commodities.<br><em>Verified at origin,<br>delivered on contract.</em>",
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
      "voy.voyt": "From origin to delivery", "voy.stept": "Contract sequence", "voy.v1": "Origin", "voy.v1p": "We check the supplier's corporate documents and its mining and export licences.", "voy.v2": "Inspection", "voy.v2p": "The agreed inspector checks quantity and assay before shipment.", "voy.v3": "Loading", "voy.v3p": "Cargo is loaded on the contracted delivery terms, with shipping documents in order.", "voy.v4": "Delivery", "voy.v4p": "Company-to-company payment and shipping documents complete the delivery.",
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
      "co.motto": "As explorers once sought new worlds, we set out to find resources.",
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
      "fm.send": "Send inquiry",
      "fm.note": "Your inquiry is sent directly to trade@vlmnc.net.",
      "fm.err": "Please fill in all fields marked *.",
      "fm.subject": "Trade inquiry",
      "ft.blurb": "Verified at origin, delivered on contract.",
      "ft.go": "Explore", "ft.ct": "Contact", "ft.fortune": "2027 Korean New Year Fortune", "ft.top": "Back to top",
      "d1.i1": "Copper scrap",
      "d1.s1": "Millberry · Berry/Candy · Birch/Cliff (ISRI)",
      "d1.i5": "Copper cathode",
      "d1.s5": "LME Grade A · Cu ≥ 99.99%",
      "d1.i2": "Tin ingot",
      "d1.s2": "Sn ≥ 99.9%",
      "d1.i3": "Nickel",
      "d1.s3": "Ni ≥ 99.8%",
      "d1.i4": "Aluminium ingot",
      "d1.s4": "P1020A · Al ≥ 99.7%",
      "d1.i6": "Brass ingot",
      "d1.s6": "Per assay sheet",
      "d2.i1": "EN590 diesel",
      "d2.s1": "EN 590 · 10 ppm sulphur",
      "d2.i2": "Delivery",
      "d2.s2": "FOB · CIF",
      "d2.i3": "Inspection",
      "d2.s3": "Quantity and quality at load port",
      "d3.i1": "Gold bars",
      "d3.s1": "Au 99.99%",
      "d3.i2": "Gold doré",
      "d3.s2": "Settled on refinery assay",
      "d3.i3": "Required documents",
      "d3.s3": "Export permit · origin · assay certificate",
      "d4.i1": "Utility-scale solar",
      "d4.s1": "MW-class plants",
      "d4.i2": "Structure",
      "d4.s2": "Power purchase agreement (PPA)",
      "d4.i3": "Our role",
      "d4.s3": "Project development · EPC partners",
      "sb.title": "Sellers & buyers",
      "sb.lead": "We tie contract, inspection and payment into one flow between producers at origin and buyers in China and Korea. What we ask of each side, and what we give, is clear from the start.",
      "sb.need": "What we ask",
      "sb.give": "What we provide",
      "sb.s.k": "Sellers · origin",
      "sb.s.t": "For sellers",
      "sb.s.n1": "Corporate documents, mining and export licences",
      "sb.s.n2": "Recent assay certificate, cargo photos and video",
      "sb.s.n3": "Monthly volume available and load port",
      "sb.s.n4": "Acceptance of independent pre-shipment inspection",
      "sb.s.g1": "LME-referenced pricing",
      "sb.s.g2": "Verified buyers and repeat volume",
      "sb.s.g3": "Payment by L/C or company-to-company T/T",
      "sb.s.g4": "Support with contract and shipping documents",
      "sb.b.k": "Buyers · smelters",
      "sb.b.t": "For buyers",
      "sb.b.n1": "Corporate documents and import eligibility",
      "sb.b.n2": "Quantity, specification and delivery terms",
      "sb.b.n3": "Payment method and L/C issuing bank",
      "sb.b.g1": "Independent inspection certificate at load port",
      "sb.b.g2": "CIF delivery to main ports in China and Korea",
      "sb.b.g3": "Full origin and export documents",
      "sb.b.g4": "Contractual settlement basis for off-spec cargo",
      "map.cap": "Main sea lanes: East Africa · Indonesia → China · Korea",
      "nav.docs": "Documents",
      "g.cs": "Copper scrap",
      "g.br": "Brass ingot",
      "g.al": "Aluminium ingot",
      "g.tin": "Tin ingot",
      "g.ni": "Nickel bar",
      "g.en": "EN590 storage terminal",
      "g.au": "Gold bars",
      "g.wh": "Warehouse · pre-shipment check",
      "doc.title": "Documents",
      "doc.lead": "Sales proposals for each commodity can be downloaded now in English, Chinese and Korean. The full proposal with price terms and the company profile are sent once the counterparty is verified.",
      "doc.tin.t": "Indonesian tin ingot",
      "doc.tin.p": "Grades A and B, LME Tin basis, export rules and process",
      "doc.al.t": "Indonesian primary aluminium ingot",
      "doc.al.p": "GB/T 1196 Al99.70, LME plus grade premium, FOB Indonesia",
      "doc.pv.t": "Solar PV plant guide",
      "doc.pv.p": "Plant components and project-review figures, using a 50 MW standard block (Korean)",
      "doc.req.k": "On request",
      "doc.req.t": "Company profile · Trade briefing",
      "doc.req.p": "Request the company profile (9 pages) and trade briefing (7 pages) through the inquiry form.",
      "doc.req.a1": "Request profile",
      "doc.req.a2": "Request briefing",
      "o.prof": "Company profile request",
      "o.brief": "Trade briefing request",
      "fm.req.note": "We have selected the document for you. Please add your company and contact details.",
      "fm.copied": "Copied. Please send it to trade@vlmnc.net or by WhatsApp.",
      "fm.copy": "Copy inquiry",
      "fm.mailapp": "Open in mail app",
      "fm.fail": "We could not send your inquiry. Use the buttons below to send it from your mail app, or copy it to trade@vlmnc.net or WhatsApp.",
      "fm.ok": "Thank you. Your inquiry has been received and we will reply after review.",
      "fm.sending": "Sending…",
      "doc.au.p": "Settled on refinery assay, licences verified, bank transfer only",
      "doc.au": "Gold doré (East Africa)",
      "doc.al": "Indonesian primary aluminium ingot (A7)",
      "doc.tin": "Indonesian tin ingot",
      "doc.cu.p": "Tanzanian and Indonesian origin, Cu 99.70% min, CIF Busan",
      "doc.cu": "Copper wire scrap (Millberry)",
      "doc.kind": "Sales proposal · PDF 3p"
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
      "ny.text": "Terima kasih kepada mitra kami atas kepercayaan sepanjang tahun ini. Pada 2027, kami akan terus mengirim sesuai kontrak.",
      "hero.eyebrow": "VL M&C · Physical Commodities",
      "hero.title": "Komoditas fisik.<br><em>Diverifikasi di asal,<br>dikirim sesuai kontrak.</em>",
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
      "voy.voyt": "Dari asal hingga penyerahan", "voy.stept": "Urutan kontrak", "voy.v1": "Asal", "voy.v1p": "Kami memeriksa dokumen perusahaan pemasok serta izin tambang dan ekspornya.", "voy.v2": "Inspeksi", "voy.v2p": "Lembaga inspeksi yang disepakati memeriksa jumlah dan kadar sebelum pengapalan.", "voy.v3": "Pengapalan", "voy.v3p": "Kargo dimuat sesuai syarat penyerahan dalam kontrak, dengan dokumen pengapalan lengkap.", "voy.v4": "Penyerahan", "voy.v4p": "Pembayaran antar rekening perusahaan dan dokumen pengapalan menuntaskan penyerahan.",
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
      "co.motto": "Seperti penjelajah yang mencari dunia baru, kami berangkat mencari sumber daya.",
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
      "fm.send": "Kirim pertanyaan",
      "fm.note": "Pertanyaan Anda dikirim langsung ke trade@vlmnc.net.",
      "fm.err": "Mohon isi semua kolom bertanda *.",
      "fm.subject": "Pertanyaan dagang",
      "ft.blurb": "Diverifikasi di asal, dikirim sesuai kontrak.",
      "ft.go": "Navigasi", "ft.ct": "Kontak", "ft.fortune": "Ramalan Tahun Baru Korea 2027", "ft.top": "Kembali ke atas",
      "d1.i1": "Skrap tembaga",
      "d1.s1": "Millberry · Berry/Candy · Birch/Cliff (ISRI)",
      "d1.i5": "Katoda tembaga",
      "d1.s5": "LME Grade A · Cu ≥ 99,99%",
      "d1.i2": "Timah batangan",
      "d1.s2": "Sn ≥ 99,9%",
      "d1.i3": "Nikel",
      "d1.s3": "Ni ≥ 99,8%",
      "d1.i4": "Ingot aluminium",
      "d1.s4": "P1020A · Al ≥ 99,7%",
      "d1.i6": "Ingot kuningan",
      "d1.s6": "Sesuai lembar assay",
      "d2.i1": "Solar EN590",
      "d2.s1": "EN 590 · sulfur 10 ppm",
      "d2.i2": "Penyerahan",
      "d2.s2": "FOB · CIF",
      "d2.i3": "Inspeksi",
      "d2.s3": "Kuantitas dan kualitas di pelabuhan muat",
      "d3.i1": "Emas batangan",
      "d3.s1": "Au 99,99%",
      "d3.i2": "Emas doré",
      "d3.s2": "Diselesaikan berdasarkan assay kilang",
      "d3.i3": "Dokumen wajib",
      "d3.s3": "Izin ekspor · asal · sertifikat assay",
      "d4.i1": "PLTS skala utilitas",
      "d4.s1": "Pembangkit kelas MW",
      "d4.i2": "Struktur",
      "d4.s2": "Berbasis perjanjian jual beli listrik (PPA)",
      "d4.i3": "Peran kami",
      "d4.s3": "Pengembangan proyek · mitra EPC",
      "sb.title": "Penjual & pembeli",
      "sb.lead": "Kami menyatukan kontrak, inspeksi, dan pembayaran dalam satu alur antara produsen di lokasi asal dan pembeli di Tiongkok dan Korea. Apa yang kami minta dan berikan kepada tiap pihak jelas sejak awal.",
      "sb.need": "Yang kami minta",
      "sb.give": "Yang kami berikan",
      "sb.s.k": "Penjual · lokasi asal",
      "sb.s.t": "Untuk penjual",
      "sb.s.n1": "Dokumen perusahaan, izin tambang dan ekspor",
      "sb.s.n2": "Sertifikat assay terbaru, foto dan video kargo",
      "sb.s.n3": "Volume bulanan dan pelabuhan muat",
      "sb.s.n4": "Bersedia diinspeksi independen sebelum pengapalan",
      "sb.s.g1": "Harga mengacu LME",
      "sb.s.g2": "Pembeli terverifikasi dan volume berulang",
      "sb.s.g3": "Pembayaran L/C atau T/T antar perusahaan",
      "sb.s.g4": "Bantuan dokumen kontrak dan pengapalan",
      "sb.b.k": "Pembeli · smelter",
      "sb.b.t": "Untuk pembeli",
      "sb.b.n1": "Dokumen perusahaan dan izin impor",
      "sb.b.n2": "Jumlah, spesifikasi, dan syarat penyerahan",
      "sb.b.n3": "Metode pembayaran dan bank penerbit L/C",
      "sb.b.g1": "Sertifikat inspeksi independen di pelabuhan muat",
      "sb.b.g2": "Penyerahan CIF ke pelabuhan utama Tiongkok dan Korea",
      "sb.b.g3": "Dokumen asal dan ekspor lengkap",
      "sb.b.g4": "Dasar penyelesaian kontrak bila spesifikasi tidak sesuai",
      "map.cap": "Jalur laut utama: Afrika Timur · Indonesia → Tiongkok · Korea",
      "nav.docs": "Dokumen",
      "g.cs": "Skrap tembaga",
      "g.br": "Ingot kuningan",
      "g.al": "Ingot aluminium",
      "g.tin": "Timah batangan",
      "g.ni": "Batangan nikel",
      "g.en": "Terminal penyimpanan EN590",
      "g.au": "Emas batangan",
      "g.wh": "Gudang · pemeriksaan pra-pengapalan",
      "doc.title": "Dokumen",
      "doc.lead": "Proposal penjualan per komoditas dapat diunduh langsung dalam bahasa Inggris, Mandarin, dan Korea. Proposal lengkap dengan syarat harga dan profil perusahaan dikirim setelah mitra diverifikasi.",
      "doc.tin.t": "Timah batangan Indonesia",
      "doc.tin.p": "Grade A dan B, acuan LME Tin, aturan ekspor dan proses",
      "doc.al.t": "Ingot aluminium primer Indonesia",
      "doc.al.p": "GB/T 1196 Al99.70, LME plus premi grade, FOB Indonesia",
      "doc.pv.t": "Panduan pembangkit listrik tenaga surya",
      "doc.pv.p": "Komponen pembangkit dan angka kajian proyek dengan contoh blok standar 50 MW (bahasa Korea)",
      "doc.req.k": "Atas permintaan",
      "doc.req.t": "Profil perusahaan · Briefing perdagangan",
      "doc.req.p": "Minta profil perusahaan (9 halaman) dan briefing perdagangan (7 halaman) melalui formulir pertanyaan.",
      "doc.req.a1": "Minta profil",
      "doc.req.a2": "Minta briefing",
      "o.prof": "Permintaan profil perusahaan",
      "o.brief": "Permintaan briefing perdagangan",
      "fm.req.note": "Dokumen sudah kami pilihkan. Silakan isi nama perusahaan dan kontak Anda.",
      "fm.copied": "Sudah disalin. Silakan kirim ke trade@vlmnc.net atau WhatsApp.",
      "fm.copy": "Salin pertanyaan",
      "fm.mailapp": "Buka di aplikasi email",
      "fm.fail": "Pertanyaan tidak dapat dikirim. Gunakan tombol di bawah untuk mengirim lewat aplikasi email, atau salin dan kirim ke trade@vlmnc.net atau WhatsApp.",
      "fm.ok": "Terima kasih. Pertanyaan Anda telah kami terima dan akan kami balas setelah ditinjau.",
      "fm.sending": "Mengirim…",
      "doc.au.p": "Berdasarkan assay kilang, izin diverifikasi, hanya transfer bank",
      "doc.au": "Emas doré (Afrika Timur)",
      "doc.al": "Ingot aluminium primer Indonesia (A7)",
      "doc.tin": "Timah batangan Indonesia",
      "doc.cu.p": "Asal Tanzania dan Indonesia, Cu min. 99,70%, CIF Busan",
      "doc.cu": "Skrap kawat tembaga (Millberry)",
      "doc.kind": "Proposal penjualan · PDF 3 hlm"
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
      "ny.text": "感谢各位合作伙伴一年来的信任。2027年，我们将继续按合同交付。",
      "hero.eyebrow": "VL M&C · Physical Commodities",
      "hero.title": "实物大宗商品。<br><em>产地核验，<br>按合同交付。</em>",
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
      "voy.voyt": "从产地到交付", "voy.stept": "合同流程", "voy.v1": "产地", "voy.v1p": "核实供应商的公司文件以及采矿和出口许可。", "voy.v2": "检验", "voy.v2p": "由约定的检验机构在装运前检验数量与成分。", "voy.v3": "装运", "voy.v3p": "按合同约定的交货条件装船，并备齐装运单据。", "voy.v4": "交付", "voy.v4p": "以公司账户间付款和装运单据完成交付。",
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
      "co.motto": "如同寻找新大陆，我们出发寻找资源。",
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
      "fm.send": "提交询价",
      "fm.note": "点击提交后，询价将直接发送至 trade@vlmnc.net。",
      "fm.err": "请填写所有带 * 的项目。",
      "fm.subject": "贸易询价",
      "ft.blurb": "产地核验，按合同交付。",
      "ft.go": "快速链接", "ft.ct": "联系方式", "ft.fortune": "2027 韩国新年运势", "ft.top": "返回顶部",
      "d1.i1": "废铜",
      "d1.s1": "Millberry · Berry/Candy · Birch/Cliff（ISRI）",
      "d1.i5": "阴极铜",
      "d1.s5": "LME A 级 · Cu ≥ 99.99%",
      "d1.i2": "锡锭",
      "d1.s2": "Sn ≥ 99.9%",
      "d1.i3": "镍",
      "d1.s3": "Ni ≥ 99.8%",
      "d1.i4": "铝锭",
      "d1.s4": "P1020A · Al ≥ 99.7%",
      "d1.i6": "黄铜锭",
      "d1.s6": "以化验单为准",
      "d2.i1": "EN590 柴油",
      "d2.s1": "EN 590 · 硫含量 10 ppm",
      "d2.i2": "交货",
      "d2.s2": "FOB · CIF",
      "d2.i3": "检验",
      "d2.s3": "装货港数量与质量检验",
      "d3.i1": "金条",
      "d3.s1": "Au 99.99%",
      "d3.i2": "合质金",
      "d3.s2": "以精炼厂化验结算",
      "d3.i3": "必备单据",
      "d3.s3": "出口许可 · 原产地 · 化验证书",
      "d4.i1": "大型光伏电站",
      "d4.s1": "兆瓦级电站",
      "d4.i2": "项目结构",
      "d4.s2": "基于购电协议（PPA）",
      "d4.i3": "我方角色",
      "d4.s3": "项目开发 · 对接 EPC 伙伴",
      "sb.title": "供应方与采购方",
      "sb.lead": "我们在产地供应方与中韩采购方之间，把合同、检验与付款串成一条流程。对双方的要求与承诺，从一开始就说清楚。",
      "sb.need": "我方要求",
      "sb.give": "我方提供",
      "sb.s.k": "供应方 · 产地",
      "sb.s.t": "致供应方",
      "sb.s.n1": "公司文件及采矿、出口许可",
      "sb.s.n2": "近期化验证书及货物照片、视频",
      "sb.s.n3": "每月可供量及装货港",
      "sb.s.n4": "接受独立机构装运前检验",
      "sb.s.g1": "参照 LME 定价",
      "sb.s.g2": "经核实的买家与持续订单",
      "sb.s.g3": "信用证或公司间电汇付款",
      "sb.s.g4": "协助准备合同与装运单据",
      "sb.b.k": "采购方 · 冶炼厂",
      "sb.b.t": "致采购方",
      "sb.b.n1": "公司文件及进口资质",
      "sb.b.n2": "采购数量、规格与交货条件",
      "sb.b.n3": "付款方式及信用证开证行",
      "sb.b.g1": "装货港独立检验证书",
      "sb.b.g2": "CIF 交付至中韩主要港口",
      "sb.b.g3": "全套原产地与出口单据",
      "sb.b.g4": "规格不符时按合同结算",
      "map.cap": "主要海运航线：东非 · 印度尼西亚 → 中国 · 韩国",
      "nav.docs": "资料",
      "g.cs": "废铜",
      "g.br": "黄铜锭",
      "g.al": "铝锭",
      "g.tin": "锡锭",
      "g.ni": "镍条",
      "g.en": "EN590 储油码头",
      "g.au": "金条",
      "g.wh": "仓库 · 装运前查验",
      "doc.title": "资料下载",
      "doc.lead": "各品类销售提案可直接下载英文、中文和韩文版本。含价格条款的完整提案及公司简介，在核实交易方后提供。",
      "doc.tin.t": "印度尼西亚锡锭供应简介",
      "doc.tin.p": "A 级与 B 级，LME 锡价基准，出口要求与流程",
      "doc.al.t": "印度尼西亚原铝锭供应简介",
      "doc.al.p": "GB/T 1196 Al99.70，LME 加品级升水，FOB 印度尼西亚",
      "doc.pv.t": "光伏电站构成说明",
      "doc.pv.p": "以 50 MW 标准单元为例，说明设备构成与项目评估数据（韩文）",
      "doc.req.k": "按需提供",
      "doc.req.t": "公司简介 · 贸易简报",
      "doc.req.p": "公司简介（9 页）与贸易简报（7 页）请通过询价表索取。",
      "doc.req.a1": "索取公司简介",
      "doc.req.a2": "索取简报",
      "o.prof": "索取公司简介",
      "o.brief": "索取贸易简报",
      "fm.req.note": "已为您选好所需资料，请填写公司名称与联系方式。",
      "fm.copied": "已复制，请发送至 trade@vlmnc.net 或 WhatsApp。",
      "fm.copy": "复制询价内容",
      "fm.mailapp": "用邮件应用发送",
      "fm.fail": "发送失败。请使用下方按钮通过邮件应用发送，或复制内容后发送至 trade@vlmnc.net 或 WhatsApp。",
      "fm.ok": "感谢您的询价，我们已收到，审核后将尽快回复。",
      "fm.sending": "正在发送…",
      "doc.au.p": "按精炼厂化验结算，核实执照，仅限银行转账",
      "doc.au": "合质金（东非）",
      "doc.al": "印度尼西亚原铝锭（A7）",
      "doc.tin": "印度尼西亚锡锭",
      "doc.cu.p": "坦桑尼亚及印度尼西亚产，Cu ≥ 99.70%，CIF 釜山",
      "doc.cu": "废铜线（Millberry 级）",
      "doc.kind": "销售提案 · PDF 3 页"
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

  /* Inquiry form → sent directly through FormSubmit to MAIL; mail app / copy as fallback */
  var FORM_ENDPOINT = "https://formsubmit.co/ajax/" + MAIL;
  var form = document.getElementById("inq");
  var note = document.getElementById("fmNote");
  var fb = document.getElementById("fmFallback");
  var sendBtn = form ? form.querySelector('button[type="submit"]') : null;
  var lastMail = null;
  /* form.elements.item is a built-in method, so look fields up by name */
  function fld(name) { return form ? form.querySelector('[name="' + name + '"]') : null; }
  function val(name) { var el = fld(name); return el ? String(el.value || "").trim() : ""; }

  function setNote(key, cls) {
    if (!note) return;
    note.textContent = t(key);
    note.classList.remove("is-err", "is-ok");
    if (cls) note.classList.add(cls);
  }

  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (val("_honey")) return;
      var isDoc = /^(Company profile|Trade briefing)$/.test(val("item"));
      var need = isDoc ? ["company", "contact", "item"] : ["company", "contact", "item", "qty", "inco", "origin"];
      var missing = need.filter(function (n) { return !val(n); });
      if (missing.length) { setNote("fm.err", "is-err"); fld(missing[0]).focus(); return; }

      var fields = [
        [t("fm.co"), val("company")],
        [t("fm.contact"), val("contact")],
        [t("fm.item"), val("item")],
        [t("fm.qty"), val("qty")],
        [t("fm.inco"), val("inco")],
        [t("fm.origin"), val("origin")],
        [t("fm.msg"), val("msg")]
      ];
      var subject = "[VL M&C] " + t("fm.subject") + " — " + val("item") + " / " + val("company");
      var text = fields.map(function (r) { return r[0] + ": " + r[1]; }).join("\n");
      lastMail = { subject: subject, text: text };

      var payload = { _subject: subject, _template: "table", _captcha: "false", "Language": current };
      fields.forEach(function (r) { payload[r[0]] = r[1] || "-"; });
      var contact = val("contact");
      if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contact)) payload._replyto = contact;

      if (fb) fb.hidden = true;
      if (sendBtn) sendBtn.disabled = true;
      setNote("fm.sending");

      var ctrl = window.AbortController ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 20000);
      fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload),
        signal: ctrl ? ctrl.signal : undefined
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (!r.ok || String(j.success) === "false") throw new Error("send failed");
        });
      }).then(function () {
        clearTimeout(timer);
        form.reset();
        setNote("fm.ok", "is-ok");
      }).catch(function () {
        clearTimeout(timer);
        setNote("fm.fail", "is-err");
        if (fb) fb.hidden = false;
      }).then(function () {
        if (sendBtn) sendBtn.disabled = false;
      });
    });
  }

  var mailBtn = document.getElementById("fmMailApp");
  if (mailBtn) mailBtn.addEventListener("click", function () {
    if (!lastMail) return;
    window.location.href = "mailto:" + MAIL + "?subject=" + encodeURIComponent(lastMail.subject) + "&body=" + encodeURIComponent(lastMail.text);
  });
  var copyBtn = document.getElementById("fmCopy");
  if (copyBtn) copyBtn.addEventListener("click", function () {
    if (!lastMail) return;
    var all = "To: " + MAIL + "\n" + lastMail.subject + "\n\n" + lastMail.text;
    var done = function () { setNote("fm.copied", "is-ok"); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(all).then(done, function () { window.prompt(MAIL, all); });
    } else { window.prompt(MAIL, all); }
  });

  /* Document request buttons */
  document.querySelectorAll("[data-req]").forEach(function (a) {
    a.addEventListener("click", function () {
      if (!form) return;
      fld("item").value = a.getAttribute("data-req");
      if (note) { note.textContent = t("fm.req.note"); note.classList.remove("is-err"); }
      setTimeout(function () { fld("company").focus({ preventScroll: true }); }, 400);
    });
  });

  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());

  apply(detect());
})();
