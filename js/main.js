const INQUIRY_MAIL = "han4797@gmail.com";
const LANG_KEY = "vl-lang";

const i18n = {
  ko: {
    "panel.pow.lead": "유틸리티급 태양광 발전소와 에너지 저장 장치(BESS)입니다. 50 MW 표준 블록을 반복 배치해 단계적으로 확장합니다.",
    "p.solar.t": "태양광 발전소",
    "p.solar.mt": "태양광 발전",
    "p.solar.alt": "대형 태양광 발전소의 모듈 배열",
    "p.solar.d": "50 MW 블록 단위의 태양광 발전소입니다. N형 TOPCon 양면 모듈, 스트링 인버터, 33/132 kV 변전소, LFP 배터리 저장 장치와 관제(SCADA) 시스템으로 구성하며, 블록을 반복 배치해 수백 MW 규모로 확장합니다.",
    "p.solar.badge.dc": "모듈 용량",
    "p.solar.badge.ac": "인버터 출력",
    "p.solar.badge.bess": "BESS 저장",
    "p.solar.badge.cod": "착공→상업운전",
    "spec.module": "모듈",
    "spec.inverter": "인버터",
    "spec.mv": "승압",
    "spec.sub": "변전",
    "spec.storage": "저장",
    "spec.scada": "관제",
    "spec.yield": "발전량",
    "spec.site": "부지",
    "p.solar.mod.v": "700 Wp급 N형 TOPCon 양면",
    "p.solar.inv.v": "350 kW 스트링 × 145대",
    "p.solar.mv.v": "6.6 MVA MV 스테이션 × 8기",
    "p.solar.sub.v": "63 MVA · 33/132 kV GIS",
    "p.solar.bess.v": "LFP 25 MW / 100 MWh",
    "p.solar.scada.v": "SCADA · PPC · 보안 · 기상",
    "p.solar.yield.v": "연 약 100–110 GWh (추정)",
    "p.solar.site.v": "약 70–80 ha",
    "p.solar.pdf": "구성 해설서 PDF",
    "p.solar.ask": "이 사업 문의",
    "form.item.solar": "태양광 발전",
    "idoc.pv.t": "태양광 발전소 구성 해설서",
    "idoc.pv.p": "50 MW 블록 기준 · 모듈·인버터·변전소·BESS·관제 · 발전량과 건설 공정",
    "idoc.pv.ko": "한국어 PDF · 14p",
    "form.item.en590": "EN590 경유",
    "brief.en590.p": "유럽 자동차용 경유 규격 EN 590입니다. 황 10 ppm, 세탄가 51 이상, 밀도 820–845 kg/m³, 인화점 55°C 초과. 싱가포르 탱커분 FOB 기준(CIF 협의)이며, 선적 시 독립 검사로 품질을 확인합니다. 물량·가격은 문의 시점 오퍼와 검사 결과에 따릅니다.",
    "brief.en590.t": "EN590 경유",
    "p.en590.alt": "EN590 경유 탱크 터미널",
    "p.en590.2": "수송 · 산업 · 발전",
    "p.en590.1": "EN 590 · ULSD",
    "p.en590.d": "유럽 규격 EN 590 초저유황 경유를 싱가포르 탱커분으로 취급합니다. 황 10 ppm, 세탄가·밀도·인화점은 EN 590 기준이며, 선적 시 독립 검사 성적서(CoQ)로 품질을 확인한 뒤 결제 조건을 협의합니다.",
    "p.en590.t": "EN590 경유",
    "p.en590.spec.port.v": "싱가포르 탱커분",
    "p.en590.spec.lot": "형태",
    "p.en590.spec.s.v": "10 ppm 이하",
    "p.en590.badge.port": "탱커분",
    "p.en590.badge.use": "수송 · 산업",
    "p.en590.badge.std": "유럽 규격",
    "p.en590.badge.s": "초저유황",
    "spec.std": "규격",
    "spec.s": "황",
    "spec.cetane": "세탄가",
    "spec.density": "밀도",
    "spec.flash": "인화점",
    "spec.insp": "검사",
    "p.en590.spec.cet.v": "51 이상",
    "p.en590.spec.den.v": "820–845 kg/m³ (15°C)",
    "p.en590.spec.fl.v": "55°C 초과",
    "p.en590.spec.term.v": "FOB 싱가포르 · CIF 협의",
    "p.en590.spec.insp.v": "선적 시 독립 검사 (SGS · Intertek 등)",
    "hero.s2": "취급 품목",
    "hero.lead": "비철금속·에너지·귀금속·촉매·천연고무·수산물을 B2B로 소싱합니다. 등급을 맞추고 검사한 뒤 계약 조건으로 인도합니다.",

    "strip.pow.t": "발전",
    "strip.pow.p": "태양광 발전소 50 MW 블록 · BESS · 2026년 10월부터 추진",
    "wa.label": "WhatsApp으로 문의하기",
    "ceo.eyebrow": "CEO Message",
    "ceo.title": "대표 메시지",
    "ceo.p1": "VL M&amp;C는 인도네시아 산지를 중심으로 자원을 소싱하고, 규격과 검수를 전제로 인도하는 무역 회사입니다.",
    "ceo.p2": "비철금속·우드펠릿·금·촉매까지, 등급과 실물을 확인한 뒤에야 거래를 확정합니다.",
    "ceo.p3": "자원 무역에서 쌓은 실행력을 바탕으로 발전 사업도 추진합니다. 천연자원과 전력이 VL M&amp;C의 두 축입니다.",
    "ceo.p4": "거래 규모는 시장이 정하고, 거래 가치는 계약 이행이 정합니다. 한 번 맺은 약속은 지킵니다.",
    "ceo.p5": "문의 주시면 취급 가능 여부와 조건을 회신드립니다.",
    "ceo.sign": "VL M&amp;C 대표이사",
    "idoc.t": "품목별 공급 안내",
    "idoc.lead": "등급·규격, 인도 조건, 거래 절차를 품목별로 정리한 공개 요약본(한국어·영문)입니다. 가격 조건이 담긴 전체 제안서는 NDA 체결 후 보내 드립니다.",
    "idoc.al.t": "알루미늄 잉곳",
    "idoc.al.p": "PT INALUM 1차 비합금 잉곳 · JIS H2102 4개 등급 · FOB Kuala Tanjung",
    "idoc.sn.t": "주석 괴",
    "idoc.sn.p": "Grade A Sn 99.85% · Grade B Sn 99.90% · 현장 검증 후 계약",
    skip: "본문으로 건너뛰기",
    "brand.tag": "Resources Trading",
    "nav.about": "회사",
    "nav.products": "취급품목",
    "nav.briefing": "보고서",
    "nav.network": "산지",
    "prof.sec.eyebrow": "Reports",
    "prof.sec.title": "배포용 보고서",
    "prof.sec.lead": "바이어용 소개서·브리핑과 제조사 1페이지 브리프입니다. 필요 시 요청해 주세요.",
    "prof.tab.kind": "요약 · 9p PDF",
    "brief.tab.kind": "요약 · 7p PDF",
    "mfr.tab.kind": "전문 · 1p",
    "prof.toc.kicker": "Contents",
    "prof.toc.t": "PDF 문서 구성 · 9페이지",
    "prof.toc.lead": "조직도·품목 상세·소싱 거점·거래 프로세스는 아래 페이지들에서 더 자세히 다룹니다. 인쇄해서 그대로 전달하셔도 됩니다.",
    "brief.toc.t": "PDF 문서 구성 · 7페이지",
    "brief.market.src": "위 수치는 공개 무역통계를 정리한 참고값이며 인용 시점에 따라 갱신됩니다.",
    "prof.toc.01.t": "회사 개요",
    "prof.toc.01.d": "VL M&amp;C · 자원 무역",
    "prof.toc.02.t": "기업 정보",
    "prof.toc.02.d": "상호·대표·거점·사업 영역·연락처",
    "prof.toc.03.t": "조직과 거점",
    "prof.toc.03.d": "인천 · 서울",
    "prof.toc.04.t": "구간별 책임",
    "prof.toc.04.d": "소싱·검사·서류·통관·납품·클레임 담당 구분",
    "prof.toc.05.t": "운영 원칙",
    "prof.toc.05.d": "규격 확인 · 품질 검수 · 물류 연결",
    "prof.toc.06.t": "취급 품목",
    "prof.toc.06.d": "11품목 설명·대표 HS·공급 포인트",
    "prof.toc.07.t": "소싱 산지",
    "prof.toc.07.d": "인도네시아 6개 산지의 역할",
    "prof.toc.08.t": "견적부터 인도까지",
    "prof.toc.08.d": "4단계 실행 프로세스",
    "prof.toc.09.t": "연락처",
    "prof.toc.09.d": "한국 연락처와 함께 보면 좋은 자료",
    "brief.toc.01.t": "요약",
    "brief.toc.01.d": "검수 전제·규격 우선·단계적 확대",
    "brief.toc.02.t": "시장 맥락",
    "brief.toc.02.d": "구리 스크랩·우드펠릿 수요 맥락",
    "brief.toc.03.t": "취급 품목과 계약 포인트",
    "brief.toc.03.d": "품목별로 계약에서 맞추는 것",
    "brief.toc.04.t": "소싱 네트워크",
    "brief.toc.04.d": "쿠알라탄중·방카·자와·칼리만탄·술라웨시·파푸아",
    "brief.toc.05.t": "검수와 인도",
    "brief.toc.05.d": "수요 파악 → 소싱·검수 → 물류 → 사후",
    "brief.toc.06.t": "거래를 시작하는 방법",
    "brief.toc.06.d": "요구사항 정리 → 오퍼 → 시험 선적",
    "brief.toc.07.t": "문의",
    "brief.toc.07.d": "회신을 빠르게 받는 요청 양식",
    "nav.process": "프로세스",
    "nav.contact": "문의",
    "nav.inquiry": "견적 문의",
    "hero.ny.tag": "2027 신년 인사",
    "hero.ny.text": "먼 길을 함께해 주신 파트너 여러분께 감사드립니다. 새해에도 신뢰로 답하겠습니다.",
    "hero.eyebrow": "VL M&amp;C · Resources Trading",
    "hero.title1": "인도네시아 산지에서",
    "hero.title2": "규격·검수 후 인도합니다",
    "hero.cta1": "취급 품목 보기",
    "hero.cta2": "견적 상담",
    "hero.s1": "자원 산지",
    "hero.s3n": "인천 · 서울",
    "hero.s3": "소싱 · 계약 · 검수 · 인도",
    "about.eyebrow": "Company",
    "about.title": "VL M&amp;C는 자원 무역 회사입니다",
    "about.p1": "인도네시아 산지를 중심으로 비철금속·우드펠릿·EN590·금·팜유 폐촉매·천연고무·수산물을 소싱하고 인도합니다.",
    "about.p2": "단순 중개가 아닙니다. 등급·사양·성분을 먼저 맞추고, 검사 결과와 계약 조건으로 인도합니다.",
    "about.pr1t": "규격",
    "about.pr1p": "등급·사양·성분 기준으로 조건을 확정합니다.",
    "about.pr2t": "검수",
    "about.pr2p": "공급 전 물량과 상태를 확인합니다.",
    "about.pr3t": "물류",
    "about.pr3p": "산지 선적부터 하역까지 일정을 맞춥니다.",
    "about.cap": "인천·서울에서 소싱·계약·인도를 진행합니다.",
    "about.f1t": "사업",
    "about.f1d": "자원 무역 · 발전",
    "about.f2t": "품목",
    "about.f2d": "16종",
    "about.f3t": "산지",
    "about.f3d": "6곳",
    "about.f4t": "한국",
    "about.f4d": "인천 · 서울",
    "partner.vl.en": "Korea",
    "partner.vl.role": "소싱 · 발주 · 계약 · 검수 · 인도",
    "org.eyebrow": "Organization",
    "org.title": "취급 구조",
    "org.lead": "VL M&amp;C가 네 품목군을 직접 다룹니다.",
    "org.company.kicker": "VL M&C",
    "org.company.base": "자원 무역",
    "org.cargo": "취급 품목",
    "org.desk.kr.t": "인천 · 서울",
    "org.met.en": "Metals",
    "org.met.t": "비철금속",
    "org.met.1": "구리 스크랩 · 황동 괴",
    "org.met.2": "알루미늄 잉곳 · 주석 괴",
    "org.met.3": "니켈 바",
    "org.ene.en": "Energy",
    "org.ene.t": "에너지",
    "org.ene.1": "산업용 우드펠릿",
    "org.ene.2": "EN590 경유",
    "org.ene.3": "싱가포르 탱커분",
    "org.min.en": "Precious · Catalyst",
    "org.min.t": "귀금속 · 촉매",
    "org.min.1": "금 · 팜유 폐촉매",
    "org.min.2": "금괴 99.99%",
    "org.min.3": "함량 검사 후 공급",
    "prof.tag": "Company Profile · Resources Trading",
    "prof.cover.title": "산지에서 인도까지",
    "prof.lead": "VL M&amp;C가 자원 무역을 진행합니다. 비철금속 스크랩, 알루미늄 잉곳, 산업용 우드펠릿, EN590 경유, 금과 팜유 폐촉매를 규격·품질·물류와 함께 맞춥니다.",
    "prof.meta": "2026 · 바이어·파트너 배포용 · 인천 · 서울",
    "prof.about.kicker": "About",
    "prof.about.t": "회사 소개",
    "prof.about.p": "VL M&amp;C는 자원 무역 회사입니다.",
    "prof.about.box": "단순 중개가 아닙니다. 등급·성분·이물을 먼저 맞추고, 검사 결과로 인도합니다.",
    "prof.th.field": "항목",
    "prof.th.value": "내용",
    "prof.field.name": "상호",
    "prof.field.vlbase": "한국",
    "prof.field.scope": "사업 영역",
    "prof.field.scopev": "자원 무역 / B2B 소싱 · 검수 · 수출입 · 납품 · 발전 사업",
    "prof.field.items": "자원 취급",
    "prof.disc": "본 소개서는 일반 안내입니다. 가격·재고·선적 일정은 문의 시점의 오퍼와 검사 결과에 따릅니다. 품목별 수출입 인허가는 계약 전 관세사 및 현지 규정으로 확인합니다.",
    "div.res.d": "구리 스크랩 · 황동 괴 · 알루미늄 잉곳 · 주석 괴 · 니켈 바 · 우드펠릿 · EN590 경유 · 금 · 팜유 폐촉매",
    "products.eyebrow": "Cargo",
    "products.title": "취급 품목",
    "products.lead": "비철금속, 에너지, 귀금속·촉매, 천연고무, 수산물입니다. 핵심 규격을 확인한 뒤 카탈로그는 문의로 요청하세요.",
    "network.eyebrow": "Origins",
    "network.title": "인도네시아 산지",
    "network.lead": "알루미늄은 쿠알라탄중, 주석 괴는 방카, 황동은 자와, 우드펠릿은 칼리만탄, 니켈은 술라웨시, 구리 스크랩은 파푸아입니다. 항만 거점은 자카르타입니다.",
    "network.map.alt": "쿠알라탄중 알루미늄, 방카 주석, 자와 황동, 칼리만탄 우드펠릿, 술라웨시 니켈, 파푸아 구리, 자카르타 거점을 표시한 인도네시아 지도",
    "network.legend.resource": "자원 공급 거점",
    "network.tag.resourceHub": "자원 거점",
    "network.tag.aluminum": "알루미늄",
    "network.tag.tin": "주석",
    "network.tag.brass": "황동",
    "network.tag.wood": "우드펠릿",
    "network.tag.copper": "구리",
    "network.tag.nickel": "니켈",
    "network.ktn": "쿠알라탄중",
    "network.ktn.country": "인도네시아",
    "network.ktn.desc": "북수마트라 INALUM 1차 알루미늄",
    "network.bangka": "방카",
    "network.bangka.country": "인도네시아",
    "network.bangka.desc": "방카·빌리통 주석 괴 공급 거점",
    "network.jawa": "자와",
    "network.jawa.country": "인도네시아",
    "network.jawa.desc": "자와 황동 괴 공급 거점",
    "network.kalimantan": "칼리만탄",
    "network.kalimantan.country": "인도네시아",
    "network.kalimantan.desc": "보르네오 우드펠릿 공급 거점",
    "network.sulawesi": "술라웨시",
    "network.sulawesi.country": "인도네시아",
    "network.sulawesi.desc": "술라웨시 니켈 공급 거점",
    "network.papua": "파푸아",
    "network.papua.country": "인도네시아",
    "network.papua.desc": "파푸아 구리 공급 거점",
    "network.indonesia": "자카르타",
    "network.indonesia.country": "인도네시아",
    "network.indonesia.desc": "자와섬 항만 자원 공급 거점",
    "track.badge": "예시 · Example",
    "track.title": "거래 진행 흐름 예시",
    "track.lead": "예시 번호를 고르면 인도네시아 산지에서 자카르타 거점까지 거래가 진행되는 흐름을 지도에 보여 드립니다. 실제 선박·화물 정보가 아닙니다.",
    "track.label": "예시 번호",
    "track.ph": "VL-PAP-2608-001",
    "track.go": "흐름 보기",
    "track.samples": "예시 번호",
    "track.note": "화면의 선박명·번호·항로는 설명을 위한 예시입니다. 실제 선적 일정과 ETA는 계약 후 선사·포워더 자료로 안내합니다.",
    "track.unknown": "예시 번호가 아닙니다. 아래 예시 번호 중 하나를 골라 주세요.",
    "track.hud.bl": "B/L",
    "track.hud.vessel": "선박",
    "track.hud.cargo": "화물",
    "track.hud.route": "구간",
    "track.status.search": "조회 중",
    "track.status.depart": "출항",
    "track.status.transit": "해상 운송 중",
    "track.status.arrive": "입항",
    "track.status.done": "도착",
    "track.cargo.cu": "구리 스크랩",
    "track.cargo.wood": "우드펠릿",
    "track.vessel.pap": "MV VL PAPUA",
    "track.vessel.kal": "MV VL BORNEO",
    "track.route.pap": "파푸아 → 자카르타",
    "track.route.kal": "칼리만탄 → 자카르타",
    "hall.res.kicker": "Resources Digital Showroom",
    "org.sea.t": "수산물",
    "org.sea.en": "Seafood",
    "org.sea.1": "바다가재 · 건해삼 · 골뱅이",
    "org.sea.2": "새우 · 게 · 참치 가공품",
    "org.sea.3": "위생·원산지 서류 확인 후 공급",
    "strip.sea.p": "바다가재 · 건해삼 · 골뱅이 · 새우·게 · 참치 가공품",
    "panel.sea.lead": "인도네시아산 수산물입니다. 양식·가공 이력과 위생·원산지 서류를 확인한 물량만 취급합니다.",
    "p.lob.t": "바다가재",
    "p.lob.d": "인도네시아 양식 스파이니 랍스터(펄 랍스터 등)를 활 상태로 공급합니다. 종자(치하)는 취급하지 않습니다.",
    "p.lob.badge.live": "활 랍스터",
    "p.lob.badge.farm": "양식산",
    "p.lob.badge.grade": "중량 등급",
    "p.lob.badge.air": "항공 운송",
    "p.lob.1": "Panulirus ornatus 등",
    "p.lob.2": "활(Live) · 항공 운송",
    "p.lob.3": "양식 이력 · 중량 등급",
    "p.lob.4": "위생증명 · 원산지증명",
    "p.hae.t": "건해삼",
    "p.hae.d": "인도네시아산 건해삼을 공급합니다. 품종·크기·건조 상태를 기준으로 맞추고, CITES 대상 품종은 허가 서류를 갖춘 물량만 취급합니다.",
    "p.hae.badge.dried": "건조품",
    "p.hae.badge.size": "pcs/kg 기준",
    "p.hae.badge.moi": "수분 기준",
    "p.hae.badge.cites": "CITES 확인",
    "p.hae.1": "품종별 구분",
    "p.hae.2": "건조(Dried)",
    "p.hae.3": "크기(pcs/kg) · 수분",
    "p.hae.4": "CITES(해당 품종) · 위생증명",
    "p.shr.t": "새우 · 게",
    "p.shr.d": "인도네시아 양식 새우(흰다리새우 등)와 꽃게·게를 냉동 상태로 공급합니다. 새우와 게는 규격과 계약을 따로 맞춥니다.",
    "p.shr.1": "흰다리새우 · 꽃게 등",
    "p.shr.2": "냉동",
    "p.shr.3": "크기 · 가공 형태",
    "p.shr.4": "잔류 검사 · 위생증명",
    "p.gol.t": "골뱅이",
    "p.gol.d": "인도네시아산 골뱅이(Babylonia spirata)를 공급합니다. 식약처에 등록된 현지 가공장 물량만 취급합니다.",
    "p.gol.1": "Babylonia spirata",
    "p.gol.2": "냉동 · 가공품",
    "p.gol.3": "크기 · 가공 형태",
    "p.gol.4": "식약처 등록 가공장",
    "p.tuna.t": "참치 가공품",
    "p.tuna.d": "인도네시아 승인 가공장의 참치 가공품(통조림·파우치·필렛 등)을 공급합니다. 원어 거래는 하지 않습니다.",
    "p.tuna.1": "통조림 · 파우치 · 필렛",
    "p.tuna.2": "가공 완제품",
    "p.tuna.3": "승인 가공장 · 어획 이력",
    "p.tuna.4": "위생증명 · 원산지증명",
    "form.item.lob": "바다가재",
    "form.item.hae": "건해삼",
    "form.item.shr": "새우 · 게",
    "form.item.gol": "골뱅이",
    "form.item.tuna": "참치 가공품",
    "org.agri.t": "농산 원자재",
    "strip.agri.p": "천연고무 · SIR · RSS",
    "panel.agri.lead": "인도네시아산 천연고무입니다. 등급별 품질 기준과 포장 조건을 계약에 맞춰 확인한 물량만 공급합니다.",
    "p.rub.t": "천연고무",
    "p.rub.d": "인도네시아 수마트라·칼리만탄 농장에서 생산한 천연고무입니다. 규격 고무(SIR 20 등)와 시트 고무(RSS)를 대상으로 하며, 등급은 선적 전 품질 검사로 확인합니다.",
    "p.rub.alt": "트럭에 적재된 천연고무 시트(RSS)",
    "p.rub.1": "SIR 20 · SIR 10 · RSS",
    "p.rub.2": "인도네시아 수마트라 · 칼리만탄",
    "p.rub.3": "불순물 · 회분 · 휘발분 · Po · PRI",
    "p.rub.4": "베일 포장 · 선적 전 검사",
    "p.rub.badge.sir": "규격 고무",
    "p.rub.badge.rss": "시트 고무",
    "p.rub.badge.origin": "인도네시아",
    "p.rub.badge.bale": "베일 포장",
    "form.item.rub": "천연고무",
    "spec.form": "형태",
    "spec.mark": "각인",
    "spec.grade": "등급",
    "spec.ctrl": "관리",
    "spec.use": "용도",
    "spec.match": "매칭",
    "spec.prio": "우선",
    "spec.type": "구분",
    "spec.basis": "기준",
    "spec.src": "발생",
    "spec.loop": "순환",
    "p.catalog": "카탈로그 요청",
    "p.copper.badge.metal": "비철 원료",
    "p.copper.badge.form": "전선 · 파이프",
    "p.copper.badge.grade": "국제 등급",
    "p.copper.badge.use": "전기 · 건설",
    "p.copper.spec.grade.v": "밀베리 · 버치 등",
    "p.copper.spec.use.v": "전기 · 건설 · 제조",
    "spec.origin": "산지",
    "spec.term": "조건",
    "p.alu.badge.metal": "1차 잉곳",
    "p.alu.badge.grade": "H2102",
    "p.alu.badge.assay": "S1-B",
    "p.alu.badge.flow": "G1",
    "p.alu.spec.use.v": "쿠알라탄중 · INALUM",
    "p.alu.spec.prio.v": "비합금 잉곳 · 22.7 kg",
    "p.sni.badge.metal": "주석 괴",
    "p.sni.badge.form": "금속 잉곳",
    "p.sni.badge.a": "제조 표준",
    "p.sni.badge.b": "방카·리아우",
    "p.sni.spec.form.v": "잉곳",
    "p.sni.spec.cert.v": "로트별 밀시트",
    "p.wood.badge.fuel": "바이오매스",
    "p.wood.badge.moi": "함수율 기준",
    "p.wood.badge.cal": "발열량 기준",
    "p.wood.badge.use": "보일러 · 발전",
    "p.wood.spec.ctrl.v": "함수율 · 발열량 · 규격",
    "p.wood.spec.form.v": "산업용 우드펠릿",
    "p.copper.t": "구리 스크랩",
    "p.copper.d": "전선·밀베리·버치 등 국제 통용 등급의 구리 스크랩을 취급합니다. 산지는 인도네시아 파푸아입니다.",
    "p.copper.1": "전선 / 동파이프 / 부스바",
    "p.copper.2": "등급별 선별 · 수분·이물 관리",
    "p.alu.t": "알루미늄 잉곳",
    "p.alu.d": "북수마트라 쿠알라탄중 INALUM의 1차 비합금 알루미늄 잉곳입니다. 재용해 후 자동차 부품·건축재·압출 소재로 씁니다.",
    "p.alu.1": "S1-A · S1-B · S2 · G1",
    "p.alu.2": "99.92 · 99.90 · 99.85 · 99.70%",
    "p.sni.t": "주석 괴",
    "p.sni.d": "제련을 마친 인도네시아산 주석 괴를 공급합니다. 주석 원광과 다른 정련 금속 잉곳입니다.",
    "p.sni.1": "Sn 99.85% · 99.90%",
    "p.sni.2": "방카 · 리아우 제도",
    "p.nibar.t": "니켈 바",
    "p.nibar.d": "인도네시아산 소형 니켈 바입니다. 윗면에 MAKO 각인이 있습니다. 대표 시료 한 건은 Ni 98.56%이며, LME Nickel Class 1(Ni 99.80% 이상) 기준은 아닙니다. 선적 물량의 품위와 중량은 선적 전 검사와 문의 시점 오퍼에 따릅니다.",
    "p.nibar.1": "MAKO",
    "p.nibar.2": "인도네시아",
    "p.nibar.3": "소형 바",
    "p.nibar.4": "대표 시료 Ni 98.56%",
    "p.nibar.note": "수치는 시료 한 건의 결과입니다. 선적 로트 전체가 같은 품위·중량이라는 뜻은 아닙니다.",
    "p.nibar.badge.mark": "각인",
    "p.nibar.badge.origin": "인도네시아",
    "p.nibar.badge.form": "소형 바",
    "p.nibar.badge.ni": "대표 시료 Ni %",
    "p.nibar.gallery": "니켈 바 사진",
    "p.nibar.thumb.stack": "세 개 바 보기",
    "p.nibar.thumb.side": "두께 보기",
    "p.nibar.alt.stack": "MAKO 각인 니켈 바 세 개",
    "p.nibar.alt.side": "니켈 바 두께",
    "p.brass.t": "황동 괴",
    "p.brass.d": "인도네시아산 황동(놋쇠) 주조 괴입니다. 구리-아연 합금이며, 현장 휴대용 XRF 참고값은 Cu 약 61.4%, Zn 약 32%입니다. 독립 성적서가 아니며, 선적 물량의 품위와 중량은 선적 전 검사와 문의 시점 오퍼에 따릅니다.",
    "p.brass.1": "주조 괴 · 마대",
    "p.brass.2": "인도네시아",
    "p.brass.3": "현장 XRF 약 61.4%",
    "p.brass.4": "현장 XRF 약 32%",
    "p.brass.note": "수치는 현장 휴대용 XRF 한 건의 결과입니다. 독립 성적서가 아니며, 선적 로트 전체가 같은 품위·중량이라는 뜻은 아닙니다.",
    "p.brass.badge.metal": "황동 괴",
    "p.brass.badge.origin": "인도네시아",
    "p.brass.badge.cu": "현장 XRF Cu %",
    "p.brass.badge.zn": "현장 XRF Zn %",
    "p.brass.gallery": "황동 괴 사진",
    "p.brass.thumb.1": "마대 안 괴 보기",
    "p.brass.thumb.2": "다른 각도 보기",
    "p.brass.alt.1": "마대 안 황동 주조 괴",
    "p.brass.alt.2": "황동 주조 괴 다른 각도",
    "p.wood.t": "우드펠릿",
    "p.wood.d": "산업용 보일러와 발전에 쓰이는 바이오매스 연료입니다. 함수율·발열량·규격을 기준으로 안정 공급합니다.",
    "p.wood.1": "산업·발전용 고형 연료",
    "p.wood.2": "신재생 에너지 원료",
    "p.gold.t": "금",
    "p.gold.d": "인도네시아산 금을 취급합니다. 금괴·잉곳의 기준 품위는 99.99%(999.9)입니다. 장신구 합금은 금괴 품위와 구분합니다. 정련소, 중량, 일련번호는 문의 시점 오퍼에 따릅니다.",
    "p.gold.alt": "금괴",
    "p.gold.badge.fineness": "금괴 품위",
    "p.gold.badge.origin": "인도네시아",
    "p.gold.badge.form": "금괴 · 잉곳",
    "p.gold.badge.check": "정련 · 일련번호",
    "p.gold.1": "99.99% · 999.9",
    "p.gold.2": "인도네시아",
    "p.gold.3": "금괴 · 잉곳",
    "p.gold.4": "정련소 · 중량 · 일련번호",
    "p.palm.t": "팜유 폐촉매",
    "p.palm.d": "인도네시아 팜유·바이오연료 공정에서 나온 금속 폐촉매입니다. 니켈 경화 촉매와 HVO·SAF용 Ni-Mo·Co-Mo 촉매를 대상으로 합니다. 금속 함량은 선적 전 독립 검사로 확정하고, 반출은 해당 허가 절차를 따릅니다.",
    "p.palm.alt": "팜유 공정 폐촉매",
    "p.palm.badge.ni": "경화 촉매",
    "p.palm.badge.hvo": "HVO · SAF",
    "p.palm.badge.origin": "인도네시아",
    "p.palm.badge.assay": "함량 정산",
    "p.palm.1": "니켈 경화 · Ni-Mo / Co-Mo",
    "p.palm.2": "인도네시아 팜유 · 바이오연료",
    "p.palm.3": "서류와 공인 분석이 일치하는 물량",
    "p.palm.4": "선적 전 함량 연동 정산",
    "p.doc.profile": "회사 소개서",
    "p.doc.brief": "자원무역 브리핑",
    "p.doc.mfr": "제조사 파트너 브리프",
    "p.ask": "이 품목 문의",
    "brief.tag": "VL M&C · Resources Trading",
    "brief.cover.title": "자원과 현장을 연결하는 공급 브리핑",
    "brief.cover.meta": "VL-RES-BRIEF · Rev. 2026.08 · 바이어·파트너 배포용",
    "brief.intro": "구리 스크랩, 황동 괴, 알루미늄 잉곳, 주석 괴, 니켈 바, 우드펠릿, 금과 팜유 폐촉매를 인도네시아에서 소싱합니다. EN590 경유는 싱가포르 탱커분으로 문의합니다. 가격·재고는 문의 시점의 오퍼와 검사 결과에 따릅니다.",
    "brief.s1": "취급 품목",
    "brief.s2": "자원 산지",
    "brief.s3": "인천 · 서울",
    "brief.s4": "시험 선적 후 확대",
    "brief.market.t": "시장 맥락",
    "brief.cu.t": "구리 스크랩",
    "brief.cu.p": "한국 HS 7404 수입은 2025년 약 32.3만 톤, 2026년 상반기 약 17.6만 톤입니다. 전선·밀베리 등 국제 등급과 수분·이물이 거래의 핵심입니다.",
    "brief.wood.t": "우드펠릿",
    "brief.wood.p": "2025년 한국 수입 약 392.9만 톤. 인도네시아산은 약 90만 톤(23%)으로 주요 원산지입니다. 함수율·발열량·회분을 계약 조건으로 맞춥니다.",
    "brief.disclaimer": "공개 브리핑이며 내부 거래 상대·계약 단가는 포함하지 않습니다. 회사 소개서와 함께 전달해도 됩니다.",
    "mfr.tag": "Producer Partner Brief · Resources",
    "mfr.cover.title": "생산 파트너를 위한 협업 안내",
    "mfr.cover.meta": "VL-MFR-BRIEF · Rev. 2026.08 · 제조사 배포용 · 1페이지",
    "mfr.lead": "VL M&amp;C가 자원 소싱과 인도를 진행합니다. 이 한 장은 생산 파트너에게, 견적 전에 협업 구조를 전달하기 위한 자료입니다.",
    "mfr.s1": "자원 취급 품목",
    "mfr.s2": "소싱 산지",
    "mfr.s3": "한국 거점",
    "mfr.s4": "선적 전 검사",
    "mfr.who.t": "거점",
    "mfr.vl.p": "VL M&amp;C 본사가 있는 한국 거점입니다.",
    "mfr.range.t": "취급 범위",
    "mfr.range.res.t": "11개 품목",
    "mfr.range.res.p": "구리 스크랩 · 황동 괴 · 알루미늄 잉곳 · 주석 괴 · 니켈 바 · 우드펠릿 · EN590 경유 · 금 · 팜유 폐촉매",
    "mfr.how.t": "협업 순서",
    "mfr.how.1t": "사양 확정",
    "mfr.how.1p": "등급·성분 또는 BOM을 발주 전에 고정합니다.",
    "mfr.how.2t": "샘플 · 검수",
    "mfr.how.2p": "승인 샘플 또는 지정 검사기관으로 확인합니다.",
    "mfr.how.3t": "시험 선적",
    "mfr.how.3p": "첫 물량으로 품질을 확인한 뒤 확대합니다.",
    "mfr.how.4t": "반복 공급",
    "mfr.how.4p": "선적 일정·포장·사후를 계약에 남깁니다.",
    "mfr.ask.t": "제조사에 요청하는 것  /  우리가 맡는 것",
    "mfr.need.t": "제조사에 요청하는 것",
    "mfr.need.1": "승인 샘플·성적서와 동일한 확정 사양",
    "mfr.need.2": "월 생산능력과 납기",
    "mfr.need.3": "선적 전 검사(PSI) 또는 지정 검사 입회",
    "mfr.need.4": "수출 포장·서류, PI에 Incoterms 명시",
    "mfr.need.5": "자원은 정산 기준과 검사 방법을 계약에 명시",
    "mfr.give.t": "우리가 맡는 것",
    "mfr.give.1": "인천·서울에서 소싱·발주와 계약 관리",
    "mfr.give.3": "규격 확정 후에만 발주",
    "mfr.give.4": "시험 선적 후 반복 물량",
    "mfr.give.5": "대금은 법인 계좌로만 수수",
    "mfr.next.t": "다음 단계",
    "mfr.next.p": "품목·확정 사양·월 생산능력·초도 물량을 보내 주시면, 사양 확정 시트로 회신합니다.",
    "mfr.contact.t": "문의",
    "mfr.disc": "일반 안내입니다. 가격·재고·선적 일정은 문의 시점의 오퍼에 따릅니다. 내부 거래 상대와 계약 단가는 넣지 않았습니다. 바이어용 소개서·브리핑과 별도로 제조사에 보내 주세요.",
    "process.eyebrow": "Process",
    "process.title": "견적부터 인도까지",
    "process.1t": "수요 정리",
    "process.1p": "품목·등급·사양·물량·납기를 기준으로 조건을 정리합니다.",
    "process.2t": "소싱·검수",
    "process.2p": "규격에 맞는 물량을 확보하고 품질을 확인합니다.",
    "process.3t": "선적·인도",
    "process.3p": "선적 서류와 하역 일정을 맞춰 인도합니다.",
    "process.4t": "반복 공급",
    "process.4p": "반복 공급은 재고와 선적 일정을 함께 맞춥니다.",
    "contact.eyebrow": "Contact",
    "contact.title": "품목과 수량을\n알려 주세요",
    "contact.lead": "품목·수량·납기를 알려 주시면 취급 가능 여부와 조건을 회신드립니다.",
    "contact.docs": "규격서·카탈로그는 문의 후 보내 드립니다.",
    "contact.email": "이메일",
    "contact.addr": "주소",
    "contact.addr.vl": "인천광역시 서구 청라한내로72번길 7-15",
    "form.kicker": "Inquiry",
    "form.title": "견적 문의",
    "form.name": "성함 / 회사",
    "form.contact": "연락처",
    "form.contact.ph": "전화 또는 이메일",
    "form.item": "관심 품목",
    "form.optRes": "취급 품목 / Products",
    "form.optDocs": "문서 / Documents",
    "form.msg": "문의 내용",
    "form.msg.ph": "사양·등급, 예상 수량, 납기 등을 적어 주세요.",
    "form.submit": "메일로 문의 보내기",
    "form.note": "전송 시 han4797@gmail.com 메일 앱이 열립니다.",
    "form.error": "성함/회사, 연락처, 문의 내용을 모두 입력해 주세요.",
    "form.mail.subject": "[VL M&C] {item} 문의",
    "form.mail.body": "성함/회사: {name}\n연락처: {contact}\n관심 품목: {item}\n\n{message}",
    "form.sample.prefill": "{item} 샘플을 요청합니다. 수량과 납기를 협의하고 싶습니다.",
    "form.catalog.prefill": "{item} 카탈로그·명세서를 요청합니다. 필요 규격과 용도를 알려 주시면 메일로 보내 드리겠습니다.",
    "menu.open": "메뉴 열기",
    "menu.close": "메뉴 닫기",
    "brand.home": "VL M&C 홈",
    "nav.main": "주 메뉴",
    "materials.label": "취급 품목 미리보기",
    "tablist.products": "취급 품목 분류",
    "tablist.docs": "배포용 문서",
    "lang.group": "언어",
    "lang.ko": "한국어",
    "lang.id": "Bahasa Indonesia",
    "lang.en": "English",
    "lang.zh": "중국어",
    "form.item.copper": "구리 스크랩",
    "form.item.brass": "황동 괴",
    "form.item.alu": "알루미늄 잉곳",
    "form.item.sni": "주석 괴",
    "form.item.nibar": "니켈 바",
    "form.item.wood": "우드펠릿",
    "form.item.gold": "금",
    "form.item.palm": "팜유 폐촉매",
    "form.item.pick": "품목을 선택하세요",
    "form.item.profile": "회사 소개서",
    "form.item.brief": "자원무역 브리핑",
    "form.item.mfr": "제조사 파트너 브리프",
    "form.item.resdocs": "문서 일괄 (소개서·브리핑)",
    "form.item.other": "기타",
    "footer.blurb": "인도네시아 산지 소싱 · 규격·검수 · 인도. VL M&amp;C.",
    "footer.explore": "바로가기",
    "footer.contact": "연락처",
    "footer.top": "맨 위로",
    "footer.fortune": "2027 신년운세",
    "strip.met.p": "구리 스크랩 · 황동 괴 · 알루미늄 잉곳 · 주석 괴 · 니켈 바",
    "strip.ene.p": "산업용 우드펠릿 · EN590 경유",
    "strip.min.p": "금 · 팜유 폐촉매",
    "panel.met.lead": "구리 스크랩, 황동 괴, 알루미늄 잉곳, 주석 괴, 니켈 바. 등급과 성분 기준으로 맞춥니다.",
    "panel.ene.lead": "산업용 우드펠릿과 EN590 경유. 함수율·발열량, 황 함량 기준으로 맞추며 경유는 싱가포르 탱커분입니다.",
    "panel.min.lead": "인도네시아산 금괴는 99.99% 기준입니다. 팜유·바이오연료 공정의 금속 폐촉매는 함량 검사 후 공급합니다.",
  },
  en: {
    "panel.pow.lead": "Utility-scale solar PV plants with battery energy storage (BESS), built as repeatable 50 MW standard blocks and expanded in stages.",
    "p.solar.t": "Solar PV plant",
    "p.solar.mt": "Solar power",
    "p.solar.alt": "Module rows at a utility-scale solar plant",
    "p.solar.d": "Solar PV plants built in 50 MW blocks: N-type TOPCon bifacial modules, string inverters, a 33/132 kV substation, LFP battery storage, and SCADA control. Blocks are repeated to scale to several hundred MW.",
    "p.solar.badge.dc": "Module capacity",
    "p.solar.badge.ac": "Inverter output",
    "p.solar.badge.bess": "BESS storage",
    "p.solar.badge.cod": "NTP to COD",
    "spec.module": "Modules",
    "spec.inverter": "Inverters",
    "spec.mv": "Step-up",
    "spec.sub": "Substation",
    "spec.storage": "Storage",
    "spec.scada": "Control",
    "spec.yield": "Yield",
    "spec.site": "Site",
    "p.solar.mod.v": "700 Wp-class N-type TOPCon bifacial",
    "p.solar.inv.v": "350 kW string × 145",
    "p.solar.mv.v": "6.6 MVA MV stations × 8",
    "p.solar.sub.v": "63 MVA · 33/132 kV GIS",
    "p.solar.bess.v": "LFP 25 MW / 100 MWh",
    "p.solar.scada.v": "SCADA · PPC · security · weather",
    "p.solar.yield.v": "About 100–110 GWh/yr (est.)",
    "p.solar.site.v": "About 70–80 ha",
    "p.solar.pdf": "Plant guide PDF",
    "p.solar.ask": "Ask about this project",
    "form.item.solar": "Solar power",
    "idoc.pv.t": "Solar PV plant guide",
    "idoc.pv.p": "50 MW block · modules, inverters, substation, BESS, control · yield and construction schedule",
    "idoc.pv.ko": "Korean PDF · 14p",
    "form.item.en590": "EN590 diesel",
    "brief.en590.p": "EN 590 is the European automotive diesel spec: sulphur 10 ppm, cetane 51 min, density 820–845 kg/m³, flash point above 55°C. Offered as a Singapore tanker parcel, FOB (CIF on request), with independent inspection at loading. Volume and price follow the offer and inspection at inquiry.",
    "brief.en590.t": "EN590 diesel",
    "p.en590.alt": "EN590 diesel tank terminal",
    "p.en590.2": "Transport · industry · power",
    "p.en590.1": "EN 590 · ULSD",
    "p.en590.d": "We handle EN 590 ultra-low-sulphur diesel as Singapore tanker parcels. Sulphur 10 ppm; cetane, density, and flash point to EN 590. Quality is confirmed by an independent certificate of quality (CoQ) at loading before payment terms are agreed.",
    "p.en590.t": "EN590 diesel",
    "p.en590.spec.port.v": "Singapore tanker parcel",
    "p.en590.spec.lot": "Lot",
    "p.en590.spec.s.v": "10 ppm max",
    "p.en590.badge.port": "Tanker parcel",
    "p.en590.badge.use": "Transport · industry",
    "p.en590.badge.std": "European spec",
    "p.en590.badge.s": "Ultra-low sulphur",
    "spec.std": "Standard",
    "spec.s": "Sulphur",
    "spec.cetane": "Cetane",
    "spec.density": "Density",
    "spec.flash": "Flash point",
    "spec.insp": "Inspection",
    "p.en590.spec.cet.v": "51 min",
    "p.en590.spec.den.v": "820–845 kg/m³ (15°C)",
    "p.en590.spec.fl.v": "Above 55°C",
    "p.en590.spec.term.v": "FOB Singapore · CIF on request",
    "p.en590.spec.insp.v": "Independent at loading (SGS · Intertek, etc.)",
    "hero.s2": "Products",
    "hero.lead": "We source non-ferrous metals, energy, precious metals, catalyst, natural rubber, and seafood for B2B buyers. Grade is matched, cargo is inspected, then delivered to contract.",

    "strip.pow.t": "Power generation",
    "strip.pow.p": "50 MW solar PV blocks · BESS · since October 2026",
    "wa.label": "Contact us on WhatsApp",
    "ceo.eyebrow": "CEO Message",
    "ceo.title": "CEO message",
    "ceo.p1": "VL M&amp;C sources resources from Indonesian origins and delivers against grade and inspection.",
    "ceo.p2": "From non-ferrous metals to wood pellets, gold, and catalyst, we confirm grade and cargo before we commit.",
    "ceo.p3": "Building on trading execution, we also pursue power-generation projects. Natural resources and power are our two pillars.",
    "ceo.p4": "The market sets deal size; contract performance sets deal value. Promises made are kept.",
    "ceo.p5": "Tell us the item and volume; we reply with feasibility and terms.",
    "ceo.sign": "Chief Executive Officer, VL M&amp;C",
    "idoc.t": "Supply summaries by product",
    "idoc.lead": "Public summaries, in Korean and English, of grades, specifications, delivery terms and the deal process for each product. The full proposal with price terms is sent after an NDA.",
    "idoc.al.t": "Aluminium ingot",
    "idoc.al.p": "PT INALUM primary unalloyed ingot · 4 JIS H2102 grades · FOB Kuala Tanjung",
    "idoc.sn.t": "Tin ingot",
    "idoc.sn.p": "Grade A Sn 99.85% · Grade B Sn 99.90% · contract after site verification",
    skip: "Skip to content",
    "brand.tag": "Resources Trading",
    "nav.about": "Company",
    "nav.products": "Products",
    "nav.briefing": "Reports",
    "nav.network": "Origins",
    "prof.sec.eyebrow": "Reports",
    "prof.sec.title": "Documents to share",
    "prof.sec.lead": "Buyer profile and briefing, plus a one-page manufacturer brief. Request when needed.",
    "prof.tab.kind": "Summary · 9p PDF",
    "brief.tab.kind": "Summary · 7p PDF",
    "mfr.tab.kind": "Full · 1p",
    "prof.toc.kicker": "Contents",
    "prof.toc.t": "Inside the PDF · 9 pages",
    "prof.toc.lead": "The organisation chart, item details, sourcing bases and trade process are covered in more depth across these pages. Print it and hand it over as is.",
    "brief.toc.t": "Inside the PDF · 7 pages",
    "brief.market.src": "Figures above summarise public trade statistics and are updated over time.",
    "prof.toc.01.t": "Company overview",
    "prof.toc.01.d": "VL M&C · VL M&amp;C",
    "prof.toc.02.t": "Corporate data",
    "prof.toc.02.d": "Entity, principals, bases, business scope and contacts",
    "prof.toc.03.t": "Organization and locations",
    "prof.toc.03.d": "Incheon · Seoul",
    "prof.toc.04.t": "Responsibility split",
    "prof.toc.04.d": "Who owns sourcing, inspection, documents, customs, delivery and claims",
    "prof.toc.05.t": "Operating principles",
    "prof.toc.05.d": "Specification, inspection and logistics",
    "prof.toc.06.t": "Product range",
    "prof.toc.06.d": "Eleven items with descriptions, HS codes and supply points",
    "prof.toc.07.t": "Sourcing origins",
    "prof.toc.07.d": "Roles of six Indonesian origins",
    "prof.toc.08.t": "How we work",
    "prof.toc.08.d": "The four-step execution process",
    "prof.toc.09.t": "Contact",
    "prof.toc.09.d": "Korea contact channels and related documents",
    "brief.toc.01.t": "Executive summary",
    "brief.toc.01.d": "Inspection-first, specification-led, staged scale-up",
    "brief.toc.02.t": "Market context",
    "brief.toc.02.d": "Demand context for copper scrap and wood pellets",
    "brief.toc.03.t": "Items & contract points",
    "brief.toc.03.d": "What each item pins down in the contract",
    "brief.toc.04.t": "Sourcing network",
    "brief.toc.04.d": "Kuala Tanjung, Bangka, Java, Kalimantan, Sulawesi, Papua",
    "brief.toc.05.t": "Inspection & delivery",
    "brief.toc.05.d": "Requirements → sourcing and inspection → logistics → aftercare",
    "brief.toc.06.t": "Getting started",
    "brief.toc.06.d": "Define requirements → offer → trial shipment",
    "brief.toc.07.t": "Contact",
    "brief.toc.07.d": "The enquiry format that gets the fastest reply",
    "nav.process": "Process",
    "nav.contact": "Contact",
    "nav.inquiry": "Request a quote",
    "hero.ny.tag": "Happy New Year 2027",
    "hero.ny.text": "Thank you for walking a long road with us. In the new year, we will continue to answer with trust.",
    "hero.eyebrow": "VL M&amp;C · Resources Trading",
    "hero.title1": "From Indonesian origins",
    "hero.title2": "grade, inspect, deliver",
    "hero.cta1": "View products",
    "hero.cta2": "Request a quote",
    "hero.s1": "Origins",
    "hero.s3n": "Incheon · Seoul",
    "hero.s3": "Sourcing · contract · inspection · delivery",
    "about.eyebrow": "Company",
    "about.title": "VL M&amp;C is a resources trading company",
    "about.p1": "We source and deliver non-ferrous metals, wood pellets, EN590 diesel, gold, spent palm catalyst, natural rubber, and seafood from Indonesian origins.",
    "about.p2": "This is not plain brokerage. We lock grade and specification first, then deliver against inspection and contract terms.",
    "about.pr1t": "Specification",
    "about.pr1p": "Grade, spec, and composition are fixed first.",
    "about.pr2t": "Inspection",
    "about.pr2p": "Volume and condition are checked before delivery.",
    "about.pr3t": "Logistics",
    "about.pr3p": "Shipment is lined up from origin through discharge.",
    "about.cap": "Sourcing, contracts, and delivery are run from Incheon · Seoul.",
    "about.f1t": "Business",
    "about.f1d": "Resources · Power",
    "about.f2t": "Products",
    "about.f2d": "16 lines",
    "about.f3t": "Origins",
    "about.f3d": "6",
    "about.f4t": "Korea",
    "about.f4d": "Incheon · Seoul",
    "partner.vl.en": "Korea",
    "partner.vl.role": "Sourcing · orders · contract · inspection · delivery",
    "org.eyebrow": "Organization",
    "org.title": "Product structure",
    "org.lead": "VL M&amp;C runs four product groups directly.",
    "org.company.kicker": "VL M&C",
    "org.company.base": "Resource trade",
    "org.cargo": "Products",
    "org.desk.kr.t": "Incheon · Seoul",
    "org.met.en": "Metals",
    "org.met.t": "Non-ferrous",
    "org.met.1": "Copper scrap · brass",
    "org.met.2": "Aluminum ingot · tin ingot",
    "org.met.3": "Nickel bar",
    "org.ene.en": "Energy",
    "org.ene.t": "Energy",
    "org.ene.1": "Industrial wood pellets",
    "org.ene.2": "EN590 diesel",
    "org.ene.3": "Singapore tanker parcel",
    "org.min.en": "Precious · Catalyst",
    "org.min.t": "Precious metals · catalyst",
    "org.min.1": "Gold · spent palm catalyst",
    "org.min.2": "Bullion 99.99%",
    "org.min.3": "Supplied after assay",
    "prof.tag": "Company Profile · Resources Trading",
    "prof.cover.title": "From origin to delivery",
    "prof.lead": "VL M&amp;C trades resources. We match grade, quality, and logistics for non-ferrous scrap, aluminum ingot, industrial wood pellets, EN590 diesel, gold, and spent palm catalyst.",
    "prof.meta": "2026 · For buyers and partners · Incheon · Seoul",
    "prof.about.kicker": "About",
    "prof.about.t": "The company",
    "prof.about.p": "VL M&amp;C is a resource trading company.",
    "prof.about.box": "This is not plain brokerage. We match grade first, then deliver against inspection.",
    "prof.th.field": "Item",
    "prof.th.value": "Detail",
    "prof.field.name": "Name",
    "prof.field.vlbase": "Korea base",
    "prof.field.scope": "Scope",
    "prof.field.scopev": "Resource trade / B2B sourcing, inspection, import-export, delivery, power generation",
    "prof.field.items": "Resources we handle",
    "prof.disc": "This profile is general guidance. Price, stock, and shipment timing follow the offer and inspection at inquiry. Import/export permits are confirmed with a customs broker and local rules before contract.",
    "div.res.d": "Copper scrap · Brass ingot · Aluminum ingot · Tin ingot · Nickel bar · Wood pellets · EN590 diesel · Gold · spent palm catalyst",
    "products.eyebrow": "Cargo",
    "products.title": "What we supply",
    "products.lead": "Non-ferrous, energy, precious metals & catalyst, natural rubber, and seafood. Review key specs here; catalogs are sent on inquiry.",
    "network.eyebrow": "Origins",
    "network.title": "Indonesian origins",
    "network.lead": "Aluminum from Kuala Tanjung, tin ingot from Bangka, brass from Java, wood pellets from Kalimantan, nickel from Sulawesi, copper scrap from Papua. Port hub: Jakarta.",
    "network.map.alt": "Indonesia map showing aluminum at Kuala Tanjung, tin in Bangka, brass in Java, wood pellets in Kalimantan, nickel in Sulawesi, copper in Papua, and the Jakarta hub",
    "network.legend.resource": "Resource sourcing",
    "network.tag.resourceHub": "Resource hub",
    "network.tag.aluminum": "Aluminum",
    "network.tag.tin": "Tin",
    "network.tag.brass": "Brass",
    "network.tag.wood": "Wood pellets",
    "network.tag.copper": "Copper",
    "network.tag.nickel": "Nickel",
    "network.ktn": "Kuala Tanjung",
    "network.ktn.country": "Indonesia",
    "network.ktn.desc": "INALUM primary aluminum, North Sumatra",
    "network.bangka": "Bangka",
    "network.bangka.country": "Indonesia",
    "network.bangka.desc": "Bangka–Belitung tin-ingot supply hub",
    "network.jawa": "Java",
    "network.jawa.country": "Indonesia",
    "network.jawa.desc": "Java brass-ingot supply hub",
    "network.kalimantan": "Kalimantan",
    "network.kalimantan.country": "Indonesia",
    "network.kalimantan.desc": "Borneo wood-pellet supply hub",
    "network.sulawesi": "Sulawesi",
    "network.sulawesi.country": "Indonesia",
    "network.sulawesi.desc": "Sulawesi nickel supply hub",
    "network.papua": "Papua",
    "network.papua.country": "Indonesia",
    "network.papua.desc": "Papua copper supply hub",
    "network.indonesia": "Jakarta",
    "network.indonesia.country": "Indonesia",
    "network.indonesia.desc": "Java port hub for Indonesian resource supply",
    "track.badge": "Example",
    "track.title": "Deal flow example",
    "track.lead": "Pick an example number to see how a deal moves from an Indonesian origin to the Jakarta hub. The vessel and cargo shown are not real.",
    "track.label": "Example number",
    "track.ph": "VL-PAP-2608-001",
    "track.go": "Show flow",
    "track.samples": "Example numbers",
    "track.note": "Vessel names, numbers and routes on screen are examples for illustration. Actual shipping schedules and ETAs are shared after contract, from the carrier or forwarder.",
    "track.unknown": "That is not an example number. Please pick one of the examples below.",
    "track.hud.bl": "B/L",
    "track.hud.vessel": "Vessel",
    "track.hud.cargo": "Cargo",
    "track.hud.route": "Lane",
    "track.status.search": "Looking up",
    "track.status.depart": "Departed",
    "track.status.transit": "At sea",
    "track.status.arrive": "Arriving",
    "track.status.done": "Arrived",
    "track.cargo.cu": "Copper scrap",
    "track.cargo.wood": "Wood pellets",
    "track.vessel.pap": "MV VL PAPUA",
    "track.vessel.kal": "MV VL BORNEO",
    "track.route.pap": "Papua → Jakarta",
    "track.route.kal": "Kalimantan → Jakarta",
    "hall.res.kicker": "Resources Digital Showroom",
    "org.sea.t": "Seafood",
    "org.sea.en": "Seafood",
    "org.sea.1": "Spiny lobster · dried sea cucumber · Babylon snail",
    "org.sea.2": "Shrimp · crab · processed tuna",
    "org.sea.3": "Supplied after health and origin papers are checked",
    "strip.sea.p": "Spiny lobster · dried sea cucumber · Babylon snail · shrimp & crab · processed tuna",
    "panel.sea.lead": "Indonesian seafood. We handle only lots whose farming or processing history and health and origin papers are confirmed.",
    "p.lob.t": "Spiny lobster",
    "p.lob.d": "Live farmed spiny lobster from Indonesia (ornate/pearl lobster and others). We do not trade seed (juvenile) lobster.",
    "p.lob.badge.live": "Live lobster",
    "p.lob.badge.farm": "Farmed",
    "p.lob.badge.grade": "Weight grade",
    "p.lob.badge.air": "Air freight",
    "p.lob.1": "Panulirus ornatus and others",
    "p.lob.2": "Live · air freight",
    "p.lob.3": "Farm history · weight grade",
    "p.lob.4": "Health and origin certificates",
    "p.hae.t": "Dried sea cucumber",
    "p.hae.d": "Dried sea cucumber from Indonesia, matched on species, size, and dryness. CITES-listed species are handled only with permits in place.",
    "p.hae.badge.dried": "Dried",
    "p.hae.badge.size": "pcs/kg basis",
    "p.hae.badge.moi": "Moisture basis",
    "p.hae.badge.cites": "CITES check",
    "p.hae.1": "Graded by species",
    "p.hae.2": "Dried",
    "p.hae.3": "Size (pcs/kg) · moisture",
    "p.hae.4": "CITES (listed species) · health certificate",
    "p.shr.t": "Shrimp · crab",
    "p.shr.d": "Frozen farmed shrimp (whiteleg and others) and swimming crab from Indonesia. Shrimp and crab are specified and contracted separately.",
    "p.shr.1": "Whiteleg shrimp · swimming crab, etc.",
    "p.shr.2": "Frozen",
    "p.shr.3": "Size · processing form",
    "p.shr.4": "Residue testing · health certificate",
    "p.gol.t": "Babylon snail",
    "p.gol.d": "Indonesian Babylon snail (Babylonia spirata), only from local plants registered with Korea's MFDS.",
    "p.gol.1": "Babylonia spirata",
    "p.gol.2": "Frozen · processed",
    "p.gol.3": "Size · processing form",
    "p.gol.4": "MFDS-registered plant",
    "p.tuna.t": "Processed tuna",
    "p.tuna.d": "Processed tuna (canned, pouch, fillet, and more) from approved Indonesian plants. We do not trade raw catch.",
    "p.tuna.1": "Canned · pouch · fillet",
    "p.tuna.2": "Finished processed goods",
    "p.tuna.3": "Approved plant · catch history",
    "p.tuna.4": "Health and origin certificates",
    "form.item.lob": "Spiny lobster",
    "form.item.hae": "Dried sea cucumber",
    "form.item.shr": "Shrimp · crab",
    "form.item.gol": "Babylon snail",
    "form.item.tuna": "Processed tuna",
    "org.agri.t": "Agri commodities",
    "strip.agri.p": "Natural rubber · SIR · RSS",
    "panel.agri.lead": "Indonesian natural rubber. We supply only lots whose grade parameters and packing are confirmed against the contract.",
    "p.rub.t": "Natural rubber",
    "p.rub.d": "Natural rubber from plantations in Sumatra and Kalimantan, Indonesia. The scope is technically specified rubber (SIR 20 and other grades) and ribbed smoked sheet (RSS); grade is confirmed by pre-shipment quality inspection.",
    "p.rub.alt": "Natural rubber sheets (RSS) loaded on a truck",
    "p.rub.1": "SIR 20 · SIR 10 · RSS",
    "p.rub.2": "Sumatra · Kalimantan, Indonesia",
    "p.rub.3": "Dirt · ash · volatile matter · Po · PRI",
    "p.rub.4": "Baled · pre-shipment inspection",
    "p.rub.badge.sir": "Block rubber",
    "p.rub.badge.rss": "Smoked sheet",
    "p.rub.badge.origin": "Indonesia",
    "p.rub.badge.bale": "Baled",
    "form.item.rub": "Natural rubber",
    "spec.form": "Form",
    "spec.mark": "Stamp",
    "spec.grade": "Grade",
    "spec.ctrl": "Control",
    "spec.use": "Use",
    "spec.match": "Match",
    "spec.prio": "Priority",
    "spec.type": "Type",
    "spec.basis": "Basis",
    "spec.src": "Source",
    "spec.loop": "Loop",
    "p.catalog": "Request catalog",
    "p.copper.badge.metal": "Non-ferrous",
    "p.copper.badge.form": "Wire · pipe",
    "p.copper.badge.grade": "Int'l grades",
    "p.copper.badge.use": "Power · build",
    "p.copper.spec.grade.v": "Millberry · birch and others",
    "p.copper.spec.use.v": "Electrical · construction · manufacturing",
    "spec.origin": "Origin",
    "spec.term": "Terms",
    "p.alu.badge.metal": "Primary ingot",
    "p.alu.badge.grade": "H2102",
    "p.alu.badge.assay": "S1-B",
    "p.alu.badge.flow": "G1",
    "p.alu.spec.use.v": "Kuala Tanjung · INALUM",
    "p.alu.spec.prio.v": "Unalloyed ingot · 22.7 kg",
    "p.sni.badge.metal": "Tin ingot",
    "p.sni.badge.form": "Metal ingot",
    "p.sni.badge.a": "Manufacturing grade",
    "p.sni.badge.b": "Bangka · Riau",
    "p.sni.spec.form.v": "Ingot",
    "p.sni.spec.cert.v": "Mill certificate per lot",
    "p.wood.badge.fuel": "Biomass",
    "p.wood.badge.moi": "Moisture spec",
    "p.wood.badge.cal": "Calorific spec",
    "p.wood.badge.use": "Boiler · power",
    "p.wood.spec.ctrl.v": "Moisture · calorific value · size",
    "p.wood.spec.form.v": "Industrial wood pellets",
    "p.copper.t": "Copper scrap",
    "p.copper.d": "We handle internationally graded copper scrap such as wire, millberry, and birch. The origin is Papua, Indonesia.",
    "p.copper.1": "Wire / copper pipe / busbar",
    "p.copper.2": "Grade sorting and impurity control",
    "p.alu.t": "Aluminum ingot",
    "p.alu.d": "Primary unalloyed aluminum ingot from INALUM at Kuala Tanjung, North Sumatra. Remelted for auto parts, construction materials, and extrusion feedstock.",
    "p.alu.1": "S1-A · S1-B · S2 · G1",
    "p.alu.2": "99.92 · 99.90 · 99.85 · 99.70%",
    "p.sni.t": "Tin ingot",
    "p.sni.d": "We supply refined Indonesian tin ingot, a refined metal ingot distinct from tin ore.",
    "p.sni.1": "Sn 99.85% · 99.90%",
    "p.sni.2": "Bangka · Riau Islands",
    "p.nibar.t": "Nickel bar",
    "p.nibar.d": "Small nickel bars from Indonesia, stamped MAKO on the face. One reference sample assayed Ni 98.56%. That is not the LME Nickel Class 1 minimum of 99.80% Ni. Grade and weight of a shipment follow pre-shipment inspection and the offer at inquiry.",
    "p.nibar.1": "MAKO",
    "p.nibar.2": "Indonesia",
    "p.nibar.3": "Small bar",
    "p.nibar.4": "Reference sample Ni 98.56%",
    "p.nibar.note": "The figure is one sample. It does not mean the whole shipment has the same grade or weight.",
    "p.nibar.badge.mark": "Stamp",
    "p.nibar.badge.origin": "Indonesia",
    "p.nibar.badge.form": "Small bar",
    "p.nibar.badge.ni": "Sample Ni %",
    "p.nibar.gallery": "Nickel bar photos",
    "p.nibar.thumb.stack": "View three bars",
    "p.nibar.thumb.side": "View thickness",
    "p.nibar.alt.stack": "Three nickel bars stamped MAKO",
    "p.nibar.alt.side": "Nickel bar thickness",
    "p.brass.t": "Brass ingot",
    "p.brass.d": "Brass (Cu-Zn) cast ingots from Indonesia. A field handheld XRF reading shows about 61.4% Cu and 32% Zn. That is not an independent certificate. Grade and weight of a shipment follow pre-shipment inspection and the offer at inquiry.",
    "p.brass.1": "Cast ingot · bag",
    "p.brass.2": "Indonesia",
    "p.brass.3": "Field XRF ~61.4%",
    "p.brass.4": "Field XRF ~32%",
    "p.brass.note": "The figure is one field handheld XRF reading, not an independent certificate. It does not mean the whole shipment has the same grade or weight.",
    "p.brass.badge.metal": "Brass ingot",
    "p.brass.badge.origin": "Indonesia",
    "p.brass.badge.cu": "Field XRF Cu %",
    "p.brass.badge.zn": "Field XRF Zn %",
    "p.brass.gallery": "Brass ingot photos",
    "p.brass.thumb.1": "View bagged ingots",
    "p.brass.thumb.2": "View other angle",
    "p.brass.alt.1": "Brass cast ingots in a woven bag",
    "p.brass.alt.2": "Brass cast ingots, other angle",
    "p.wood.t": "Wood pellets",
    "p.wood.d": "Biomass fuel for industrial boilers and power generation, supplied against moisture, calorific value, and size specs.",
    "p.wood.1": "Industrial and power fuel",
    "p.wood.2": "Renewable energy feedstock",
    "p.gold.t": "Gold",
    "p.gold.d": "Indonesian gold. Bullion and ingot are quoted at 99.99% (999.9). Jewelry alloys are a separate grade. Refinery, weight, and serial follow the offer at inquiry.",
    "p.gold.alt": "Gold bullion",
    "p.gold.badge.fineness": "Bullion fineness",
    "p.gold.badge.origin": "Indonesia",
    "p.gold.badge.form": "Bar · ingot",
    "p.gold.badge.check": "Refinery · serial",
    "p.gold.1": "99.99% · 999.9",
    "p.gold.2": "Indonesia",
    "p.gold.3": "Bar · ingot",
    "p.gold.4": "Refinery · weight · serial",
    "p.palm.t": "Spent palm catalyst",
    "p.palm.d": "Spent metal catalyst from Indonesian palm-oil and biofuel plants. The scope is nickel hardening catalyst and Ni-Mo / Co-Mo catalyst for HVO and SAF. Metal content is fixed by independent pre-shipment assay, and export follows the applicable permit process.",
    "p.palm.alt": "Spent catalyst from a palm-oil process",
    "p.palm.badge.ni": "Hardening catalyst",
    "p.palm.badge.hvo": "HVO · SAF",
    "p.palm.badge.origin": "Indonesia",
    "p.palm.badge.assay": "Assay settlement",
    "p.palm.1": "Nickel hardening · Ni-Mo / Co-Mo",
    "p.palm.2": "Indonesian palm oil · biofuel",
    "p.palm.3": "Lots whose documents match a certified assay",
    "p.palm.4": "Pre-shipment assay-linked settlement",
    "p.doc.profile": "Company profile",
    "p.doc.brief": "Resources briefing",
    "p.doc.mfr": "Manufacturer partner brief",
    "p.ask": "Inquire about this item",
    "brief.tag": "VL M&C · Resources Trading",
    "brief.cover.title": "A supply brief that connects resources to the field",
    "brief.cover.meta": "VL-RES-BRIEF · Rev. 2026.08 · For buyers and partners",
    "brief.intro": "We source copper scrap, brass ingot, aluminum ingot, tin ingot, nickel bar, wood pellets, gold, and spent palm catalyst in Indonesia. EN590 diesel is offered as a Singapore tanker parcel. Price and stock follow the offer and inspection at inquiry.",
    "brief.s1": "Items we handle",
    "brief.s2": "Resource origins",
    "brief.s3": "Incheon · Seoul",
    "brief.s4": "Trial lot, then scale",
    "brief.market.t": "Market context",
    "brief.cu.t": "Copper scrap",
    "brief.cu.p": "Korea imported about 323,000 MT of HS 7404 in 2025 and about 176,000 MT in H1 2026. International grades such as wire and millberry, plus moisture and impurity control, sit at the center of the trade.",
    "brief.wood.t": "Wood pellets",
    "brief.wood.p": "Korea imported about 3.93 million MT in 2025. Indonesia supplied about 900,000 MT (23%) and is a core origin. Moisture, calorific value, and ash become contract terms.",
    "brief.disclaimer": "This is a public brief and does not include counterparties or contract prices. It can be forwarded with the company profile.",
    "mfr.tag": "Producer Partner Brief · Resources",
    "mfr.cover.title": "How we work with producers",
    "mfr.cover.meta": "VL-MFR-BRIEF · Rev. 2026.08 · For manufacturers · 1 page",
    "mfr.lead": "VL M&amp;C sources and delivers resources. This page is for producers, before a quotation.",
    "mfr.s1": "Resource items",
    "mfr.s2": "Origins",
    "mfr.s3": "Korea desk",
    "mfr.s4": "Inspect before ship",
    "mfr.who.t": "Locations",
    "mfr.vl.p": "Korea base and head office of VL M&amp;C.",
    "mfr.range.t": "What we source",
    "mfr.range.res.t": "Eleven items",
    "mfr.range.res.p": "Copper scrap · Brass ingot · Aluminium ingot · Tin ingot · Nickel bar · Wood pellets · EN590 diesel · Gold · spent palm catalyst",
    "mfr.how.t": "How we work together",
    "mfr.how.1t": "Lock spec",
    "mfr.how.1p": "Grade, assay or BOM before any order.",
    "mfr.how.2t": "Sample · inspect",
    "mfr.how.2p": "Approved sample or a nominated inspector.",
    "mfr.how.3t": "Trial shipment",
    "mfr.how.3p": "First lot proves quality, then we scale.",
    "mfr.how.4t": "Repeat supply",
    "mfr.how.4p": "Calendar, packing and aftercare in the contract.",
    "mfr.ask.t": "What we need  /  What we provide",
    "mfr.need.t": "From the manufacturer",
    "mfr.need.1": "Locked spec matching the approved sample or assay",
    "mfr.need.2": "Stated monthly capacity and lead time",
    "mfr.need.3": "Access for PSI or a nominated inspector",
    "mfr.need.4": "Export packing, documents, Incoterms on the PI",
    "mfr.need.5": "State the settlement basis and inspection method in the contract",
    "mfr.give.t": "What we handle",
    "mfr.give.1": "Sourcing, orders, and contracts from Incheon and Seoul",
    "mfr.give.3": "Orders only after specification is locked",
    "mfr.give.4": "Trial shipment, then repeat volume",
    "mfr.give.5": "Payment to company accounts only",
    "mfr.next.t": "Next step",
    "mfr.next.p": "Send item, locked spec, monthly capacity and first-lot quantity. We reply with a specification lock sheet.",
    "mfr.contact.t": "Contact",
    "mfr.disc": "General introduction only. Price, stock and schedule follow the offer at inquiry. This brief excludes internal counterparties and contract unit prices. Send it separately from the buyer profile and trade briefing.",
    "process.eyebrow": "Process",
    "process.title": "From inquiry to delivery",
    "process.1t": "Define demand",
    "process.1p": "Lock item, grade or spec, volume, and lead time.",
    "process.2t": "Source & inspect",
    "process.2p": "Secure matching lots and verify quality.",
    "process.3t": "Ship & deliver",
    "process.3p": "Align shipping documents and discharge timing.",
    "process.4t": "Repeat supply",
    "process.4p": "Align inventory and shipment timing for repeat orders.",
    "contact.eyebrow": "Contact",
    "contact.title": "Tell us the item\nand quantity",
    "contact.lead": "Send the item, quantity, and lead time. We reply with availability and outline terms.",
    "contact.docs": "Spec sheets and catalogs are sent after you inquire.",
    "contact.email": "Email",
    "contact.addr": "Address",
    "contact.addr.vl": "7-15, Cheongna Hannae-ro 72beon-gil, Seo-gu, Incheon, Republic of Korea",
    "form.kicker": "Inquiry",
    "form.title": "Request a quote",
    "form.name": "Name / company",
    "form.contact": "Phone or email",
    "form.contact.ph": "Phone or email",
    "form.item": "Item of interest",
    "form.optRes": "Products",
    "form.optDocs": "Documents",
    "form.msg": "Message",
    "form.msg.ph": "Spec or grade, expected quantity, lead time, etc.",
    "form.submit": "Open email inquiry",
    "form.note": "This opens a mail draft to han4797@gmail.com.",
    "form.error": "Please fill in name/company, contact, and message.",
    "form.mail.subject": "[VL M&C] Inquiry — {item}",
    "form.mail.body": "Name / company: {name}\nContact: {contact}\nItem: {item}\n\n{message}",
    "form.sample.prefill": "We would like to request a sample of {item}. Please advise on quantity, lead time, and installation conditions.",
    "form.catalog.prefill": "Please send the catalog and spec sheet for {item}. We will share the required specs and intended use.",
    "menu.open": "Open menu",
    "menu.close": "Close menu",
    "brand.home": "VL M&C home",
    "nav.main": "Main menu",
    "materials.label": "Product preview",
    "tablist.products": "Product categories",
    "tablist.docs": "Shareable documents",
    "lang.group": "Language",
    "lang.ko": "Korean",
    "lang.id": "Bahasa Indonesia",
    "lang.en": "English",
    "lang.zh": "Chinese",
    "form.item.copper": "Copper scrap",
    "form.item.brass": "Brass ingot",
    "form.item.alu": "Aluminum ingot",
    "form.item.sni": "Tin ingot",
    "form.item.nibar": "Nickel bar",
    "form.item.wood": "Wood pellets",
    "form.item.gold": "Gold",
    "form.item.palm": "Spent palm catalyst",
    "form.item.pick": "Select an item",
    "form.item.profile": "Company profile",
    "form.item.brief": "Resources trade briefing",
    "form.item.mfr": "Manufacturer partner brief",
    "form.item.resdocs": "All documents (profile and briefing)",
    "form.item.other": "Other",
    "footer.blurb": "Indonesian origins · grade, inspect, deliver. VL M&amp;C.",
    "footer.explore": "Explore",
    "footer.contact": "Contact",
    "footer.top": "Back to top",
    "footer.fortune": "2027 Korean New Year Fortune",
    "strip.met.p": "Copper scrap · brass ingot · aluminum ingot · tin ingot · nickel bar",
    "strip.ene.p": "Industrial wood pellets · EN590 diesel",
    "strip.min.p": "Gold · spent palm catalyst",
    "panel.met.lead": "Copper scrap, brass ingot, aluminum ingot, tin ingot, and nickel bar, matched on grade and assay.",
    "panel.ene.lead": "Industrial wood pellets and EN590 diesel, matched on moisture, calorific value, and sulphur. Diesel is offered as a Singapore tanker parcel.",
    "panel.min.lead": "Indonesian gold bullion is quoted at 99.99%. Spent metal catalyst from palm-oil and biofuel plants is supplied after assay.",
  },
  id: {
    "panel.pow.lead": "Pembangkit listrik tenaga surya skala utilitas dengan penyimpanan energi baterai (BESS), dibangun dalam blok standar 50 MW dan diperluas bertahap.",
    "p.solar.t": "PLTS",
    "p.solar.mt": "Tenaga surya",
    "p.solar.alt": "Barisan modul di PLTS skala utilitas",
    "p.solar.d": "PLTS yang dibangun per blok 50 MW: modul bifasial TOPCon tipe-N, inverter string, gardu induk 33/132 kV, penyimpanan baterai LFP, dan kontrol SCADA. Blok diulang hingga skala ratusan MW.",
    "p.solar.badge.dc": "Kapasitas modul",
    "p.solar.badge.ac": "Keluaran inverter",
    "p.solar.badge.bess": "Penyimpanan BESS",
    "p.solar.badge.cod": "NTP hingga COD",
    "spec.module": "Modul",
    "spec.inverter": "Inverter",
    "spec.mv": "Penaik tegangan",
    "spec.sub": "Gardu induk",
    "spec.storage": "Penyimpanan",
    "spec.scada": "Kontrol",
    "spec.yield": "Produksi",
    "spec.site": "Lahan",
    "p.solar.mod.v": "Bifasial TOPCon tipe-N kelas 700 Wp",
    "p.solar.inv.v": "String 350 kW × 145",
    "p.solar.mv.v": "Stasiun MV 6,6 MVA × 8",
    "p.solar.sub.v": "63 MVA · GIS 33/132 kV",
    "p.solar.bess.v": "LFP 25 MW / 100 MWh",
    "p.solar.scada.v": "SCADA · PPC · keamanan · cuaca",
    "p.solar.yield.v": "Sekitar 100–110 GWh/tahun (perkiraan)",
    "p.solar.site.v": "Sekitar 70–80 ha",
    "p.solar.pdf": "PDF panduan pembangkit",
    "p.solar.ask": "Tanya proyek ini",
    "form.item.solar": "Tenaga surya",
    "idoc.pv.t": "Panduan susunan PLTS",
    "idoc.pv.p": "Blok 50 MW · modul, inverter, gardu induk, BESS, kontrol · produksi dan jadwal konstruksi",
    "idoc.pv.ko": "PDF bahasa Korea · 14 hlm",
    "form.item.en590": "Solar EN590",
    "brief.en590.p": "EN 590 adalah spek solar otomotif Eropa: sulfur 10 ppm, cetane min. 51, densitas 820–845 kg/m³, titik nyala di atas 55°C. Ditawarkan sebagai parcel tanker Singapura, FOB (CIF sesuai permintaan), dengan inspeksi independen saat muat. Volume dan harga mengikuti penawaran serta inspeksi pada saat pertanyaan.",
    "brief.en590.t": "Solar EN590",
    "p.en590.alt": "Terminal tangki solar EN590",
    "p.en590.2": "Angkutan · industri · pembangkit",
    "p.en590.1": "EN 590 · ULSD",
    "p.en590.d": "Kami menangani solar sulfur sangat rendah EN 590 sebagai parcel tanker Singapura. Sulfur 10 ppm; cetane, densitas, dan titik nyala sesuai EN 590. Mutu dikonfirmasi dengan sertifikat mutu (CoQ) independen saat muat sebelum syarat pembayaran disepakati.",
    "p.en590.t": "Solar EN590",
    "p.en590.spec.port.v": "Parcel tanker Singapura",
    "p.en590.spec.lot": "Bentuk",
    "p.en590.spec.s.v": "Maks. 10 ppm",
    "p.en590.badge.port": "Parcel tanker",
    "p.en590.badge.use": "Angkutan · industri",
    "p.en590.badge.std": "Spek Eropa",
    "p.en590.badge.s": "Sulfur sangat rendah",
    "spec.std": "Standar",
    "spec.s": "Sulfur",
    "spec.cetane": "Cetane",
    "spec.density": "Densitas",
    "spec.flash": "Titik nyala",
    "spec.insp": "Inspeksi",
    "p.en590.spec.cet.v": "Min. 51",
    "p.en590.spec.den.v": "820–845 kg/m³ (15°C)",
    "p.en590.spec.fl.v": "Di atas 55°C",
    "p.en590.spec.term.v": "FOB Singapura · CIF sesuai permintaan",
    "p.en590.spec.insp.v": "Independen saat muat (SGS · Intertek, dll.)",
    "hero.s2": "Produk",
    "hero.lead": "Kami mengadakan logam non-ferro, energi, logam mulia, katalis, karet alam, dan hasil laut untuk pembeli B2B. Mutu diselaraskan, muatan diperiksa, lalu diserahkan sesuai kontrak.",

    "strip.pow.t": "Pembangkit listrik",
    "strip.pow.p": "Blok PLTS 50 MW · BESS · sejak Oktober 2026",
    "wa.label": "Hubungi kami via WhatsApp",
    "ceo.eyebrow": "Pesan CEO",
    "ceo.title": "Pesan CEO",
    "ceo.p1": "VL M&amp;C mengadakan sumber daya dari asal Indonesia dan menyerahkannya berdasarkan mutu serta inspeksi.",
    "ceo.p2": "Dari logam non-ferro hingga pelet kayu, emas, dan katalis, kami memastikan mutu dan muatan sebelum berkomitmen.",
    "ceo.p3": "Dengan pengalaman perdagangan, kami juga mendorong proyek pembangkit. Sumber daya alam dan listrik adalah dua pilar VL M&amp;C.",
    "ceo.p4": "Pasar menentukan ukuran transaksi; pelaksanaan kontrak menentukan nilainya. Janji yang dibuat akan ditepati.",
    "ceo.p5": "Sampaikan produk dan volume; kami membalas kelayakan dan syarat.",
    "ceo.sign": "Direktur Utama, VL M&amp;C",
    "idoc.t": "Ringkasan pasokan per produk",
    "idoc.lead": "Ringkasan publik (bahasa Korea dan Inggris) tentang grade, spesifikasi, syarat penyerahan dan proses transaksi untuk tiap produk. Proposal lengkap dengan syarat harga dikirim setelah NDA.",
    "idoc.al.t": "Ingot aluminium",
    "idoc.al.p": "Ingot primer non-paduan PT INALUM · 4 grade JIS H2102 · FOB Kuala Tanjung",
    "idoc.sn.t": "Timah batangan",
    "idoc.sn.p": "Grade A Sn 99,85% · Grade B Sn 99,90% · kontrak setelah verifikasi lapangan",
    skip: "Lewati ke isi",
    "brand.tag": "Resources Trading",
    "brand.home": "Beranda VL M&C",
    "nav.about": "Perusahaan",
    "nav.products": "Produk",
    "nav.briefing": "Laporan",
    "nav.network": "Asal",
    "nav.main": "Menu utama",
    "nav.process": "Proses",
    "nav.contact": "Kontak",
    "nav.inquiry": "Minta penawaran",
    "materials.label": "Pratinjau produk",
    "tablist.products": "Kategori produk",
    "tablist.docs": "Dokumen untuk dibagikan",
    "lang.group": "Bahasa",
    "lang.ko": "Korea",
    "lang.id": "Bahasa Indonesia",
    "lang.en": "Inggris",
    "lang.zh": "Tionghoa",
    "prof.sec.eyebrow": "Laporan",
    "prof.sec.title": "Dokumen untuk dibagikan",
    "prof.sec.lead": "Profil dan briefing untuk pembeli, plus brief satu halaman untuk manufaktur. Minta bila diperlukan.",
    "prof.tab.kind": "Ringkasan · PDF 9 hlm",
    "brief.tab.kind": "Ringkasan · PDF 7 hlm",
    "mfr.tab.kind": "Lengkap · 1 hlm",
    "prof.toc.kicker": "Isi",
    "prof.toc.t": "Isi PDF · 9 halaman",
    "prof.toc.lead": "Bagan organisasi, rincian produk, basis pengadaan, dan proses perdagangan diuraikan lebih dalam di halaman-halaman ini. Bisa dicetak dan diserahkan apa adanya.",
    "brief.toc.t": "Isi PDF · 7 halaman",
    "brief.market.src": "Angka di atas merangkum statistik perdagangan publik dan diperbarui dari waktu ke waktu.",
    "prof.toc.01.t": "Ikhtisar perusahaan",
    "prof.toc.01.d": "VL M&C · VL M&amp;C",
    "prof.toc.02.t": "Data perusahaan",
    "prof.toc.02.d": "Badan hukum, pimpinan, basis, lingkup usaha, dan kontak",
    "prof.toc.03.t": "Organisasi dan lokasi",
    "prof.toc.03.d": "Incheon · Seoul",
    "prof.toc.04.t": "Pembagian tanggung jawab",
    "prof.toc.04.d": "Siapa yang menangani pengadaan, inspeksi, dokumen, bea cukai, pengiriman, dan klaim",
    "prof.toc.05.t": "Prinsip operasi",
    "prof.toc.05.d": "Spesifikasi, inspeksi, dan logistik",
    "prof.toc.06.t": "Rangkaian produk",
    "prof.toc.06.d": "Sebelas produk beserta uraian, kode HS, dan poin pasokan",
    "prof.toc.07.t": "Asal pengadaan",
    "prof.toc.07.d": "Peran enam asal di Indonesia",
    "prof.toc.08.t": "Cara kami bekerja",
    "prof.toc.08.d": "Proses eksekusi empat tahap",
    "prof.toc.09.t": "Kontak",
    "prof.toc.09.d": "Kanal kontak Korea dan dokumen terkait",
    "brief.toc.01.t": "Ringkasan eksekutif",
    "brief.toc.01.d": "Inspeksi dulu, spesifikasi sebagai acuan, peningkatan bertahap",
    "brief.toc.02.t": "Konteks pasar",
    "brief.toc.02.d": "Konteks permintaan skrap tembaga dan pelet kayu",
    "brief.toc.03.t": "Produk &amp; poin kontrak",
    "brief.toc.03.d": "Apa yang dikunci kontrak untuk tiap produk",
    "brief.toc.04.t": "Jaringan pengadaan",
    "brief.toc.04.d": "Kuala Tanjung, Bangka, Jawa, Kalimantan, Sulawesi, Papua",
    "brief.toc.05.t": "Inspeksi &amp; pengiriman",
    "brief.toc.05.d": "Kebutuhan → pengadaan dan inspeksi → logistik → purna jual",
    "brief.toc.06.t": "Memulai transaksi",
    "brief.toc.06.d": "Tentukan kebutuhan → penawaran → pengiriman uji",
    "brief.toc.07.t": "Kontak",
    "brief.toc.07.d": "Format pertanyaan yang paling cepat dijawab",
    "hero.ny.tag": "Selamat Tahun Baru 2027",
    "hero.ny.text": "Terima kasih telah menempuh perjalanan panjang bersama kami. Di tahun baru ini, kami akan terus menjaga kepercayaan Anda.",
    "hero.eyebrow": "VL M&amp;C · Resources Trading",
    "hero.title1": "Dari asal Indonesia",
    "hero.title2": "spesifikasi, inspeksi, serah",
    "hero.cta1": "Lihat produk",
    "hero.cta2": "Minta penawaran",
    "hero.s1": "Asal",
    "hero.s3n": "Incheon · Seoul",
    "hero.s3": "Pengadaan · kontrak · inspeksi · serah",
    "about.eyebrow": "Perusahaan",
    "about.title": "VL M&amp;C adalah perusahaan perdagangan sumber daya",
    "about.p1": "Kami mengadakan dan menyerahkan logam non-ferro, pelet kayu, solar EN590, emas, katalis sawit bekas, karet alam, dan hasil laut dari asal Indonesia.",
    "about.p2": "Bukan sekadar perantara. Mutu dan spesifikasi dikunci lebih dulu, lalu diserahkan sesuai inspeksi dan syarat kontrak.",
    "about.pr3t": "Logistik",
    "about.pr3p": "Jadwal dari pengapalan di asal hingga bongkar diselaraskan.",
    "about.cap": "Pengadaan, kontrak, dan serah dijalankan dari Incheon · Seoul.",
    "about.f1t": "Bisnis",
    "about.f1d": "Sumber daya · Pembangkit",
    "about.f2t": "Produk",
    "about.f2d": "16 lini",
    "about.f3t": "Asal",
    "about.f3d": "6",
    "about.f4t": "Korea",
    "about.f4d": "Incheon · Seoul",
    "partner.vl.en": "Korea",
    "partner.vl.role": "Pengadaan · order · kontrak · inspeksi · serah",
    "org.eyebrow": "Organization",
    "org.title": "Struktur produk",
    "org.lead": "VL M&amp;C menangani empat kelompok produk secara langsung.",
    "org.company.kicker": "VL M&C",
    "org.company.base": "Perdagangan sumber daya",
    "org.cargo": "Produk",
    "org.desk.kr.t": "Incheon · Seoul",
    "org.met.en": "Metals",
    "org.met.t": "Non-ferrous",
    "org.met.1": "Skrap tembaga · kuningan",
    "org.met.2": "Ingot aluminium · timah batangan",
    "org.met.3": "Batangan nikel",
    "org.ene.en": "Energy",
    "org.ene.t": "Energi",
    "org.ene.1": "Pelet kayu industri",
    "org.ene.2": "Solar EN590",
    "org.ene.3": "Parcel tanker Singapura",
    "org.min.en": "Precious · Catalyst",
    "org.min.t": "Logam mulia · katalis",
    "org.min.1": "Emas · katalis sawit bekas",
    "org.min.2": "Bullion 99,99%",
    "org.min.3": "Dipasok setelah uji kadar",
    "about.pr1t": "Spesifikasi",
    "about.pr1p": "Mutu, spek, dan komposisi ditetapkan lebih dulu.",
    "about.pr2t": "Inspeksi",
    "about.pr2p": "Volume dan kondisi diperiksa sebelum serah.",
    "prof.tag": "Profil Perusahaan · Resources Trading",
    "prof.cover.title": "Dari asal hingga serah",
    "prof.lead": "VL M&amp;C berdagang sumber daya. Kami menyesuaikan mutu, kualitas, dan logistik untuk skrap non-ferrous, ingot aluminium, pelet kayu industri, solar EN590, emas, dan katalis sawit bekas.",
    "prof.meta": "2026 · Untuk pembeli dan mitra · Incheon · Seoul",
    "prof.about.kicker": "Tentang",
    "prof.about.t": "Perusahaan",
    "prof.about.p": "VL M&amp;C adalah perusahaan perdagangan sumber daya.",
    "prof.about.box": "Bukan sekadar perantara. Mutu diselaraskan lebih dulu, lalu diserahkan sesuai hasil inspeksi.",
    "prof.th.field": "Butir",
    "prof.th.value": "Keterangan",
    "prof.field.name": "Nama",
    "prof.field.vlbase": "Basis Korea",
    "prof.field.scope": "Lingkup",
    "prof.field.scopev": "Perdagangan sumber daya / pengadaan B2B, inspeksi, ekspor-impor, pengiriman, pembangkit listrik",
    "prof.field.items": "Sumber daya yang kami tangani",
    "prof.disc": "Profil ini bersifat acuan umum. Harga, stok, dan jadwal pengapalan mengikuti penawaran serta inspeksi pada saat pertanyaan. Izin ekspor-impor dikonfirmasi dengan PPJK dan aturan setempat sebelum kontrak.",
    "div.res.d": "Skrap tembaga · Ingot kuningan · Ingot aluminium · Timah batangan · Batangan nikel · Pelet kayu · Solar EN590 · Emas · katalis sawit bekas",
    "products.eyebrow": "Kargo",
    "products.title": "Yang kami pasok",
    "products.lead": "Non-ferro, energi, logam mulia dan katalis, karet alam, serta hasil laut. Lihat spek utama di sini; katalog dikirim setelah pertanyaan.",
    "network.eyebrow": "Asal",
    "network.title": "Asal Indonesia",
    "network.lead": "Aluminium dari Kuala Tanjung, timah batangan dari Bangka, kuningan dari Jawa, pelet kayu dari Kalimantan, nikel dari Sulawesi, skrap tembaga dari Papua. Hub pelabuhan: Jakarta.",
    "network.map.alt": "Peta Indonesia yang menampilkan aluminium di Kuala Tanjung, timah di Bangka, kuningan di Jawa, pelet kayu di Kalimantan, nikel di Sulawesi, tembaga di Papua, serta hub Jakarta",
    "network.legend.resource": "Pengadaan sumber daya",
    "network.tag.resourceHub": "Hub sumber daya",
    "network.tag.aluminum": "Aluminium",
    "network.tag.tin": "Timah",
    "network.tag.brass": "Kuningan",
    "network.tag.wood": "Pelet kayu",
    "network.tag.copper": "Tembaga",
    "network.tag.nickel": "Nikel",
    "network.ktn": "Kuala Tanjung",
    "network.ktn.country": "Indonesia",
    "network.ktn.desc": "Aluminium primer INALUM, Sumatera Utara",
    "network.bangka": "Bangka",
    "network.bangka.country": "Indonesia",
    "network.bangka.desc": "Hub pasokan timah batangan Bangka–Belitung",
    "network.jawa": "Jawa",
    "network.jawa.country": "Indonesia",
    "network.jawa.desc": "Hub pasokan ingot kuningan Jawa",
    "network.kalimantan": "Kalimantan",
    "network.kalimantan.country": "Indonesia",
    "network.kalimantan.desc": "Hub pasokan pelet kayu Kalimantan",
    "network.sulawesi": "Sulawesi",
    "network.sulawesi.country": "Indonesia",
    "network.sulawesi.desc": "Hub pasokan nikel Sulawesi",
    "network.papua": "Papua",
    "network.papua.country": "Indonesia",
    "network.papua.desc": "Hub pasokan tembaga Papua",
    "network.indonesia": "Jakarta",
    "network.indonesia.country": "Indonesia",
    "network.indonesia.desc": "Hub pelabuhan Jawa untuk pasokan sumber daya Indonesia",
    "track.badge": "Contoh",
    "track.title": "Contoh alur transaksi",
    "track.lead": "Pilih nomor contoh untuk melihat alur transaksi dari asal Indonesia ke hub Jakarta. Kapal dan kargo yang ditampilkan bukan data nyata.",
    "track.label": "Nomor contoh",
    "track.ph": "VL-PAP-2608-001",
    "track.go": "Lihat alur",
    "track.samples": "Nomor contoh",
    "track.note": "Nama kapal, nomor, dan rute di layar hanyalah contoh ilustrasi. Jadwal pengapalan dan ETA yang sebenarnya dibagikan setelah kontrak, dari operator atau forwarder.",
    "track.unknown": "Itu bukan nomor contoh. Silakan pilih salah satu contoh di bawah.",
    "track.hud.bl": "B/L",
    "track.hud.vessel": "Kapal",
    "track.hud.cargo": "Muatan",
    "track.hud.route": "Jalur",
    "track.status.search": "Mencari",
    "track.status.depart": "Berangkat",
    "track.status.transit": "Di laut",
    "track.status.arrive": "Tiba",
    "track.status.done": "Sampai",
    "track.cargo.cu": "Skrap tembaga",
    "track.cargo.wood": "Pelet kayu",
    "track.vessel.pap": "MV VL PAPUA",
    "track.vessel.kal": "MV VL BORNEO",
    "track.route.pap": "Papua → Jakarta",
    "track.route.kal": "Kalimantan → Jakarta",
    "hall.res.kicker": "Resources Digital Showroom",
    "org.sea.t": "Hasil laut",
    "org.sea.en": "Seafood",
    "org.sea.1": "Lobster · teripang kering · keong macan",
    "org.sea.2": "Udang · kepiting · olahan tuna",
    "org.sea.3": "Dipasok setelah dokumen kesehatan dan asal dicek",
    "strip.sea.p": "Lobster · teripang kering · keong macan · udang & kepiting · olahan tuna",
    "panel.sea.lead": "Hasil laut Indonesia. Kami hanya menangani lot yang riwayat budidaya atau pengolahannya serta dokumen kesehatan dan asalnya sudah dikonfirmasi.",
    "p.lob.t": "Lobster",
    "p.lob.d": "Lobster hidup hasil budidaya Indonesia (lobster mutiara dan lainnya). Kami tidak memperdagangkan benih bening lobster.",
    "p.lob.badge.live": "Lobster hidup",
    "p.lob.badge.farm": "Budidaya",
    "p.lob.badge.grade": "Kelas berat",
    "p.lob.badge.air": "Kargo udara",
    "p.lob.1": "Panulirus ornatus dan lainnya",
    "p.lob.2": "Hidup · kargo udara",
    "p.lob.3": "Riwayat budidaya · kelas berat",
    "p.lob.4": "Sertifikat kesehatan dan asal",
    "p.hae.t": "Teripang kering",
    "p.hae.d": "Teripang kering Indonesia, disesuaikan menurut jenis, ukuran, dan tingkat kekeringan. Jenis yang masuk daftar CITES hanya dengan izin lengkap.",
    "p.hae.badge.dried": "Kering",
    "p.hae.badge.size": "Dasar pcs/kg",
    "p.hae.badge.moi": "Dasar kadar air",
    "p.hae.badge.cites": "Cek CITES",
    "p.hae.1": "Dipilah per jenis",
    "p.hae.2": "Kering",
    "p.hae.3": "Ukuran (pcs/kg) · kadar air",
    "p.hae.4": "CITES (jenis terdaftar) · sertifikat kesehatan",
    "p.shr.t": "Udang · kepiting",
    "p.shr.d": "Udang budidaya beku (vaname dan lainnya) serta rajungan dan kepiting dari Indonesia. Spesifikasi dan kontrak udang dan kepiting dipisah.",
    "p.shr.1": "Udang vaname · rajungan, dll.",
    "p.shr.2": "Beku",
    "p.shr.3": "Ukuran · bentuk olahan",
    "p.shr.4": "Uji residu · sertifikat kesehatan",
    "p.gol.t": "Keong macan",
    "p.gol.d": "Keong macan Indonesia (Babylonia spirata), hanya dari unit pengolahan yang terdaftar di MFDS Korea.",
    "p.gol.1": "Babylonia spirata",
    "p.gol.2": "Beku · olahan",
    "p.gol.3": "Ukuran · bentuk olahan",
    "p.gol.4": "Unit terdaftar MFDS",
    "p.tuna.t": "Olahan tuna",
    "p.tuna.d": "Produk olahan tuna (kaleng, pouch, fillet, dll.) dari unit pengolahan Indonesia yang disetujui. Kami tidak memperdagangkan ikan utuh hasil tangkapan.",
    "p.tuna.1": "Kaleng · pouch · fillet",
    "p.tuna.2": "Produk olahan jadi",
    "p.tuna.3": "Unit disetujui · riwayat tangkapan",
    "p.tuna.4": "Sertifikat kesehatan dan asal",
    "form.item.lob": "Lobster",
    "form.item.hae": "Teripang kering",
    "form.item.shr": "Udang · kepiting",
    "form.item.gol": "Keong macan",
    "form.item.tuna": "Olahan tuna",
    "org.agri.t": "Komoditas perkebunan",
    "strip.agri.p": "Karet alam · SIR · RSS",
    "panel.agri.lead": "Karet alam Indonesia. Kami hanya memasok lot yang parameter mutu dan kemasannya sudah dicocokkan dengan kontrak.",
    "p.rub.t": "Karet alam",
    "p.rub.d": "Karet alam dari perkebunan di Sumatra dan Kalimantan, Indonesia. Cakupannya karet remah standar (SIR 20 dan mutu lain) serta lembaran asap (RSS); mutu dipastikan lewat inspeksi kualitas sebelum pengapalan.",
    "p.rub.alt": "Lembaran karet alam (RSS) dimuat di truk",
    "p.rub.1": "SIR 20 · SIR 10 · RSS",
    "p.rub.2": "Sumatra · Kalimantan, Indonesia",
    "p.rub.3": "Kotoran · abu · zat menguap · Po · PRI",
    "p.rub.4": "Kemasan bal · inspeksi pra-pengapalan",
    "p.rub.badge.sir": "Karet remah",
    "p.rub.badge.rss": "Lembaran asap",
    "p.rub.badge.origin": "Indonesia",
    "p.rub.badge.bale": "Kemasan bal",
    "form.item.rub": "Karet alam",
    "spec.form": "Bentuk",
    "spec.mark": "Cap",
    "spec.grade": "Mutu",
    "spec.ctrl": "Kendali",
    "spec.use": "Guna",
    "spec.match": "Cocokkan",
    "spec.prio": "Prioritas",
    "spec.type": "Jenis",
    "spec.basis": "Dasar",
    "spec.src": "Asal",
    "spec.loop": "Siklus",
    "p.catalog": "Minta katalog",
    "p.copper.badge.metal": "Non-besi",
    "p.copper.badge.form": "Kawat · pipa",
    "p.copper.badge.grade": "Mutu internasional",
    "p.copper.badge.use": "Listrik · konstruksi",
    "p.copper.spec.grade.v": "Millberry · birch, dan lainnya",
    "p.copper.spec.use.v": "Listrik · konstruksi · manufaktur",
    "spec.origin": "Asal",
    "spec.term": "Syarat",
    "p.alu.badge.metal": "Ingot primer",
    "p.alu.badge.grade": "H2102",
    "p.alu.badge.assay": "S1-B",
    "p.alu.badge.flow": "G1",
    "p.alu.spec.use.v": "Kuala Tanjung · INALUM",
    "p.alu.spec.prio.v": "Ingot tanpa paduan · 22,7 kg",
    "p.sni.badge.metal": "Timah batangan",
    "p.sni.badge.form": "Ingot logam",
    "p.sni.badge.a": "Mutu manufaktur",
    "p.sni.badge.b": "Bangka · Riau",
    "p.sni.spec.form.v": "Ingot",
    "p.sni.spec.cert.v": "Sertifikat lot",
    "p.wood.badge.fuel": "Biomassa",
    "p.wood.badge.moi": "Kadar air",
    "p.wood.badge.cal": "Nilai kalor",
    "p.wood.badge.use": "Boiler · listrik",
    "p.wood.spec.ctrl.v": "Kadar air · nilai kalor · ukuran",
    "p.wood.spec.form.v": "Pelet kayu industri",
    "p.copper.t": "Skrap tembaga",
    "p.copper.d": "Kami menangani skrap tembaga bermutu internasional seperti kawat, millberry, dan birch. Asalnya Papua, Indonesia.",
    "p.copper.1": "Kawat / pipa tembaga / busbar",
    "p.copper.2": "Sortir mutu dan pengendalian pengotor",
    "p.alu.t": "Ingot aluminium",
    "p.alu.d": "Ingot aluminium primer tanpa paduan dari INALUM di Kuala Tanjung, Sumatera Utara. Dilebur ulang untuk komponen otomotif, bahan bangunan, dan bahan ekstrusi.",
    "p.alu.1": "S1-A · S1-B · S2 · G1",
    "p.alu.2": "99,92 · 99,90 · 99,85 · 99,70%",
    "p.sni.t": "Timah batangan",
    "p.sni.d": "Kami memasok timah batangan olahan dari Indonesia, ingot logam olahan yang terpisah dari bijih timah.",
    "p.sni.1": "Sn 99,85% · 99,90%",
    "p.sni.2": "Bangka · Kepulauan Riau",
    "p.nibar.t": "Batangan nikel",
    "p.nibar.d": "Batangan nikel kecil dari Indonesia, dengan cap MAKO di permukaan. Satu sampel acuan menunjukkan Ni 98,56%. Ini bukan batas LME Nickel Class 1 sebesar Ni 99,80%. Kadar dan berat kiriman mengikuti inspeksi pra-pengapalan serta penawaran saat pertanyaan.",
    "p.nibar.1": "MAKO",
    "p.nibar.2": "Indonesia",
    "p.nibar.3": "Batangan kecil",
    "p.nibar.4": "Sampel acuan Ni 98,56%",
    "p.nibar.note": "Angka ini dari satu sampel. Bukan berarti seluruh lot kiriman memiliki kadar dan berat yang sama.",
    "p.nibar.badge.mark": "Cap",
    "p.nibar.badge.origin": "Indonesia",
    "p.nibar.badge.form": "Batangan kecil",
    "p.nibar.badge.ni": "Ni % sampel",
    "p.nibar.gallery": "Foto batangan nikel",
    "p.nibar.thumb.stack": "Lihat tiga batangan",
    "p.nibar.thumb.side": "Lihat ketebalan",
    "p.nibar.alt.stack": "Tiga batangan nikel bercap MAKO",
    "p.nibar.alt.side": "Ketebalan batangan nikel",
    "p.brass.t": "Ingot kuningan",
    "p.brass.d": "Ingot cor kuningan (Cu-Zn) dari Indonesia. Pembacaan XRF genggam di lapangan menunjukkan Cu sekitar 61,4% dan Zn sekitar 32%. Ini bukan sertifikat independen. Kadar dan berat kiriman mengikuti inspeksi pra-pengapalan serta penawaran saat pertanyaan.",
    "p.brass.1": "Ingot cor · karung",
    "p.brass.2": "Indonesia",
    "p.brass.3": "XRF lapangan ~61,4%",
    "p.brass.4": "XRF lapangan ~32%",
    "p.brass.note": "Angka ini dari satu pembacaan XRF genggam di lapangan, bukan sertifikat independen. Bukan berarti seluruh lot kiriman memiliki kadar dan berat yang sama.",
    "p.brass.badge.metal": "Ingot kuningan",
    "p.brass.badge.origin": "Indonesia",
    "p.brass.badge.cu": "XRF lapangan Cu %",
    "p.brass.badge.zn": "XRF lapangan Zn %",
    "p.brass.gallery": "Foto ingot kuningan",
    "p.brass.thumb.1": "Lihat ingot dalam karung",
    "p.brass.thumb.2": "Lihat sudut lain",
    "p.brass.alt.1": "Ingot cor kuningan dalam karung",
    "p.brass.alt.2": "Ingot cor kuningan, sudut lain",
    "p.wood.t": "Pelet kayu",
    "p.wood.d": "Bahan bakar biomassa untuk boiler industri dan pembangkit, dipasok sesuai spek kadar air, nilai kalor, dan ukuran.",
    "p.wood.1": "Bahan bakar industri dan pembangkit",
    "p.wood.2": "Bahan baku energi terbarukan",
    "p.gold.t": "Emas",
    "p.gold.d": "Emas asal Indonesia. Emas batangan dan ingot memakai acuan 99,99% (999.9). Paduan perhiasan dipisahkan dari mutu bullion. Kilang, berat, dan nomor seri mengikuti penawaran saat pertanyaan.",
    "p.gold.alt": "Emas batangan",
    "p.gold.badge.fineness": "Kadar bullion",
    "p.gold.badge.origin": "Indonesia",
    "p.gold.badge.form": "Batangan · ingot",
    "p.gold.badge.check": "Kilang · nomor seri",
    "p.gold.1": "99,99% · 999.9",
    "p.gold.2": "Indonesia",
    "p.gold.3": "Batangan · ingot",
    "p.gold.4": "Kilang · berat · nomor seri",
    "p.palm.t": "Katalis sawit bekas",
    "p.palm.d": "Katalis logam bekas dari pabrik sawit dan biofuel di Indonesia. Cakupan meliputi katalis nikel untuk hidrogenasi serta katalis Ni-Mo / Co-Mo untuk HVO dan SAF. Kadar logam ditetapkan lewat inspeksi independen sebelum pengapalan, dan ekspor mengikuti izin yang berlaku.",
    "p.palm.alt": "Katalis bekas dari proses sawit",
    "p.palm.badge.ni": "Katalis hidrogenasi",
    "p.palm.badge.hvo": "HVO · SAF",
    "p.palm.badge.origin": "Indonesia",
    "p.palm.badge.assay": "Penyelesaian assay",
    "p.palm.1": "Nikel hidrogenasi · Ni-Mo / Co-Mo",
    "p.palm.2": "Sawit · biofuel Indonesia",
    "p.palm.3": "Lot yang dokumennya sesuai assay tersertifikasi",
    "p.palm.4": "Penyelesaian terkait assay sebelum pengapalan",
    "p.doc.profile": "Profil perusahaan",
    "p.doc.brief": "Briefing sumber daya",
    "p.doc.mfr": "Brief mitra untuk pabrik",
    "p.ask": "Tanyakan produk ini",
    "brief.tag": "VL M&C · Resources Trading",
    "brief.cover.title": "Brief pasokan yang menghubungkan sumber daya ke lapangan",
    "brief.cover.meta": "VL-RES-BRIEF · Rev. 2026.08 · Untuk pembeli dan mitra",
    "brief.intro": "Kami mengadakan skrap tembaga, ingot kuningan, ingot aluminium, timah batangan, batangan nikel, pelet kayu, emas, dan katalis sawit bekas di Indonesia. Solar EN590 ditawarkan sebagai parcel tanker Singapura. Harga dan stok mengikuti penawaran serta inspeksi pada saat pertanyaan.",
    "brief.s1": "Produk yang kami tangani",
    "brief.s2": "Asal sumber daya",
    "brief.s3": "Incheon · Seoul",
    "brief.s4": "Lot uji, lalu ditingkatkan",
    "brief.market.t": "Konteks pasar",
    "brief.cu.t": "Skrap tembaga",
    "brief.cu.p": "Korea mengimpor sekitar 323.000 MT HS 7404 pada 2025 dan sekitar 176.000 MT di semester I 2026. Mutu internasional seperti kawat dan millberry, plus pengendalian kadar air dan pengotor, menjadi inti perdagangan.",
    "brief.wood.t": "Pelet kayu",
    "brief.wood.p": "Korea mengimpor sekitar 3,93 juta MT pada 2025. Indonesia memasok sekitar 900.000 MT (23%) dan merupakan asal inti. Kadar air, nilai kalor, dan abu menjadi syarat kontrak.",
    "brief.disclaimer": "Ini briefing publik dan tidak memuat mitra dagang atau harga kontrak. Bisa diteruskan bersama profil perusahaan.",
    "mfr.tag": "Producer Partner Brief · Resources",
    "mfr.cover.title": "Cara kerja dengan produsen",
    "mfr.cover.meta": "VL-MFR-BRIEF · Rev. 2026.08 · Untuk pabrik · 1 halaman",
    "mfr.lead": "VL M&amp;C mengadakan dan menyerahkan sumber daya. Halaman ini untuk produsen, sebelum penawaran.",
    "mfr.s1": "Produk sumber daya",
    "mfr.s2": "Asal pasokan",
    "mfr.s3": "Meja Korea",
    "mfr.s4": "Inspeksi sebelum kapal",
    "mfr.who.t": "Lokasi",
    "mfr.vl.p": "Basis Korea dan kantor pusat VL M&amp;C.",
    "mfr.range.t": "Apa yang kami adakan",
    "mfr.range.res.t": "Sebelas produk",
    "mfr.range.res.p": "Skrap tembaga · ingot kuningan · ingot aluminium · timah batangan · batangan nikel · pelet kayu · solar EN590 · emas · katalis sawit bekas",
    "mfr.how.t": "Cara kami bekerja sama",
    "mfr.how.1t": "Kunci spek",
    "mfr.how.1p": "Mutu, uji lab, atau BOM sebelum pesanan.",
    "mfr.how.2t": "Sampel · inspeksi",
    "mfr.how.2p": "Sampel disetujui atau inspektur yang ditunjuk.",
    "mfr.how.3t": "Pengiriman uji",
    "mfr.how.3p": "Lot pertama membuktikan mutu, lalu ditingkatkan.",
    "mfr.how.4t": "Pasokan berulang",
    "mfr.how.4p": "Kalender, kemasan, dan purna jual di kontrak.",
    "mfr.ask.t": "Yang kami minta  /  Yang kami tanggung",
    "mfr.need.t": "Dari pabrik",
    "mfr.need.1": "Spek terkunci sama dengan sampel atau uji lab yang disetujui",
    "mfr.need.2": "Kapasitas bulanan dan lead time yang dinyatakan",
    "mfr.need.3": "Akses PSI atau inspektur yang ditunjuk",
    "mfr.need.4": "Kemasan ekspor, dokumen, Incoterms di PI",
    "mfr.need.5": "Cantumkan dasar settlement dan metode inspeksi dalam kontrak",
    "mfr.give.t": "Yang kami tangani",
    "mfr.give.1": "Pengadaan, pemesanan, dan kontrak dari Incheon dan Seoul",
    "mfr.give.3": "Pesanan hanya setelah spek terkunci",
    "mfr.give.4": "Pengiriman uji, lalu volume berulang",
    "mfr.give.5": "Pembayaran hanya ke rekening perusahaan",
    "mfr.next.t": "Langkah berikutnya",
    "mfr.next.p": "Kirim produk, spek terkunci, kapasitas bulanan, dan kuantitas lot pertama. Kami membalas dengan lembar kunci spek.",
    "mfr.contact.t": "Kontak",
    "mfr.disc": "Hanya pengantar umum. Harga, stok, dan jadwal mengikuti penawaran saat pertanyaan. Brief ini tidak memuat mitra internal atau harga satuan kontrak. Kirim terpisah dari profil pembeli dan briefing perdagangan.",
    "process.eyebrow": "Proses",
    "process.title": "Dari pertanyaan hingga serah",
    "process.1t": "Tentukan kebutuhan",
    "process.1p": "Kunci produk, mutu/spek, volume, dan waktu.",
    "process.2t": "Pengadaan & inspeksi",
    "process.2p": "Amankan lot yang cocok dan verifikasi mutu.",
    "process.3t": "Pengapalan & serah",
    "process.3p": "Selaraskan dokumen kapal dan jadwal bongkar.",
    "process.4t": "Pasokan berulang",
    "process.4p": "Selaraskan stok dan jadwal untuk order berulang.",
    "contact.eyebrow": "Kontak",
    "contact.title": "Sebutkan produk\ndan kuantitas",
    "contact.lead": "Kirim produk, jumlah, dan lead time. Kami membalas ketersediaan dan kerangka syarat.",
    "contact.docs": "Lembar spek dan katalog dikirim setelah Anda bertanya.",
    "contact.email": "Email",
    "contact.addr": "Alamat",
    "contact.addr.vl": "7-15, Cheongna Hannae-ro 72beon-gil, Seo-gu, Incheon, Republic of Korea",
    "form.kicker": "Pertanyaan",
    "form.title": "Minta penawaran",
    "form.name": "Nama / perusahaan",
    "form.contact": "Telepon atau email",
    "form.contact.ph": "Telepon atau email",
    "form.item": "Produk yang diminati",
    "form.optRes": "Produk",
    "form.optDocs": "Dokumen",
    "form.item.copper": "Skrap tembaga",
    "form.item.brass": "Ingot kuningan",
    "form.item.alu": "Ingot aluminium",
    "form.item.sni": "Timah batangan",
    "form.item.nibar": "Batangan nikel",
    "form.item.wood": "Pelet kayu",
    "form.item.gold": "Emas",
    "form.item.palm": "Katalis sawit bekas",
    "form.item.pick": "Pilih item",
    "form.item.profile": "Profil perusahaan",
    "form.item.brief": "Briefing perdagangan sumber daya",
    "form.item.mfr": "Brief mitra untuk pabrik",
    "form.item.resdocs": "Semua dokumen (profil dan briefing)",
    "form.item.other": "Lainnya",
    "form.msg": "Pesan",
    "form.msg.ph": "Spek atau mutu, kuantitas perkiraan, lead time, dan lain-lain.",
    "form.submit": "Buka email pertanyaan",
    "form.note": "Ini membuka draf email ke han4797@gmail.com.",
    "form.error": "Harap isi nama/perusahaan, kontak, dan pesan.",
    "form.mail.subject": "[VL M&C] Pertanyaan — {item}",
    "form.mail.body": "Nama / perusahaan: {name}\nKontak: {contact}\nProduk: {item}\n\n{message}",
    "form.sample.prefill": "Kami ingin meminta sampel {item}. Mohon arahan soal kuantitas, lead time, dan kondisi instalasi.",
    "form.catalog.prefill": "Kami ingin meminta katalog dan lembar spek {item}. Kami akan menyampaikan spek dan tujuan penggunaan.",
    "menu.open": "Buka menu",
    "menu.close": "Tutup menu",
    "footer.blurb": "Asal Indonesia · spesifikasi, inspeksi, serah. VL M&amp;C.",
    "footer.explore": "Jelajahi",
    "footer.contact": "Kontak",
    "footer.top": "Kembali ke atas",
    "footer.fortune": "Ramalan Tahun Baru 2027",
    "strip.met.p": "Skrap tembaga · ingot kuningan · ingot aluminium · timah batangan · batangan nikel",
    "strip.ene.p": "Pelet kayu industri · solar EN590",
    "strip.min.p": "Emas · katalis sawit bekas",
    "panel.met.lead": "Skrap tembaga, ingot kuningan, ingot aluminium, timah batangan, dan batangan nikel, disesuaikan dengan grade dan kadar.",
    "panel.ene.lead": "Pelet kayu industri dan solar EN590, disesuaikan dengan kadar air, nilai kalor, dan sulfur. Solar ditawarkan sebagai parcel tanker Singapura.",
    "panel.min.lead": "Emas batangan Indonesia memakai acuan 99,99%. Katalis logam bekas dari proses sawit dan biofuel dipasok setelah uji kadar.",
  },
  zh: {
    "panel.pow.lead": "公用事业级光伏电站及电池储能（BESS），以 50 MW 标准区块重复布置、分阶段扩建。",
    "p.solar.t": "光伏电站",
    "p.solar.mt": "光伏发电",
    "p.solar.alt": "大型光伏电站的组件阵列",
    "p.solar.d": "按 50 MW 区块建设的光伏电站：N 型 TOPCon 双面组件、组串式逆变器、33/132 kV 变电站、LFP 电池储能与 SCADA 监控系统。区块重复布置，可扩展至数百 MW。",
    "p.solar.badge.dc": "组件容量",
    "p.solar.badge.ac": "逆变器输出",
    "p.solar.badge.bess": "储能容量",
    "p.solar.badge.cod": "开工至商业运行",
    "spec.module": "组件",
    "spec.inverter": "逆变器",
    "spec.mv": "升压",
    "spec.sub": "变电",
    "spec.storage": "储能",
    "spec.scada": "监控",
    "spec.yield": "发电量",
    "spec.site": "占地",
    "p.solar.mod.v": "700 Wp 级 N 型 TOPCon 双面",
    "p.solar.inv.v": "350 kW 组串式 × 145 台",
    "p.solar.mv.v": "6.6 MVA 箱变 × 8 座",
    "p.solar.sub.v": "63 MVA · 33/132 kV GIS",
    "p.solar.bess.v": "LFP 25 MW / 100 MWh",
    "p.solar.scada.v": "SCADA · PPC · 安防 · 气象",
    "p.solar.yield.v": "年约 100–110 GWh（估算）",
    "p.solar.site.v": "约 70–80 公顷",
    "p.solar.pdf": "电站构成说明 PDF",
    "p.solar.ask": "咨询该项目",
    "form.item.solar": "光伏发电",
    "idoc.pv.t": "光伏电站构成说明",
    "idoc.pv.p": "50 MW 区块 · 组件、逆变器、变电站、储能、监控 · 发电量与施工进度",
    "idoc.pv.ko": "韩文 PDF · 14 页",
    "form.item.en590": "EN590 柴油",
    "brief.en590.p": "EN 590 为欧洲车用柴油规格：硫含量 10 ppm、十六烷值不低于 51、密度 820–845 kg/m³、闪点高于 55°C。以新加坡船货 FOB 报价（CIF 可议），装船时独立检验。数量与价格以询价时的报价与检验为准。",
    "brief.en590.t": "EN590 柴油",
    "p.en590.alt": "EN590 柴油储罐码头",
    "p.en590.2": "交通 · 工业 · 发电",
    "p.en590.1": "EN 590 · ULSD",
    "p.en590.d": "以新加坡船货（tanker parcel）经营 EN 590 超低硫柴油。硫含量 10 ppm，十六烷值、密度与闪点按 EN 590 标准。装船时以独立检验的质量证书（CoQ）确认品质后，再商定付款条件。",
    "p.en590.t": "EN590 柴油",
    "p.en590.spec.port.v": "新加坡船货（tanker parcel）",
    "p.en590.spec.lot": "形态",
    "p.en590.spec.s.v": "10 ppm 上限",
    "p.en590.badge.port": "船货",
    "p.en590.badge.use": "交通 · 工业",
    "p.en590.badge.std": "欧洲规格",
    "p.en590.badge.s": "超低硫",
    "spec.std": "规格",
    "spec.s": "硫含量",
    "spec.cetane": "十六烷值",
    "spec.density": "密度",
    "spec.flash": "闪点",
    "spec.insp": "检验",
    "p.en590.spec.cet.v": "不低于 51",
    "p.en590.spec.den.v": "820–845 kg/m³ (15°C)",
    "p.en590.spec.fl.v": "高于 55°C",
    "p.en590.spec.term.v": "FOB 新加坡 · CIF 可议",
    "p.en590.spec.insp.v": "装船时独立检验（SGS · Intertek 等）",
    "hero.s2": "品项",
    "hero.lead": "面向 B2B 采购有色金属、能源、贵金属、催化剂、天然橡胶与水产品。先匹配牌号，再检验，按合同交付。",

    "strip.pow.t": "发电",
    "strip.pow.p": "50 MW 光伏区块 · 储能 · 2026 年 10 月起推进",
    "wa.label": "通过 WhatsApp 联系我们",
    "ceo.eyebrow": "CEO 致辞",
    "ceo.title": "CEO 致辞",
    "ceo.p1": "VL M&amp;C 以印尼产地为中心采购资源，并以规格与检验为前提交付。",
    "ceo.p2": "从有色金属到木颗粒、黄金与催化剂，我们在确认牌号与实货后再承诺交易。",
    "ceo.p3": "在贸易执行经验之上，我们亦推进发电事业。自然资源与电力是 VL M&amp;C 的两大支柱。",
    "ceo.p4": "交易规模由市场决定，交易价值由履约决定。承诺必守。",
    "ceo.p5": "告知品项与数量，我们将回复可行性与条件。",
    "ceo.sign": "VL M&amp;C 首席执行官",
    "idoc.t": "各品种供货简介",
    "idoc.lead": "按品种整理的等级、规格、交货条件和交易流程公开摘要（韩文·英文）。含价格条件的完整提案在签署保密协议（NDA）后发送。",
    "idoc.al.t": "铝锭",
    "idoc.al.p": "PT INALUM 原铝非合金锭 · JIS H2102 四个等级 · FOB Kuala Tanjung",
    "idoc.sn.t": "锡锭",
    "idoc.sn.p": "Grade A Sn 99.85% · Grade B Sn 99.90% · 现场核验后签约",
    skip: "跳至内容",
    "brand.tag": "Resources Trading",
    "nav.about": "公司",
    "nav.products": "品项",
    "nav.briefing": "资料",
    "nav.network": "产地",
    "prof.sec.eyebrow": "报告",
    "prof.sec.title": "可分享文件",
    "prof.sec.lead": "面向买方的介绍与简报，以及一页制造伙伴简报。需要时请索取。",
    "prof.tab.kind": "摘要 · 9页 PDF",
    "brief.tab.kind": "摘要 · 7页 PDF",
    "mfr.tab.kind": "全文 · 1页",
    "prof.toc.kicker": "目录",
    "prof.toc.t": "PDF 内容 · 共 9 页",
    "prof.toc.lead": "组织架构、品项详情、采购基地与贸易流程在各页有更详尽的说明。可直接打印交付。",
    "brief.toc.t": "PDF 内容 · 共 7 页",
    "brief.market.src": "上图数据为公开贸易统计摘要，将定期更新。",
    "prof.toc.01.t": "公司概览",
    "prof.toc.01.d": "VL M&C · VL M&amp;C",
    "prof.toc.02.t": "企业资料",
    "prof.toc.02.d": "主体、负责人、基地、业务范围与联系方式",
    "prof.toc.03.t": "组织与据点",
    "prof.toc.03.d": "仁川 · 首尔",
    "prof.toc.04.t": "职责分工",
    "prof.toc.04.d": "采购、检验、文件、清关、交付与索赔各由谁负责",
    "prof.toc.05.t": "运营原则",
    "prof.toc.05.d": "规格、检验与物流",
    "prof.toc.06.t": "产品范围",
    "prof.toc.06.d": "十一类品项，含描述、HS 编码与供应点",
    "prof.toc.07.t": "采购产地",
    "prof.toc.07.d": "印尼六大产地各自的角色",
    "prof.toc.08.t": "工作流程",
    "prof.toc.08.d": "四步执行流程",
    "prof.toc.09.t": "联系方式",
    "prof.toc.09.d": "韩国联系渠道及相关文件",
    "brief.toc.01.t": "执行摘要",
    "brief.toc.01.d": "检验先行、规格主导、分阶段扩量",
    "brief.toc.02.t": "市场背景",
    "brief.toc.02.d": "铜废料与木颗粒的需求背景",
    "brief.toc.03.t": "品项与合同要点",
    "brief.toc.03.d": "各品项在合同中锁定的内容",
    "brief.toc.04.t": "采购网络",
    "brief.toc.04.d": "瓜拉丹戎、邦加、爪哇、加里曼丹、苏拉威西、巴布亚",
    "brief.toc.05.t": "检验与交付",
    "brief.toc.05.d": "需求确认 → 采购与检验 → 物流 → 售后",
    "brief.toc.06.t": "如何开始",
    "brief.toc.06.d": "明确需求 → 报价 → 试运",
    "brief.toc.07.t": "联系方式",
    "brief.toc.07.d": "最快回复的询价格式",
    "nav.process": "流程",
    "nav.contact": "联系",
    "nav.inquiry": "索取报价",
    "hero.ny.tag": "2027 新年问候",
    "hero.ny.text": "感谢各位合作伙伴一路同行。新的一年，我们将继续以诚信回报您的信任。",
    "hero.eyebrow": "VL M&amp;C · Resources Trading",
    "hero.title1": "以印尼产地为起点",
    "hero.title2": "规格确认、检验后交付",
    "hero.cta1": "查看品项",
    "hero.cta2": "索取报价",
    "hero.s1": "产地",
    "hero.s3n": "仁川 · 首尔",
    "hero.s3": "采购 · 合同 · 检验 · 交付",
    "about.eyebrow": "公司",
    "about.title": "VL M&amp;C 是资源贸易公司",
    "about.p1": "我们以印尼产地为中心，采购并交付有色金属、木颗粒、EN590 柴油、黄金、棕榈废催化剂、天然橡胶与水产品。",
    "about.p2": "并非单纯经纪。先锁定牌号与规格，再按检验结果与合同条件交付。",
    "about.pr1t": "规格",
    "about.pr1p": "优先确定牌号、规格与成分。",
    "about.pr2t": "检验",
    "about.pr2p": "交付前核查数量与状态。",
    "about.pr3t": "物流",
    "about.pr3p": "从产地装船到卸货统一安排船期。",
    "about.cap": "采购、合同与交付由仁川 · 首尔推进。",
    "about.f1t": "业务",
    "about.f1d": "资源贸易 · 发电",
    "about.f2t": "品项",
    "about.f2d": "16 项",
    "about.f3t": "产地",
    "about.f3d": "6处",
    "about.f4t": "韩国",
    "about.f4d": "仁川 · 首尔",
    "partner.vl.en": "韩国",
    "partner.vl.role": "采购 · 下单 · 合同 · 检验 · 交付",
    "org.eyebrow": "组织",
    "org.title": "品项结构",
    "org.lead": "VL M&amp;C 直接经营四大品类。",
    "org.company.kicker": "VL M&C",
    "org.company.base": "资源贸易",
    "org.cargo": "经营品项",
    "org.desk.kr.t": "仁川 · 首尔",
    "org.met.en": "Metals",
    "org.met.t": "有色金属",
    "org.met.1": "废铜 · 黄铜锭",
    "org.met.2": "铝锭 · 锡锭",
    "org.met.3": "镍条",
    "org.ene.en": "Energy",
    "org.ene.t": "能源",
    "org.ene.1": "工业木颗粒",
    "org.ene.2": "EN590 柴油",
    "org.ene.3": "新加坡船货（tanker parcel）",
    "org.min.en": "Precious · Catalyst",
    "org.min.t": "贵金属 · 催化剂",
    "org.min.1": "黄金 · 棕榈废催化剂",
    "org.min.2": "金条 99.99%",
    "org.min.3": "化验后供应",
    "prof.tag": "公司简介 · Resources Trading",
    "prof.cover.title": "从产地到交付",
    "prof.lead": "VL M&amp;C 从事资源贸易。我们为有色金属废料、铝锭、工业木颗粒、EN590 柴油、黄金与棕榈废催化剂匹配牌号、质量与物流。",
    "prof.meta": "2026 · 面向买方与合作伙伴 · 仁川 · 首尔",
    "prof.about.kicker": "关于",
    "prof.about.t": "公司",
    "prof.about.p": "VL M&amp;C 是资源贸易公司。",
    "prof.about.box": "非单纯经纪。我们优先匹配牌号，再按检验结果交付。",
    "prof.th.field": "项目",
    "prof.th.value": "详情",
    "prof.field.name": "名称",
    "prof.field.vlbase": "韩国基地",
    "prof.field.scope": "业务范围",
    "prof.field.scopev": "资源贸易 / B2B 采购、检验、进出口、交付、发电事业",
    "prof.field.items": "经营资源品项",
    "prof.disc": "本简介为一般性指引。价格、库存与船期以询价时的报价与检验为准。进出口许可在签约前与报关行及当地法规确认。",
    "div.res.d": "铜废料 · 黄铜锭 · 铝锭 · 锡锭 · 镍条 · 木颗粒 · EN590 柴油 · 黄金 · 棕榈废催化剂",
    "products.eyebrow": "货物",
    "products.title": "供应品项",
    "products.lead": "有色金属、能源、贵金属与催化剂、天然橡胶、水产品。请在此查看核心规格，目录于询价后发送。",
    "network.eyebrow": "产地",
    "network.title": "印度尼西亚产地",
    "network.lead": "铝来自瓜拉丹戎，锡锭来自邦加，黄铜来自爪哇，木颗粒来自加里曼丹，镍来自苏拉威西，铜废料来自巴布亚。港口枢纽为雅加达。",
    "network.map.alt": "印度尼西亚地图标注：瓜拉丹戎的铝、邦加锡、爪哇黄铜、加里曼丹木颗粒、苏拉威西镍、巴布亚铜，以及雅加达枢纽",
    "network.legend.resource": "资源采购",
    "network.tag.resourceHub": "资源枢纽",
    "network.tag.aluminum": "铝",
    "network.tag.tin": "锡",
    "network.tag.brass": "黄铜",
    "network.tag.wood": "木颗粒",
    "network.tag.copper": "铜",
    "network.tag.nickel": "镍",
    "network.ktn": "瓜拉丹戎",
    "network.ktn.country": "印度尼西亚",
    "network.ktn.desc": "北苏门答腊 INALUM 原生铝",
    "network.bangka": "邦加",
    "network.bangka.country": "印度尼西亚",
    "network.bangka.desc": "邦加–勿里洞锡锭供应枢纽",
    "network.jawa": "爪哇",
    "network.jawa.country": "印度尼西亚",
    "network.jawa.desc": "爪哇黄铜锭供应枢纽",
    "network.kalimantan": "加里曼丹",
    "network.kalimantan.country": "印尼",
    "network.kalimantan.desc": "婆罗洲木颗粒供应枢纽",
    "network.sulawesi": "苏拉威西",
    "network.sulawesi.country": "印尼",
    "network.sulawesi.desc": "苏拉威西镍供应枢纽",
    "network.papua": "巴布亚",
    "network.papua.country": "印尼",
    "network.papua.desc": "巴布亚铜供应枢纽",
    "network.indonesia": "雅加达",
    "network.indonesia.country": "印尼",
    "network.indonesia.desc": "印尼资源供应的爪哇港口枢纽",
    "track.badge": "示例",
    "track.title": "交易流程示例",
    "track.lead": "选择示例编号，即可在地图上查看从印尼产地到雅加达枢纽的交易流程。所示船舶和货物并非真实信息。",
    "track.label": "示例编号",
    "track.ph": "VL-PAP-2608-001",
    "track.go": "查看流程",
    "track.samples": "示例编号",
    "track.note": "画面中的船名、编号和航线仅为说明用示例。实际船期与 ETA 将在签约后依据船公司或货代资料提供。",
    "track.unknown": "该编号不是示例编号，请从下方示例中选择。",
    "track.hud.bl": "提单",
    "track.hud.vessel": "船舶",
    "track.hud.cargo": "货物",
    "track.hud.route": "航线",
    "track.status.search": "查询中",
    "track.status.depart": "已离港",
    "track.status.transit": "在途",
    "track.status.arrive": "即将到港",
    "track.status.done": "已到港",
    "track.cargo.cu": "铜废料",
    "track.cargo.wood": "木颗粒",
    "track.vessel.pap": "MV VL PAPUA",
    "track.vessel.kal": "MV VL BORNEO",
    "track.route.pap": "巴布亚 → 雅加达",
    "track.route.kal": "加里曼丹 → 雅加达",
    "hall.res.kicker": "资源数字展厅",
    "org.sea.t": "水产品",
    "org.sea.en": "Seafood",
    "org.sea.1": "龙虾 · 干海参 · 东风螺",
    "org.sea.2": "虾 · 蟹 · 金枪鱼加工品",
    "org.sea.3": "核对卫生与原产地文件后供应",
    "strip.sea.p": "龙虾 · 干海参 · 东风螺 · 虾与蟹 · 金枪鱼加工品",
    "panel.sea.lead": "印尼产水产品。仅经营养殖或加工记录及卫生、原产地文件已确认的批次。",
    "p.lob.t": "龙虾",
    "p.lob.d": "供应印尼养殖活龙虾（锦绣龙虾等）。不经营龙虾苗。",
    "p.lob.badge.live": "活龙虾",
    "p.lob.badge.farm": "养殖",
    "p.lob.badge.grade": "重量分级",
    "p.lob.badge.air": "空运",
    "p.lob.1": "Panulirus ornatus 等",
    "p.lob.2": "活体 · 空运",
    "p.lob.3": "养殖记录 · 重量分级",
    "p.lob.4": "卫生证书 · 原产地证书",
    "p.hae.t": "干海参",
    "p.hae.d": "供应印尼干海参，按品种、规格与干燥程度匹配。CITES 列管品种仅经营许可文件齐全的批次。",
    "p.hae.badge.dried": "干品",
    "p.hae.badge.size": "按头/公斤",
    "p.hae.badge.moi": "水分基准",
    "p.hae.badge.cites": "CITES 核对",
    "p.hae.1": "按品种分级",
    "p.hae.2": "干品",
    "p.hae.3": "规格（头/公斤）· 水分",
    "p.hae.4": "CITES（列管品种）· 卫生证书",
    "p.shr.t": "虾 · 蟹",
    "p.shr.d": "供应印尼冷冻养殖虾（南美白对虾等）与梭子蟹等蟹类。虾与蟹分别确定规格与合同。",
    "p.shr.1": "南美白对虾 · 梭子蟹等",
    "p.shr.2": "冷冻",
    "p.shr.3": "规格 · 加工形态",
    "p.shr.4": "残留检测 · 卫生证书",
    "p.gol.t": "东风螺",
    "p.gol.d": "供应印尼东风螺（Babylonia spirata），仅限在韩国食药处登记的当地加工厂产品。",
    "p.gol.1": "Babylonia spirata",
    "p.gol.2": "冷冻 · 加工品",
    "p.gol.3": "规格 · 加工形态",
    "p.gol.4": "韩国食药处登记加工厂",
    "p.tuna.t": "金枪鱼加工品",
    "p.tuna.d": "供应印尼认证加工厂的金枪鱼加工品（罐头、软包装、鱼片等）。不经营原鱼。",
    "p.tuna.1": "罐头 · 软包装 · 鱼片",
    "p.tuna.2": "加工成品",
    "p.tuna.3": "认证加工厂 · 捕捞记录",
    "p.tuna.4": "卫生证书 · 原产地证书",
    "form.item.lob": "龙虾",
    "form.item.hae": "干海参",
    "form.item.shr": "虾 · 蟹",
    "form.item.gol": "东风螺",
    "form.item.tuna": "金枪鱼加工品",
    "org.agri.t": "农产原料",
    "strip.agri.p": "天然橡胶 · SIR · RSS",
    "panel.agri.lead": "印尼产天然橡胶。仅供应质量指标与包装已按合同确认的批次。",
    "p.rub.t": "天然橡胶",
    "p.rub.d": "来自印尼苏门答腊与加里曼丹种植园的天然橡胶。范围包括标准胶（SIR 20 等牌号）与烟胶片（RSS），牌号以装运前质量检验确认。",
    "p.rub.alt": "装上卡车的天然橡胶烟胶片（RSS）",
    "p.rub.1": "SIR 20 · SIR 10 · RSS",
    "p.rub.2": "印尼苏门答腊 · 加里曼丹",
    "p.rub.3": "杂质 · 灰分 · 挥发分 · Po · PRI",
    "p.rub.4": "胶包包装 · 装运前检验",
    "p.rub.badge.sir": "标准胶",
    "p.rub.badge.rss": "烟胶片",
    "p.rub.badge.origin": "印尼",
    "p.rub.badge.bale": "胶包",
    "form.item.rub": "天然橡胶",
    "spec.form": "形态",
    "spec.mark": "钢印",
    "spec.grade": "牌号",
    "spec.ctrl": "控制",
    "spec.use": "用途",
    "spec.match": "匹配",
    "spec.prio": "优先级",
    "spec.type": "类型",
    "spec.basis": "基准",
    "spec.src": "来源",
    "spec.loop": "循环",
    "p.catalog": "索取目录",
    "p.copper.badge.metal": "有色金属",
    "p.copper.badge.form": "线材 · 管材",
    "p.copper.badge.grade": "国际牌号",
    "p.copper.badge.use": "电力 · 建筑",
    "p.copper.spec.grade.v": "Millberry · Birch 等",
    "p.copper.spec.use.v": "电气 · 建筑 · 制造",
    "spec.origin": "产地",
    "spec.term": "条件",
    "p.alu.badge.metal": "原生锭",
    "p.alu.badge.grade": "H2102",
    "p.alu.badge.assay": "S1-B",
    "p.alu.badge.flow": "G1",
    "p.alu.spec.use.v": "瓜拉丹戎 · INALUM",
    "p.alu.spec.prio.v": "非合金锭 · 22.7 kg",
    "p.sni.badge.metal": "锡锭",
    "p.sni.badge.form": "金属锭",
    "p.sni.badge.a": "制造标准",
    "p.sni.badge.b": "邦加·廖内",
    "p.sni.spec.form.v": "锭",
    "p.sni.spec.cert.v": "逐批质保书",
    "p.wood.badge.fuel": "生物质",
    "p.wood.badge.moi": "水分规格",
    "p.wood.badge.cal": "热值规格",
    "p.wood.badge.use": "锅炉 · 发电",
    "p.wood.spec.ctrl.v": "水分 · 热值 · 粒径",
    "p.wood.spec.form.v": "工业木颗粒",
    "p.copper.t": "铜废料",
    "p.copper.d": "经营国际牌号铜废料，如线材、Millberry、Birch 等。产地为印度尼西亚巴布亚。",
    "p.copper.1": "线材 / 铜管 / 母线",
    "p.copper.2": "牌号分拣与杂质控制",
    "p.alu.t": "铝锭",
    "p.alu.d": "北苏门答腊瓜拉丹戎 INALUM 的原生非合金铝锭。重熔后用于汽车零件、建材与挤压原料。",
    "p.alu.1": "S1-A · S1-B · S2 · G1",
    "p.alu.2": "99.92 · 99.90 · 99.85 · 99.70%",
    "p.sni.t": "锡锭",
    "p.sni.d": "供应印尼精炼锡锭。这是金属锭，与锡矿分开。",
    "p.sni.1": "Sn 99.85% · 99.90%",
    "p.sni.2": "邦加 · 廖内群岛",
    "p.nibar.t": "镍条",
    "p.nibar.d": "印度尼西亚产小型镍条，表面有 MAKO 钢印。一份参考样品的镍含量为 98.56%。这不是 LME Nickel Class 1（镍不低于 99.80%）的标准。装运货物的品位与重量以装船前检验和询价时的报价为准。",
    "p.nibar.1": "MAKO",
    "p.nibar.2": "印度尼西亚",
    "p.nibar.3": "小型条",
    "p.nibar.4": "参考样品 Ni 98.56%",
    "p.nibar.note": "该数值来自一份样品，并不表示整批货物品位与重量相同。",
    "p.nibar.badge.mark": "钢印",
    "p.nibar.badge.origin": "印度尼西亚",
    "p.nibar.badge.form": "小型条",
    "p.nibar.badge.ni": "样品 Ni %",
    "p.nibar.gallery": "镍条照片",
    "p.nibar.thumb.stack": "查看三块镍条",
    "p.nibar.thumb.side": "查看厚度",
    "p.nibar.alt.stack": "三块带 MAKO 钢印的镍条",
    "p.nibar.alt.side": "镍条厚度",
    "p.brass.t": "黄铜锭",
    "p.brass.d": "印度尼西亚产黄铜（铜锌）铸造锭。现场手持 XRF 参考读数为铜约 61.4%、锌约 32%。这不是独立质保书。装运货物的品位与重量以装船前检验和询价时的报价为准。",
    "p.brass.1": "铸造锭 · 编织袋",
    "p.brass.2": "印度尼西亚",
    "p.brass.3": "现场 XRF 约 61.4%",
    "p.brass.4": "现场 XRF 约 32%",
    "p.brass.note": "该数值来自一次现场手持 XRF 读数，不是独立质保书，并不表示整批货物品位与重量相同。",
    "p.brass.badge.metal": "黄铜锭",
    "p.brass.badge.origin": "印度尼西亚",
    "p.brass.badge.cu": "现场 XRF Cu %",
    "p.brass.badge.zn": "现场 XRF Zn %",
    "p.brass.gallery": "黄铜锭照片",
    "p.brass.thumb.1": "查看袋装锭",
    "p.brass.thumb.2": "查看另一角度",
    "p.brass.alt.1": "编织袋中的黄铜铸造锭",
    "p.brass.alt.2": "黄铜铸造锭另一角度",
    "p.wood.t": "木颗粒",
    "p.wood.d": "面向工业锅炉与发电的生物质燃料，按水分、热值与粒径规格供应。",
    "p.wood.1": "工业与发电燃料",
    "p.wood.2": "可再生能源原料",
    "p.gold.t": "黄金",
    "p.gold.d": "供应印度尼西亚黄金。金条与锭的基准成色为99.99%（999.9）。首饰合金与金条成色分开。精炼厂、重量与序列号以询价时的报价为准。",
    "p.gold.alt": "金条",
    "p.gold.badge.fineness": "金条成色",
    "p.gold.badge.origin": "印度尼西亚",
    "p.gold.badge.form": "金条 · 锭",
    "p.gold.badge.check": "精炼 · 序列号",
    "p.gold.1": "99.99% · 999.9",
    "p.gold.2": "印度尼西亚",
    "p.gold.3": "金条 · 锭",
    "p.gold.4": "精炼厂 · 重量 · 序列号",
    "p.palm.t": "棕榈废催化剂",
    "p.palm.d": "来自印尼棕榈油与生物燃料工艺的废金属催化剂。范围包括镍硬化催化剂，以及用于HVO与SAF的Ni-Mo / Co-Mo催化剂。金属含量以装船前独立检验确定，出口遵循适用许可程序。",
    "p.palm.alt": "棕榈油工艺废催化剂",
    "p.palm.badge.ni": "硬化催化剂",
    "p.palm.badge.hvo": "HVO · SAF",
    "p.palm.badge.origin": "印度尼西亚",
    "p.palm.badge.assay": "含量结算",
    "p.palm.1": "镍硬化 · Ni-Mo / Co-Mo",
    "p.palm.2": "印尼棕榈油 · 生物燃料",
    "p.palm.3": "文件与认证分析一致的货量",
    "p.palm.4": "装船前按含量结算",
    "p.doc.profile": "公司简介",
    "p.doc.brief": "资源贸易简报",
    "p.doc.mfr": "制造商合作伙伴简介",
    "p.ask": "咨询此品项",
    "brief.tag": "VL M&C · Resources Trading",
    "brief.cover.title": "连接资源与一线的供应简报",
    "brief.cover.meta": "VL-RES-BRIEF · Rev. 2026.08 · 面向买方与合作伙伴",
    "brief.intro": "我们在印度尼西亚采购铜废料、黄铜锭、铝锭、锡锭、镍条、木颗粒、黄金与棕榈废催化剂。EN590 柴油以新加坡船货（tanker parcel）询价。价格与库存以询价时的报价与检验为准。",
    "brief.s1": "经营品项",
    "brief.s2": "资源产地",
    "brief.s3": "Incheon · Seoul",
    "brief.s4": "试运后扩量",
    "brief.market.t": "市场背景",
    "brief.cu.t": "铜废料",
    "brief.cu.p": "韩国 2025 年进口 HS 7404 约 323,000 MT，2026 年上半年约 176,000 MT。国际牌号如线材与 Millberry，以及水分与杂质控制，是贸易核心。",
    "brief.wood.t": "木颗粒",
    "brief.wood.p": "韩国 2025 年进口约 393 万 MT。印尼供应约 90 万 MT（23%），为核心产地。水分、热值与灰分纳入合同条款。",
    "brief.disclaimer": "此为公开简报，不含交易对手与合同价格。可与公司简介一并转发。",
    "mfr.tag": "Producer Partner Brief · Resources",
    "mfr.cover.title": "面向生产伙伴的协作说明",
    "mfr.cover.meta": "VL-MFR-BRIEF · Rev. 2026.08 · 面向制造商 · 1 页",
    "mfr.lead": "VL M&amp;C 采购并交付资源。本页面向生产伙伴，在报价前使用。",
    "mfr.s1": "资源品项",
    "mfr.s2": "采购产地",
    "mfr.s3": "韩国据点",
    "mfr.s4": "装船前检验",
    "mfr.who.t": "据点",
    "mfr.vl.p": "VL M&amp;C 韩国总部。",
    "mfr.range.t": "采购范围",
    "mfr.range.res.t": "十一类产品",
    "mfr.range.res.p": "铜废料 · 黄铜锭 · 铝锭 · 锡锭 · 镍条 · 木颗粒 · EN590 柴油 · 黄金 · 棕榈废催化剂",
    "mfr.how.t": "合作方式",
    "mfr.how.1t": "锁定规格",
    "mfr.how.1p": "下单前锁定牌号、化验或 BOM。",
    "mfr.how.2t": "样品 · 检验",
    "mfr.how.2p": "确认样品或指定检验方。",
    "mfr.how.3t": "试运",
    "mfr.how.3p": "首批验证质量后扩量。",
    "mfr.how.4t": "重复供应",
    "mfr.how.4p": "合同内约定排期、包装与售后。",
    "mfr.ask.t": "我们需要什么 / 我们提供什么",
    "mfr.need.t": "来自制造商",
    "mfr.need.1": "与确认样品或化验一致的锁定规格",
    "mfr.need.2": "明确的月产能与交期",
    "mfr.need.3": "PSI 或指定检验方进场权限",
    "mfr.need.4": "出口包装、文件、PI 上的 Incoterms",
    "mfr.need.5": "在合同中写明结算依据与检验方法",
    "mfr.give.t": "我们负责的部分",
    "mfr.give.1": "在仁川与首尔负责采购、下单与合同",
    "mfr.give.3": "规格锁定后方下单",
    "mfr.give.4": "试运后重复批量",
    "mfr.give.5": "仅向公司账户付款",
    "mfr.next.t": "下一步",
    "mfr.next.p": "发送品项、锁定规格、月产能与首批数量。我们将回复规格锁定表。",
    "mfr.contact.t": "联系方式",
    "mfr.disc": "仅为一般介绍。价格、库存与船期以询价时报价为准。本简介不含内部交易对手与合同单价。请与买方简介及贸易简报分开发送。",
    "process.eyebrow": "流程",
    "process.title": "从询价到交付",
    "process.1t": "明确需求",
    "process.1p": "先锁定品项、牌号/规格、数量与交期。",
    "process.2t": "采购与检验",
    "process.2p": "落实匹配货源并核实质量。",
    "process.3t": "装运与交付",
    "process.3p": "对齐装运文件与卸货时间。",
    "process.4t": "持续供应",
    "process.4p": "重复订单同步库存与船期。",
    "contact.eyebrow": "联系",
    "contact.title": "告知品项\n与数量",
    "contact.lead": "请告知品项、数量与交期。我们回复可供情况并概述条款。",
    "contact.docs": "规格表与目录于询价后发送。",
    "contact.email": "邮箱",
    "contact.addr": "地址",
    "contact.addr.vl": "7-15, Cheongna Hannae-ro 72beon-gil, Seo-gu, Incheon, Republic of Korea",
    "form.kicker": "询价",
    "form.title": "索取报价",
    "form.name": "姓名 / 公司",
    "form.contact": "电话或邮箱",
    "form.contact.ph": "电话或邮箱",
    "form.item": "意向品项",
    "form.optRes": "产品",
    "form.optDocs": "文件",
    "form.msg": "留言",
    "form.msg.ph": "规格或牌号、预计数量、交期等",
    "form.submit": "打开邮件询价",
    "form.note": "将打开发送至 han4797@gmail.com 的邮件草稿。",
    "form.error": "请填写姓名/公司、联系方式与留言。",
    "form.mail.subject": "[VL M&C] 询价 — {item}",
    "form.mail.body": "姓名 / 公司：{name}\n联系方式：{contact}\n品项：{item}\n\n{message}",
    "form.sample.prefill": "我们希望申请 {item} 样品。请告知数量、交期与安装条件。",
    "form.catalog.prefill": "请发送 {item} 的目录与规格表。我们将提供所需规格与用途。",
    "menu.open": "打开菜单",
    "menu.close": "关闭菜单",
    "brand.home": "VL M&C 首页",
    "nav.main": "主菜单",
    "materials.label": "产品预览",
    "tablist.products": "产品分类",
    "tablist.docs": "可分享文件",
    "lang.group": "语言",
    "lang.ko": "韩语",
    "lang.id": "印尼语",
    "lang.en": "English",
    "form.item.copper": "铜废料",
    "form.item.brass": "黄铜锭",
    "form.item.alu": "铝锭",
    "form.item.sni": "锡锭",
    "form.item.nibar": "镍条",
    "form.item.wood": "木颗粒",
    "form.item.gold": "黄金",
    "form.item.palm": "棕榈废催化剂",
    "form.item.pick": "请选择品类",
    "form.item.profile": "公司简介",
    "form.item.brief": "资源贸易简报",
    "form.item.mfr": "制造商合作伙伴简介",
    "form.item.resdocs": "全部资料（简介与简报）",
    "form.item.other": "其他",
    "footer.blurb": "印尼产地 · 规格确认、检验后交付。VL M&amp;C。",
    "footer.explore": "探索",
    "footer.contact": "联系",
    "footer.top": "返回顶部",
    "footer.fortune": "2027 新年运势",
    "lang.zh": "中文",
    "strip.met.p": "铜废料 · 黄铜锭 · 铝锭 · 锡锭 · 镍条",
    "strip.ene.p": "工业木颗粒 · EN590 柴油",
    "strip.min.p": "黄金 · 棕榈废催化剂",
    "panel.met.lead": "铜废料、黄铜锭、铝锭、锡锭与镍条，按等级与成分匹配。",
    "panel.ene.lead": "工业木颗粒与 EN590 柴油，按含水率、热值与硫含量匹配。柴油为新加坡船货（tanker parcel）。",
    "panel.min.lead": "印尼金条以99.99%为基准。棕榈油与生物燃料工艺的废金属催化剂在化验后供应。",
  }
};

const header = document.getElementById("header");
const nav = document.getElementById("nav");
const overlay = document.getElementById("navOverlay");
const menuBtn = document.getElementById("menuBtn");
const langButtons = Array.from(document.querySelectorAll("[data-lang]"));
const year = document.getElementById("year");
const form = document.getElementById("inquiryForm");
const formNote = document.getElementById("formNote");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const tabs = Array.from(document.querySelectorAll(".tab"));
const panels = {
  metals: document.getElementById("panel-metals"),
  energy: document.getElementById("panel-energy"),
  minerals: document.getElementById("panel-minerals"),
  agri: document.getElementById("panel-agri"),
  seafood: document.getElementById("panel-seafood"),
  power: document.getElementById("panel-power")
};
const itemPart = {
  copper: "metals",
  brass: "metals",
  aluminum: "metals",
  nibar: "metals",
  wood: "energy",
  en590: "energy",
  gold: "minerals",
  palmcat: "minerals",
  rubber: "agri",
  lobster: "seafood",
  seacucumber: "seafood",
  shrimp: "seafood",
  golbaengi: "seafood",
  tuna: "seafood",
  solar: "power"
};

const LANGS = ["ko", "id", "en", "zh"];
const HTML_LANG = { ko: "ko", id: "id", en: "en", zh: "zh-CN" };

function queryLang() {
  const q = String(new URLSearchParams(location.search).get("lang") || "").toLowerCase();
  return LANGS.includes(q) ? q : "";
}

function detectLang() {
  const fromQuery = queryLang();
  if (fromQuery) return fromQuery;
  const saved = localStorage.getItem(LANG_KEY);
  if (LANGS.includes(saved)) return saved;
  const navLang = String(navigator.language || "").toLowerCase();
  if (navLang.startsWith("id")) return "id";
  if (navLang.startsWith("en")) return "en";
  if (navLang.startsWith("zh")) return "zh";
  if (navLang.startsWith("ko")) return "ko";
  return "ko";
}

let lang = detectLang();
let menuOpen = false;

if (year) year.textContent = String(new Date().getFullYear());

/* ---------- Sticky header ---------- */
function syncHeader() {
  const y = window.scrollY;
  header.classList.toggle("is-scrolled", y > 12);
  header.classList.toggle("is-compact", y > 80);
}

window.addEventListener("scroll", syncHeader, { passive: true });
syncHeader();

/* ---------- Reveal (Intersection Observer) ---------- */
function revealNow(root) {
  const scope = root || document;
  if (scope.classList && scope.classList.contains("reveal")) {
    scope.classList.add("is-visible");
  }
  scope.querySelectorAll(".reveal").forEach((el) => {
    el.classList.add("is-visible");
  });
}

function initReveal() {
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealNow(document);
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px -24px 0px" }
  );

  document.querySelectorAll(".reveal").forEach((el) => {
    if (el.closest(".tab-panel[hidden], .profile-sheet[hidden]")) return;
    io.observe(el);
  });
}

initReveal();

/* ---------- Mobile menu ---------- */
function setMenu(open) {
  menuOpen = open;
  nav.classList.toggle("is-open", open);
  menuBtn.classList.toggle("is-open", open);
  header.classList.toggle("is-open", open);
  document.body.classList.toggle("is-menu-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", dict()[open ? "menu.close" : "menu.open"]);
  if (overlay) {
    if (open) overlay.hidden = false;
    overlay.classList.toggle("is-open", open);
    if (!open) {
      overlay.addEventListener("transitionend", () => {
        if (!menuOpen) overlay.hidden = true;
      }, { once: true });
    }
  }
}

menuBtn.addEventListener("click", () => setMenu(!menuOpen));
if (overlay) overlay.addEventListener("click", () => setMenu(false));

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuOpen) setMenu(false);
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 1024 && menuOpen) setMenu(false);
});

/* ---------- Smooth in-page scroll ---------- */
function scrollToHash(hash) {
  const id = String(hash || "").replace("#", "");
  if (!id) return;
  const node = document.getElementById(id);
  if (!node) return;
  node.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
}

document.querySelectorAll('a[href^="#"]:not([data-goto])').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const href = anchor.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    setMenu(false);
    history.replaceState(null, "", href);
    goToItem(href);
  });
});

/* ---------- Active nav ---------- */
const sectionIds = ["network", "process", "products", "about", "profile", "contact"];

function syncActiveNav() {
  const marker = window.scrollY + header.offsetHeight + 48;
  let current = "";
  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= marker) current = id;
  });
  nav.querySelectorAll("a").forEach((link) => {
    const href = link.getAttribute("href") || "";
    link.classList.toggle("is-current", href === `#${current}`);
  });
}

window.addEventListener("scroll", syncActiveNav, { passive: true });

/* ---------- Product tabs ---------- */
function activateTab(name, { focusTab = false } = {}) {
  if (!panels[name]) return;

  tabs.forEach((tab) => {
    const on = tab.dataset.tab === name;
    tab.classList.toggle("is-active", on);
    tab.setAttribute("aria-selected", String(on));
    tab.tabIndex = on ? 0 : -1;
    if (on && focusTab) tab.focus();
  });

  Object.keys(panels).forEach((key) => {
    const panel = panels[key];
    if (!panel) return;
    panel.hidden = key !== name;
  });

  revealNow(panels[name]);
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateTab(tab.dataset.tab));
  tab.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : -1;
    const next = tabs[(index + step + tabs.length) % tabs.length];
    activateTab(next.dataset.tab, { focusTab: true });
  });
});

/* ---------- Company profile / briefing sheets ---------- */
const sheetTabs = Array.from(document.querySelectorAll(".sheet-tab"));
const sheets = {
  profile: document.getElementById("sheet-profile"),
  briefing: document.getElementById("sheet-briefing"),
  mfr: document.getElementById("sheet-mfr")
};

function activateSheet(name, { focusTab = false } = {}) {
  if (!sheets[name]) return;

  sheetTabs.forEach((tab) => {
    const on = tab.dataset.sheet === name;
    tab.classList.toggle("is-active", on);
    tab.setAttribute("aria-selected", String(on));
    tab.tabIndex = on ? 0 : -1;
    if (on && focusTab) tab.focus();
  });

  Object.keys(sheets).forEach((key) => {
    const sheet = sheets[key];
    if (!sheet) return;
    sheet.hidden = key !== name;
  });

  revealNow(sheets[name]);
}

sheetTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateSheet(tab.dataset.sheet));
  tab.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : -1;
    const next = sheetTabs[(index + step + sheetTabs.length) % sheetTabs.length];
    activateSheet(next.dataset.sheet, { focusTab: true });
  });
});

function goToItem(hash) {
  const id = String(hash || "").replace("#", "");
  if (!id) return;
  if (id === "library") {
    history.replaceState(null, "", "#products");
    requestAnimationFrame(() => scrollToHash("products"));
    return;
  }
  if (id === "briefing") {
    activateSheet("briefing");
    requestAnimationFrame(() => scrollToHash("profile"));
    return;
  }
  if (id === "mfr" || id === "manufacturer") {
    activateSheet("mfr");
    requestAnimationFrame(() => scrollToHash("profile"));
    return;
  }
  if (id === "profile") activateSheet("profile");
  if (itemPart[id]) activateTab(itemPart[id]);
  requestAnimationFrame(() => scrollToHash(id === "briefing" ? "profile" : id));
}

document.querySelectorAll("[data-goto]").forEach((el) => {
  el.addEventListener("click", (event) => {
    activateTab(el.dataset.goto);
    const href = el.getAttribute("href") || "";
    if (!href.startsWith("#")) return;
    event.preventDefault();
    setMenu(false);
    history.replaceState(null, "", href);
    requestAnimationFrame(() => goToItem(href));
  });
});

window.addEventListener("hashchange", () => goToItem(location.hash));

if (location.hash === "#briefing") {
  activateSheet("briefing");
  requestAnimationFrame(() => scrollToHash("profile"));
} else if (location.hash === "#mfr" || location.hash === "#manufacturer") {
  activateSheet("mfr");
  requestAnimationFrame(() => scrollToHash("profile"));
} else if (location.hash === "#library") {
  history.replaceState(null, "", "#products");
  requestAnimationFrame(() => scrollToHash("products"));
} else if (location.hash && itemPart[location.hash.replace("#", "")]) {
  activateTab(itemPart[location.hash.replace("#", "")]);
  requestAnimationFrame(() => goToItem(location.hash));
}

/* ---------- i18n ---------- */
function dict() {
  return i18n[lang] || i18n.ko;
}

const SITE_ORIGIN = "https://vlmnc.net/";

/* Keeps rel=canonical pointing at the URL that actually serves this language,
   so the hreflang alternates in <head> stay reciprocal. */
function syncCanonical() {
  const link = document.getElementById("canonicalLink");
  if (!link) return;
  link.setAttribute("href", queryLang() ? `${SITE_ORIGIN}?lang=${lang}` : SITE_ORIGIN);
}

function applyLang(next) {
  lang = LANGS.includes(next) ? next : "ko";
  const copy = dict();
  document.documentElement.lang = HTML_LANG[lang] || "ko";
  syncCanonical();
  langButtons.forEach((btn) => {
    const on = btn.getAttribute("data-lang") === lang;
    btn.classList.toggle("is-active", on);
    btn.setAttribute("aria-pressed", String(on));
  });
  menuBtn.setAttribute("aria-label", copy[menuOpen ? "menu.close" : "menu.open"]);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = copy[el.getAttribute("data-i18n")];
    if (!value) return;
    if (el.tagName === "OPTION") {
      el.textContent = value;
      return;
    }
    el.innerHTML = value.replace(/\n/g, "<br>");
  });

  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    const value = copy[el.getAttribute("data-i18n-ph")];
    if (value) el.setAttribute("placeholder", value);
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const value = copy[el.getAttribute("data-i18n-alt")];
    if (value) el.setAttribute("alt", value);
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const value = copy[el.getAttribute("data-i18n-aria")];
    if (value) el.setAttribute("aria-label", value);
  });

  document.querySelectorAll("[data-gallery]").forEach((gallery) => {
    const active = gallery.querySelector("[data-gallery-src].is-active");
    const main = gallery.querySelector("[data-gallery-main]");
    const key = active?.getAttribute("data-i18n-gallery-alt");
    if (main && key && copy[key]) main.setAttribute("alt", copy[key]);
  });

  const optRes = document.getElementById("optgResource");
  const optDocs = document.getElementById("optgDocs");
  if (optRes && copy["form.optRes"]) optRes.label = copy["form.optRes"];
  if (optDocs && copy["form.optDocs"]) optDocs.label = copy["form.optDocs"];
  refreshTrackCopy();
}

/* ---------- Shipment tracking demo (mock) ---------- */
const TRACK_MAP = { w: 1280, h: 720 };
const trackSamplesEl = document.getElementById("trackSamples");

function pctToVb(x, y) {
  return [x / 100 * TRACK_MAP.w, y / 100 * TRACK_MAP.h];
}

function curvePath(pts) {
  const vb = (pts || []).map(([x, y]) => pctToVb(x, y));
  if (vb.length < 2) return "";
  const fmt = (p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  if (vb.length === 2) return `M ${fmt(vb[0])} L ${fmt(vb[1])}`;
  let d = `M ${fmt(vb[0])}`;
  for (let i = 0; i < vb.length - 1; i += 1) {
    const p0 = vb[Math.max(0, i - 1)];
    const p1 = vb[i];
    const p2 = vb[i + 1];
    const p3 = vb[Math.min(vb.length - 1, i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${fmt(c1)} ${fmt(c2)} ${fmt(p2)}`;
  }
  return d;
}

const TRACK_SAMPLES = {
  "VL-PAP-2608-001": {
    vessel: "track.vessel.pap",
    cargo: "track.cargo.cu",
    route: "track.route.pap",
    pins: ["pap", "jkt"],
    duration: 8000,
    points: [
      [86, 54],
      [74, 56],
      [62, 52],
      [50, 58],
      [40, 64],
      [32, 70]
    ]
  },
  "VL-KAL-2608-014": {
    vessel: "track.vessel.kal",
    cargo: "track.cargo.wood",
    route: "track.route.kal",
    pins: ["kal", "jkt"],
    duration: 5500,
    points: [
      [48, 40],
      [42, 52],
      [36, 62],
      [32, 70]
    ]
  }
};

const trackForm = document.getElementById("trackForm");
const blInput = document.getElementById("blInput");
const trackMsg = document.getElementById("trackMsg");
const trackHud = document.getElementById("trackHud");
const trackMap = document.querySelector(".network-map");
const trackRoute = document.getElementById("trackRoute");
const trackRouteBg = document.getElementById("trackRouteBg");
const trackShip = document.getElementById("trackShip");
const trackBar = document.getElementById("trackBar");
const trackStatus = document.getElementById("trackStatus");
let trackRaf = 0;
let trackActive = null;
let trackProgress = 0;

function statusKeyForProgress(p) {
  if (p < 0.08) return "track.status.search";
  if (p < 0.18) return "track.status.depart";
  if (p < 0.86) return "track.status.transit";
  if (p < 1) return "track.status.arrive";
  return "track.status.done";
}

function refreshTrackCopy() {
  if (!trackActive || !trackHud || trackHud.hidden) return;
  const copy = dict();
  const sample = TRACK_SAMPLES[trackActive];
  if (!sample) return;
  const bl = document.getElementById("trackBlVal");
  const vessel = document.getElementById("trackVesselVal");
  const cargo = document.getElementById("trackCargoVal");
  const route = document.getElementById("trackRouteVal");
  if (bl) bl.textContent = trackActive;
  if (vessel) vessel.textContent = copy[sample.vessel] || sample.vessel;
  if (cargo) cargo.textContent = copy[sample.cargo] || sample.cargo;
  if (route) route.textContent = copy[sample.route] || sample.route;
  if (trackStatus) trackStatus.textContent = copy[statusKeyForProgress(trackProgress)] || "";
}

function setTrackPins(names) {
  document.querySelectorAll(".map-pin").forEach((pin) => pin.classList.remove("is-on-route"));
  (names || []).forEach((key) => {
    document.querySelector(`.map-pin[data-pin="${key}"]`)?.classList.add("is-on-route");
  });
}

function placeShip(path, len, t) {
  if (!trackShip || !path || len <= 0) return;
  const d = Math.min(len, Math.max(0, len * t));
  const p = path.getPointAtLength(d);
  const p2 = path.getPointAtLength(Math.min(len, d + 12));
  const ang = (Math.atan2(p2.y - p.y, p2.x - p.x) * 180) / Math.PI + 90;
  trackShip.removeAttribute("hidden");
  trackShip.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${ang})`);
}

function stopTrackAnim() {
  if (trackRaf) cancelAnimationFrame(trackRaf);
  trackRaf = 0;
}

function runTrack(bl) {
  const sample = TRACK_SAMPLES[bl];
  if (!sample || !trackRoute || !trackRouteBg) return;

  stopTrackAnim();
  trackActive = bl;
  trackProgress = 0;
  trackMap?.classList.add("is-tracking");
  trackSamplesEl?.classList.remove("is-hint");
  if (trackHud) trackHud.hidden = false;
  if (trackMsg) {
    trackMsg.hidden = true;
    trackMsg.textContent = "";
  }
  blInput?.classList.remove("is-invalid");
  document.querySelectorAll(".track-chip").forEach((chip) => {
    chip.classList.toggle("is-active", chip.dataset.bl === bl);
  });
  setTrackPins(sample.pins);

  const d = curvePath(sample.points);
  trackRouteBg.setAttribute("d", d);
  trackRoute.setAttribute("d", d);
  const len = trackRoute.getTotalLength();
  trackRoute.style.strokeDasharray = String(len);
  trackRoute.style.strokeDashoffset = String(len);
  refreshTrackCopy();

  const duration = reduceMotion ? 1 : sample.duration;
  const start = performance.now();

  function frame(now) {
    const t = Math.min(1, (now - start) / duration);
    const ease = 1 - (1 - t) ** 3;
    trackProgress = ease;
    trackRoute.style.strokeDashoffset = String(len * (1 - ease));
    if (trackBar) trackBar.style.width = `${Math.round(ease * 100)}%`;
    placeShip(trackRoute, len, ease);
    if (trackStatus) trackStatus.textContent = dict()[statusKeyForProgress(ease)] || "";
    if (t < 1) {
      trackRaf = requestAnimationFrame(frame);
    } else {
      trackRaf = 0;
      trackProgress = 1;
      refreshTrackCopy();
    }
  }

  if (reduceMotion) {
    trackProgress = 1;
    trackRoute.style.strokeDashoffset = "0";
    if (trackBar) trackBar.style.width = "100%";
    placeShip(trackRoute, len, 1);
    refreshTrackCopy();
    return;
  }

  trackRaf = requestAnimationFrame(frame);
}

function normalizeBl(value) {
  return String(value || "").trim().toUpperCase().replace(/\s+/g, "");
}

if (trackForm && blInput) {
  trackForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const bl = normalizeBl(blInput.value);
    blInput.value = bl;
    if (TRACK_SAMPLES[bl]) {
      runTrack(bl);
      return;
    }
    stopTrackAnim();
    trackActive = null;
    trackProgress = 0;
    trackMap?.classList.remove("is-tracking");
    setTrackPins([]);
    if (trackHud) trackHud.hidden = true;
    if (trackShip) trackShip.setAttribute("hidden", "");
    if (trackRoute) trackRoute.setAttribute("d", "");
    if (trackRouteBg) trackRouteBg.setAttribute("d", "");
    blInput.classList.add("is-invalid");
    trackSamplesEl?.classList.add("is-hint");
    if (trackMsg) {
      trackMsg.hidden = false;
      trackMsg.textContent = dict()["track.unknown"] || "";
    }
    document.querySelectorAll(".track-chip").forEach((chip) => chip.classList.remove("is-active"));
  });

  document.querySelectorAll(".track-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      blInput.value = chip.dataset.bl || "";
      trackForm.requestSubmit();
    });
  });
}

applyLang(lang);

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const next = btn.getAttribute("data-lang");
    if (!LANGS.includes(next) || next === lang) return;
    localStorage.setItem(LANG_KEY, next);
    const url = new URL(location.href);
    url.searchParams.set("lang", next);
    history.replaceState(null, "", url);
    applyLang(next);
  });
});

/* ---------- Inquiry form (mailto) ---------- */
function fillTemplate(template, data) {
  return template.replace(/\{(\w+)\}/g, (_, key) => data[key] ?? "");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const contact = String(data.get("contact") || "").trim();
  const itemRaw = String(data.get("item") || "").trim();
  const message = String(data.get("message") || "").trim();
  const copy = dict();
  const item = itemRaw || copy["form.item.other"];

  const nameInput = form.elements.namedItem("name");
  const contactInput = form.elements.namedItem("contact");
  const messageInput = form.elements.namedItem("message");

  [nameInput, contactInput, messageInput].forEach((field) => {
    if (field && field.classList) field.classList.remove("is-invalid");
  });

  const missing = [];
  if (!name) missing.push(nameInput);
  if (!contact) missing.push(contactInput);
  if (!message) missing.push(messageInput);

  if (missing.length) {
    missing.forEach((field) => field && field.classList.add("is-invalid"));
    if (formNote) {
      formNote.textContent = copy["form.error"];
      formNote.classList.add("is-error");
    }
    missing[0]?.focus();
    return;
  }

  if (formNote) {
    formNote.textContent = copy["form.note"];
    formNote.classList.remove("is-error");
  }

  const subject = encodeURIComponent(fillTemplate(copy["form.mail.subject"], { item }));
  const body = encodeURIComponent(fillTemplate(copy["form.mail.body"], { name, contact, item, message }));
  window.location.href = `mailto:${INQUIRY_MAIL}?subject=${subject}&body=${body}`;
});

document.querySelectorAll("[data-gallery]").forEach((gallery) => {
  const main = gallery.querySelector("[data-gallery-main]");
  gallery.querySelectorAll("[data-gallery-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!main) return;
      main.src = btn.getAttribute("data-gallery-src");
      const picture = main.parentElement;
      if (picture && picture.tagName === "PICTURE") {
        const source = picture.querySelector("source");
        const set = btn.getAttribute("data-gallery-srcset");
        if (source && set) source.srcset = set;
      }
      const key = btn.getAttribute("data-i18n-gallery-alt");
      const alt = key ? dict()[key] : "";
      if (alt) main.setAttribute("alt", alt);
      gallery.querySelectorAll("[data-gallery-src]").forEach((other) => {
        other.classList.toggle("is-active", other === btn);
      });
    });
  });
});

document.querySelectorAll("[data-item]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const select = document.getElementById("itemSelect");
    if (select) select.value = btn.dataset.item;
    const message = form?.elements.namedItem("message");
    if (message && !String(message.value || "").trim()) {
      if (btn.dataset.intent === "sample") {
        message.value = fillTemplate(dict()["form.sample.prefill"] || "", {
          item: btn.dataset.item
        });
      } else if (btn.dataset.intent === "catalog") {
        message.value = fillTemplate(dict()["form.catalog.prefill"] || "", {
          item: btn.dataset.item
        });
      }
    }
    document.getElementById("contact")?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth"
    });
    form.elements.namedItem("name")?.focus();
  });
});

(function initPrintLayout() {
  const wantPrint = /(?:^|[?&])print=1(?:&|$)/.test(location.search);

  function expandForPrint() {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    document.querySelectorAll("img[loading='lazy']").forEach((img) => {
      img.loading = "eager";
    });
    document.querySelectorAll(".tab-panel, .profile-sheet").forEach((el) => {
      if (el.hasAttribute("hidden")) {
        el.dataset.printWasHidden = "1";
        el.hidden = false;
      }
    });
  }

  function restoreAfterPrint() {
    if (wantPrint) return;
    document.querySelectorAll("[data-print-was-hidden]").forEach((el) => {
      el.hidden = true;
      delete el.dataset.printWasHidden;
    });
  }

  window.addEventListener("beforeprint", expandForPrint);
  window.addEventListener("afterprint", restoreAfterPrint);
  if (wantPrint) expandForPrint();
})();
