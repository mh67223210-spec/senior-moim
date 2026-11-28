(function (global) {
  "use strict";

  var STORAGE_KEY = "yunseul-lang";

  var I18N = {
    ko: {
      "meta.title": "윤슬살롱 회원가입",
      "meta.description": "반짝이는 인생을 함께, 윤슬살롱. 부산 연산동·수영·영도 어르신 모임 회원가입.",
      "aria.home": "{name} 홈",
      "aria.call": "전화하기",
      "aria.callWith": "{phone}로 전화하기",
      "aria.language": "언어 선택",
      "aria.intro": "소개",
      "aria.benefits": "혜택",
      "aria.inyeon": "인연·동행 모임",
      "aria.signup": "회원가입",
      "aria.contact": "문의",
      "aria.done": "신청 완료",
      "aria.tabs": "하단 메뉴",
      "header.join": "가입",
      "hero.tag": "반짝이는 인생을 함께,<br /><em>윤슬살롱</em>",
      "hero.lead": "맛있는 체험을 하고, 사진과 블로그를 배우며, 건강하고 여유로운 일상을 함께 만들어 갑니다.",
      "hero.join": "회원가입 하기",
      "hero.benefits": "등급·혜택 살펴보기",
      "hero.note": "결제는 상담 후에 진행됩니다. 신청만 남겨 주세요.",
      "hero.credit": "사진 Nguyễn Tiến Thịnh · Pexels",
      "intro.kicker": "모임",
      "intro.title": "함께하는 하루",
      "intro.lead": "부산 연산동·수영·영도에서 만나요.",
      "intro.card1.title": "함께하는 체험",
      "intro.card1.body": "맛집과 나들이를 회원들과 함께 다녀요. 혼자가 아니라 정다운 사람들과 갑니다.",
      "intro.card2.title": "사진과 블로그",
      "intro.card2.body": "스마트폰으로 사진 찍는 법, 블로그 만드는 법, 글 쓰는 법을 천천히 같이 배워요. 글은 회원 본인이 직접 쓰시도록 도와 드립니다.",
      "intro.card3.title": "가까운 거점에서 만나요",
      "intro.card3.body": "연산동, 수영, 영도 세 곳에서 모입니다. 가까운 곳을 고르시면 됩니다.",
      "hub.yeonsan": "연산동",
      "hub.suyeong": "수영",
      "hub.yeongdo": "영도",
      "inyeon.badge": "준비중 · 관심 신청",
      "inyeon.teaserTitle": "{name} 인연·동행 모임",
      "inyeon.teaserBody": "취미 친구, 동향 만남, 정기 소셜 모임입니다. 여러 회원이 함께 만나며, 1:1 소개나 결혼 중개는 하지 않습니다.",
      "inyeon.more": "자세히 보기",
      "trust.kicker": "약속",
      "trust.title": "운영 원칙",
      "trust.hubsTitle": "부산 세 거점",
      "trust.hubsBody": "연산동, 수영, 영도에서 모입니다. 희망 거점을 골라 신청해 주세요.",
      "trust.payTitle": "결제는 상담 후",
      "trust.payBody": "지금 단계에서 카드나 계좌 정보를 받지 않습니다. 신청 후 담당자가 안내합니다.",
      "trust.privacyTitle": "개인정보 보호",
      "trust.privacyBody": "남겨 주신 정보는 회원가입 상담과 안내에만 씁니다. 자세한 내용은 <a href=\"./privacy.html\">개인정보처리방침</a>을 확인해 주세요.",
      "trust.blogTitle": "회원이 직접 쓰는 블로그",
      "trust.blogBody": "사진과 글쓰기는 함께 배우되, 블로그 글은 회원 본인이 직접 쓰시도록 도와 드립니다.",
      "install.title": "홈 화면에 추가하면 앱처럼 쓸 수 있어요",
      "install.android": "휴대전화 메뉴에서 ‘홈 화면에 추가’를 눌러 주세요. 아래 버튼이 보이면 바로 추가할 수 있습니다.",
      "install.button": "홈 화면에 추가",
      "install.ios": "Safari 아래의 공유 버튼을 누른 다음, ‘홈 화면에 추가’를 선택해 주세요.",
      "install.done": "홈 화면에 추가되어 있습니다. 감사합니다.",
      "benefits.kicker": "등급",
      "benefits.title": "등급과 혜택",
      "benefits.lead": "지금은 일반회원만 가입할 수 있어요. 프리미엄과 VIP는 준비가 되면 알려 드립니다.",
      "benefits.open": "지금 가입 가능",
      "benefits.soon": "준비중",
      "tier.general": "일반회원",
      "tier.generalPrice": "월 8만 원",
      "tier.generalPriceSub": "(80,000원)",
      "tier.generalB1": "체험단 같이 가기 월 2회",
      "tier.generalB2": "스마트폰 사진·블로그 수업 월 4회",
      "tier.generalB3": "블로그 개설·글쓰기 코칭",
      "tier.generalB4": "회원 단톡방과 월 1회 정기 모임",
      "tier.generalB5": "건강·생활정보 안내",
      "tier.generalCta": "일반회원 가입하기",
      "tier.premium": "프리미엄",
      "tier.premiumPrice": "월 16만 원",
      "tier.premiumPriceSub": "(160,000원)",
      "tier.premiumB1": "일반회원 혜택 전부 포함",
      "tier.premiumB2": "체험단 월 4회, 1:1 블로그 관리 코칭",
      "tier.premiumB3": "회원 나들이·당일 여행 월 1회 (회비는 따로)",
      "tier.premiumB4": "시니어 일자리·부업 연결 상담",
      "tier.premiumB5": "건강검진과 병원 동행 제휴 할인",
      "tier.notify": "준비중 · 알림 신청",
      "tier.vip": "VIP",
      "tier.vipPrice": "월 30만 원",
      "tier.vipPriceSub": "(300,000원)",
      "tier.vipB1": "프리미엄 혜택 전부 포함",
      "tier.vipB2": "생활동행과 말벗 서비스 월 2회 (병원, 관공서, 장보기)",
      "tier.vipB3": "1박 여행과 문화공연 우선 초대",
      "tier.vipB4": "가족 연락과 안부 확인 서비스",
      "tier.vipB5": "장례·봉안 상담과 제휴 장례식장 연결",
      "benefits.payNote": "결제는 상담 후에 진행됩니다. 지금 단계에서 카드나 계좌 입력은 하지 않습니다.",
      "inyeon.kicker": "모임",
      "inyeon.title": "{name}<br />인연·동행 모임",
      "inyeon.lead": "여러 회원이 함께하는 취미 친구, 동향 만남, 정기 소셜 모임입니다. 지금은 준비 중이며, 관심 있으시면 신청만 남겨 주세요.",
      "inyeon.hobbyTitle": "취미 친구",
      "inyeon.hobbyBody": "같은 취미를 즐기는 회원들과 함께 시간을 보냅니다.",
      "inyeon.hometownTitle": "동향 만남",
      "inyeon.hometownBody": "같은 고향 이야기를 나누는 자리에 여러 회원이 함께 모입니다.",
      "inyeon.socialTitle": "정기 소셜 모임",
      "inyeon.socialBody": "여러 명이 함께하는 정기 모임으로 만납니다.",
      "inyeon.rulesTitle": "이렇게 운영합니다",
      "inyeon.rule1": "여러 명이 함께하는 모임입니다.",
      "inyeon.rule2": "1:1 소개팅이나 짝을 정해 드리지 않습니다.",
      "inyeon.rule3": "결혼을 알선하거나 중개하지 않습니다.",
      "inyeon.rule4": "소개나 만남 주선에 대한 별도의 비용은 받지 않습니다.",
      "inyeon.safetyTitle": "안전 약속",
      "inyeon.realNameTitle": "실명 회원만",
      "inyeon.realNameBody": "실명으로 가입한 회원만 모임에 참여합니다.",
      "inyeon.firstMeetTitle": "첫 만남은 모임 장소에서",
      "inyeon.firstMeetBody": "처음에는 {name} 모임 장소에서 여러 회원과 함께 만납니다.",
      "inyeon.moneyTitle": "금전 거래 금지",
      "inyeon.moneyBody": "회원 사이에 돈을 빌려 주거나, 투자·상품 판매를 권하는 일을 금지합니다.",
      "inyeon.reportTitle": "신고 채널",
      "inyeon.reportBody": "불편하거나 위험한 일이 있으면 하단의 문의 메뉴, 또는 가입 신청서의 문의사항으로 알려 주세요. 담당자가 확인합니다.",
      "inyeon.interestNote": "관심 신청은 가입 신청서에서 표시만 하시면 됩니다. 별도의 소개비는 없습니다.",
      "inyeon.cta": "관심 표시하고 가입 신청하기",
      "signup.kicker": "신청",
      "signup.title": "회원가입",
      "signup.lead": "아래 내용을 남겨 주시면 담당자가 연락드립니다. 결제는 상담 후에 진행됩니다.",
      "form.name": "이름",
      "form.phone": "연락처",
      "form.hub": "희망 거점",
      "form.tier": "희망 등급",
      "form.tierGeneral": "일반회원 · 월 8만 원",
      "form.tierGeneralNote": "지금 가입할 수 있습니다",
      "form.tierPremium": "프리미엄 · 월 16만 원",
      "form.tierSoon": "준비중 · 알림만 신청할 수 있습니다",
      "form.tierVip": "VIP · 월 30만 원",
      "form.referrer": "추천인",
      "form.optional": "(선택)",
      "form.memo": "문의사항",
      "form.namePh": "홍길동",
      "form.referrerPh": "추천해 주신 분 이름",
      "form.memoPh": "궁금하신 점을 편하게 적어 주세요",
      "hero.alt": "나들이를 함께하는 어르신들",
      "form.inyeon": "인연·동행 모임 관심 있음",
      "form.inyeonHelp": "여러 명이 함께하는 취미·동향·소셜 모임입니다. 1:1 소개나 결혼 중개는 하지 않으며, 별도의 소개비도 없습니다. 지금은 준비 중이며, 표시해 주시면 준비가 되는 대로 안내드립니다.",
      "form.privacyTitle": "개인정보 수집·이용 안내",
      "form.collectItems": "수집 항목",
      "form.collectItemsBody": "이름, 연락처, 희망 거점, 희망 등급, 추천인(선택), 문의사항(선택), 인연·동행 모임 관심 여부(선택)",
      "form.collectPurpose": "수집 목적",
      "form.collectPurposeBody": "회원가입 상담 및 안내, 회원 관리, 관심 모임 안내",
      "form.retain": "보유 기간",
      "form.retainBody": "상담이 끝나거나 회원 탈퇴·동의 철회 시까지 보관합니다. 법령에 따라 보관이 필요하면 그 기간 동안 보관합니다.",
      "form.refuse": "거부권",
      "form.refuseBody": "동의를 거부할 수 있습니다. 다만 동의하지 않으시면 회원가입 신청을 받을 수 없습니다.",
      "form.privacyNote": "수집된 정보는 위 목적 외에 쓰지 않습니다. 자세한 내용은 <a href=\"./privacy.html\">개인정보처리방침</a>을 확인해 주세요.",
      "form.agree": "위 개인정보 수집·이용에 동의합니다.",
      "form.submit": "가입 신청하기",
      "form.submitNotify": "알림 신청하기",
      "form.sending": "보내는 중…",
      "form.note": "제출 후에도 결제는 하지 않습니다. 담당자가 연락드린 뒤에 안내합니다.",
      "err.name": "이름을 입력해 주세요.",
      "err.phone": "연락처를 입력해 주세요.",
      "err.phoneInvalid": "연락처를 확인해 주세요. 예: 010-1234-5678",
      "err.hub": "희망 거점을 선택해 주세요.",
      "err.tier": "희망 등급을 선택해 주세요.",
      "err.agree": "개인정보 수집·이용에 동의해 주셔야 신청할 수 있습니다.",
      "err.send": "신청을 보내지 못했습니다. 인터넷 연결을 확인하신 뒤 다시 시도해 주세요.",
      "err.sendPhone": " 급하시면 {phone}로 전화해 주셔도 됩니다.",
      "contact.kicker": "안내",
      "contact.title": "문의",
      "contact.lead": "궁금하신 점은 아래에 먼저 살펴보시고, 가입 신청을 남겨 주시면 담당자가 연락드립니다.",
      "contact.hubsLabel": "거점",
      "contact.hubs": "부산 연산동 · 수영 · 영도",
      "contact.phoneLabel": "전화",
      "contact.phonePending": "전화 안내는 준비되는 대로 이 자리에 표시됩니다.",
      "faq.title": "자주 묻는 질문",
      "faq.q1": "회비가 얼마인가요?",
      "faq.a1": "일반회원은 월 8만 원입니다. 프리미엄은 월 16만 원, VIP는 월 30만 원으로 준비 중입니다.",
      "faq.q2": "지금 가입할 수 있는 등급은요?",
      "faq.a2": "지금은 일반회원만 가입할 수 있습니다. 프리미엄과 VIP는 준비가 되면 알려 드립니다. 알림 신청을 남겨 주셔도 됩니다.",
      "faq.q3": "지금 바로 결제해야 하나요?",
      "faq.a3": "아닙니다. 결제는 상담 후에 진행됩니다. 신청만 남겨 주시면 담당자가 연락드립니다. 지금 단계에서 카드나 계좌 정보는 받지 않습니다.",
      "faq.q4": "어디서 모이나요?",
      "faq.a4": "부산 연산동, 수영, 영도 세 거점 중 가까운 곳을 고르시면 됩니다.",
      "faq.q5": "일반회원은 어떤 혜택이 있나요?",
      "faq.a5": "체험단 같이 가기 월 2회, 스마트폰 사진·블로그 수업 월 4회, 블로그 개설·글쓰기 코칭, 회원 단톡방과 월 1회 정기 모임, 건강·생활정보 안내가 포함됩니다.",
      "faq.q6": "블로그 글은 누가 쓰나요?",
      "faq.a6": "사진과 글쓰기는 함께 배우되, 블로그 글은 회원 본인이 직접 쓰시도록 도와 드립니다.",
      "faq.q7": "인연·동행 모임은 무엇인가요?",
      "faq.a7": "여러 회원이 함께하는 취미 친구, 동향 만남, 정기 소셜 모임입니다. 지금은 준비 중이며, 가입 신청에서 ‘인연·동행 모임 관심 있음’에 표시해 주시면 준비가 되는 대로 안내드립니다.",
      "faq.q8": "소개팅이나 결혼을 알선해 주나요?",
      "faq.a8": "아닙니다. 1:1 소개팅이나 결혼 중개는 하지 않습니다. 소개나 만남 주선에 대한 별도의 비용도 받지 않습니다.",
      "done.joinTitle": "가입 신청이 접수되었습니다",
      "done.notifyTitle": "알림 신청이 접수되었습니다",
      "done.lead": "담당자가 연락드릴게요.",
      "done.body": "남겨 주신 연락처로 회원가입과 다음 안내를 도와 드립니다.",
      "done.call": "전화하기",
      "done.home": "처음으로",
      "footer.tradeName": "상호",
      "footer.representative": "대표",
      "footer.bizNo": "사업자등록번호",
      "footer.address": "주소",
      "footer.phone": "전화",
      "footer.privacy": "개인정보처리방침",
      "footer.inyeon": "인연·동행 모임",
      "footer.signup": "회원가입",
      "footer.contact": "문의",
      "footer.home": "홈으로",
      "tab.intro": "소개",
      "tab.benefits": "혜택",
      "tab.inyeon": "인연",
      "tab.signup": "가입",
      "tab.contact": "문의",
      "privacy.docTitle": "개인정보처리방침 — {name}",
      "privacy.back": "← 홈으로",
      "privacy.h1": "개인정보처리방침",
      "privacy.intro": "{name}(이하 “모임”)은 회원가입 신청과 상담을 위해 필요한 최소한의 개인정보만 수집하며, 아래와 같이 처리합니다.",
      "privacy.h1items": "1. 수집하는 개인정보 항목",
      "privacy.itemsLead": "가입 신청 양식을 통해 다음 정보를 수집합니다.",
      "privacy.itemsRequired": "필수: 이름, 연락처, 희망 거점, 희망 등급",
      "privacy.itemsOptional": "선택: 추천인, 문의사항, 인연·동행 모임 관심 여부",
      "privacy.h2purpose": "2. 수집 및 이용 목적",
      "privacy.purpose": "수집한 개인정보는 회원가입 상담 및 안내, 회원 관리, 관심 모임 안내 목적으로만 이용합니다. 이 목적 외에 사용하지 않습니다.",
      "privacy.h3retain": "3. 보유 및 이용 기간",
      "privacy.retain": "상담이 끝나거나 회원 탈퇴·동의 철회 시까지 보관합니다. 관계 법령에 따라 보관이 필요하면 그 기간 동안 보관합니다.",
      "privacy.h4refuse": "4. 동의 거부 권리",
      "privacy.refuse": "개인정보 수집·이용에 대한 동의를 거부할 수 있습니다. 다만 필수 항목에 동의하지 않으시면 회원가입 신청을 받을 수 없습니다.",
      "privacy.h5third": "5. 개인정보의 제3자 제공과 처리 위탁",
      "privacy.third": "모임은 수집한 개인정보를 제3자에게 판매하거나 홍보 목적으로 제공하지 않습니다. 다만 가입 신청 내용은 신청 안내를 위해 이메일 전달 서비스(formsubmit.co)를 통해 운영자에게 전달됩니다.",
      "privacy.h6rights": "6. 이용자의 권리",
      "privacy.rights": "이용자는 자신의 개인정보에 대해 열람, 정정, 삭제, 처리 정지, 동의 철회를 요청할 수 있습니다. 아래 문의처로 연락해 주시면 신속히 도와 드리겠습니다.",
      "privacy.h7contact": "7. 문의처",
      "privacy.contactTrade": "상호:",
      "privacy.contactRep": "대표:",
      "privacy.contactBiz": "사업자등록번호:",
      "privacy.contactAddr": "주소:",
      "privacy.contactPhone": "전화:",
      "privacy.h8change": "8. 방침의 변경",
      "privacy.change": "이 방침을 변경하는 경우, 변경 내용을 이 페이지에 게시합니다."
    },
    en: {
      "meta.title": "Yoonseul Salon Membership",
      "meta.description": "A sparkling life, together — Yoonseul Salon. Membership for a seniors’ community in Yeonsan-dong, Suyeong, and Yeongdo, Busan.",
      "aria.home": "{name} home",
      "aria.call": "Call",
      "aria.callWith": "Call {phone}",
      "aria.language": "Language",
      "aria.intro": "Introduction",
      "aria.benefits": "Benefits",
      "aria.inyeon": "Companionship gatherings",
      "aria.signup": "Membership",
      "aria.contact": "Contact",
      "aria.done": "Application received",
      "aria.tabs": "Main menu",
      "header.join": "Join",
      "hero.tag": "A sparkling life, together<br /><em>Yoonseul Salon</em>",
      "hero.lead": "Enjoy food experiences, learn photography and blogging, and build a healthy, unhurried daily life together.",
      "hero.join": "Apply for membership",
      "hero.benefits": "See plans and benefits",
      "hero.note": "Payment takes place after a consultation. Please just leave an application.",
      "hero.credit": "Photo Nguyễn Tiến Thịnh · Pexels",
      "intro.kicker": "Community",
      "intro.title": "Days we share",
      "intro.lead": "Meet us in Yeonsan-dong, Suyeong, and Yeongdo, Busan.",
      "intro.card1.title": "Shared experiences",
      "intro.card1.body": "We visit restaurants and go on outings together — with warm company, not alone.",
      "intro.card2.title": "Photography and blogging",
      "intro.card2.body": "We slowly learn together how to take photos with a smartphone, start a blog, and write posts. We help you write the posts yourself.",
      "intro.card3.title": "Meet at a nearby hub",
      "intro.card3.body": "We gather in three places: Yeonsan-dong, Suyeong, and Yeongdo. Choose the one closest to you.",
      "hub.yeonsan": "Yeonsan-dong",
      "hub.suyeong": "Suyeong",
      "hub.yeongdo": "Yeongdo",
      "inyeon.badge": "Coming soon · Register interest",
      "inyeon.teaserTitle": "{name} Companionship Gatherings",
      "inyeon.teaserBody": "These are hobby-friend meetups, hometown gatherings, and regular social events. Several members meet together. We do not provide one-to-one matchmaking or marriage brokering.",
      "inyeon.more": "Learn more",
      "trust.kicker": "Our promise",
      "trust.title": "How we operate",
      "trust.hubsTitle": "Three Busan hubs",
      "trust.hubsBody": "We meet in Yeonsan-dong, Suyeong, and Yeongdo. Please choose your preferred hub when you apply.",
      "trust.payTitle": "Payment after a consultation",
      "trust.payBody": "At this stage we do not collect card or bank details. A staff member will guide you after you apply.",
      "trust.privacyTitle": "Privacy protection",
      "trust.privacyBody": "We use the information you leave only for membership consultation and notices. Please see the <a href=\"./privacy.html\">Privacy Policy</a> for details.",
      "trust.blogTitle": "Members write their own blogs",
      "trust.blogBody": "We learn photography and writing together, and we help members write their own blog posts.",
      "install.title": "Add it to your home screen to use it like an app",
      "install.android": "In your phone menu, tap “Add to Home Screen.” If you see the button below, you can add it right away.",
      "install.button": "Add to Home Screen",
      "install.ios": "Tap the Share button at the bottom of Safari, then choose “Add to Home Screen.”",
      "install.done": "It’s already on your home screen. Thank you.",
      "benefits.kicker": "Plans",
      "benefits.title": "Plans and benefits",
      "benefits.lead": "Only General membership is open for now. We’ll let you know when Premium and VIP are ready.",
      "benefits.open": "Open for joining now",
      "benefits.soon": "Coming soon",
      "tier.general": "General",
      "tier.generalPrice": "₩80,000 a month",
      "tier.generalPriceSub": "(80,000 won)",
      "tier.generalB1": "Experience-group outings twice a month",
      "tier.generalB2": "Smartphone photo and blog classes four times a month",
      "tier.generalB3": "Help starting a blog and coaching on writing",
      "tier.generalB4": "Member group chat and a monthly regular gathering",
      "tier.generalB5": "Health and everyday-life information",
      "tier.generalCta": "Apply for General membership",
      "tier.premium": "Premium",
      "tier.premiumPrice": "₩160,000 a month",
      "tier.premiumPriceSub": "(160,000 won)",
      "tier.premiumB1": "All General benefits included",
      "tier.premiumB2": "Experience-group outings four times a month, plus one-to-one blog coaching",
      "tier.premiumB3": "A member outing or day trip once a month (extra fee)",
      "tier.premiumB4": "Guidance on senior jobs and side work",
      "tier.premiumB5": "Partner discounts on health checkups and hospital accompaniment",
      "tier.notify": "Coming soon · Get notified",
      "tier.vip": "VIP",
      "tier.vipPrice": "₩300,000 a month",
      "tier.vipPriceSub": "(300,000 won)",
      "tier.vipB1": "All Premium benefits included",
      "tier.vipB2": "Everyday accompaniment and companionship twice a month (hospital, public offices, grocery shopping)",
      "tier.vipB3": "Priority invitations to overnight trips and cultural performances",
      "tier.vipB4": "Family contact and well-being check-in service",
      "tier.vipB5": "Funeral and interment consultation, and connection to partner funeral halls",
      "benefits.payNote": "Payment takes place after a consultation. We do not ask you to enter card or bank details at this stage.",
      "inyeon.kicker": "Community",
      "inyeon.title": "{name}<br />Companionship Gatherings",
      "inyeon.lead": "These are hobby-friend meetups, hometown gatherings, and regular social events that several members attend together. This program is being prepared. If you’re interested, just leave an application.",
      "inyeon.hobbyTitle": "Hobby friends",
      "inyeon.hobbyBody": "Spend time with members who enjoy the same hobbies.",
      "inyeon.hometownTitle": "Hometown gatherings",
      "inyeon.hometownBody": "Several members come together to share stories of the same hometown.",
      "inyeon.socialTitle": "Regular social meetups",
      "inyeon.socialBody": "We meet as a group at regular gatherings.",
      "inyeon.rulesTitle": "How it works",
      "inyeon.rule1": "These are group gatherings with several members.",
      "inyeon.rule2": "We do not arrange one-to-one dates or pair people up.",
      "inyeon.rule3": "We do not broker or arrange marriages.",
      "inyeon.rule4": "There is no separate fee for introductions or for arranging meetings.",
      "inyeon.safetyTitle": "Our safety promises",
      "inyeon.realNameTitle": "Members only under their real names",
      "inyeon.realNameBody": "Only members who joined under their real name may take part.",
      "inyeon.firstMeetTitle": "First meetings at a gathering place",
      "inyeon.firstMeetBody": "The first meeting is at a {name} gathering place, together with other members.",
      "inyeon.moneyTitle": "No money dealings",
      "inyeon.moneyBody": "Members may not lend money to one another or promote investments or product sales.",
      "inyeon.reportTitle": "A way to report concerns",
      "inyeon.reportBody": "If something feels uncomfortable or unsafe, please tell us through the Contact tab or the inquiry field on the application form. A staff member will look into it.",
      "inyeon.interestNote": "To register interest, simply check the box on the membership form. There is no separate introduction fee.",
      "inyeon.cta": "Register interest and apply",
      "signup.kicker": "Apply",
      "signup.title": "Membership",
      "signup.lead": "Leave your details and a staff member will contact you. Payment takes place after a consultation.",
      "form.name": "Name",
      "form.phone": "Phone number",
      "form.hub": "Preferred hub",
      "form.tier": "Preferred plan",
      "form.tierGeneral": "General · ₩80,000 a month",
      "form.tierGeneralNote": "You can join now",
      "form.tierPremium": "Premium · ₩160,000 a month",
      "form.tierSoon": "Coming soon · you can request a notification",
      "form.tierVip": "VIP · ₩300,000 a month",
      "form.referrer": "Referrer",
      "form.optional": "(optional)",
      "form.memo": "Inquiry",
      "form.namePh": "Your name",
      "form.referrerPh": "Name of the person who referred you",
      "form.memoPh": "Please write any questions you have",
      "hero.alt": "Seniors enjoying an outing together",
      "form.inyeon": "I’m interested in Companionship Gatherings",
      "form.inyeonHelp": "These are group hobby, hometown, and social gatherings. We do not provide one-to-one matchmaking or marriage brokering, and there is no separate introduction fee. This program is being prepared; if you check this box, we’ll contact you when it’s ready.",
      "form.privacyTitle": "Collection and use of personal information",
      "form.collectItems": "Information we collect",
      "form.collectItemsBody": "Name, phone number, preferred hub, preferred plan, referrer (optional), inquiry (optional), interest in Companionship Gatherings (optional)",
      "form.collectPurpose": "Purpose",
      "form.collectPurposeBody": "Membership consultation and notices, member management, and updates on gatherings of interest",
      "form.retain": "Retention period",
      "form.retainBody": "We keep the information until consultation ends, or until you leave or withdraw consent. If the law requires us to keep it longer, we keep it for that period.",
      "form.refuse": "Right to refuse",
      "form.refuseBody": "You may refuse consent. However, we cannot accept a membership application without it.",
      "form.privacyNote": "We will not use the collected information for any other purpose. Please see the <a href=\"./privacy.html\">Privacy Policy</a> for details.",
      "form.agree": "I agree to the collection and use of personal information above.",
      "form.submit": "Apply for membership",
      "form.submitNotify": "Request a notification",
      "form.sending": "Sending…",
      "form.note": "You will not make a payment after submitting. A staff member will contact you first with the next steps.",
      "err.name": "Please enter your name.",
      "err.phone": "Please enter your phone number.",
      "err.phoneInvalid": "Please check the phone number. Example: 010-1234-5678",
      "err.hub": "Please choose a preferred hub.",
      "err.tier": "Please choose a preferred plan.",
      "err.agree": "Please agree to the collection and use of personal information to apply.",
      "err.send": "We could not send your application. Please check your internet connection and try again.",
      "err.sendPhone": " If you need help sooner, you can also call {phone}.",
      "contact.kicker": "Information",
      "contact.title": "Contact",
      "contact.lead": "Please look through the questions below first. Leave a membership application and a staff member will get in touch.",
      "contact.hubsLabel": "Hubs",
      "contact.hubs": "Yeonsan-dong, Suyeong, and Yeongdo, Busan",
      "contact.phoneLabel": "Phone",
      "contact.phonePending": "Phone information will appear here once it is ready.",
      "faq.title": "Frequently asked questions",
      "faq.q1": "How much is the membership fee?",
      "faq.a1": "General membership is ₩80,000 a month. Premium (₩160,000 a month) and VIP (₩300,000 a month) are being prepared.",
      "faq.q2": "Which plan can I join now?",
      "faq.a2": "Only General membership is open now. We’ll let you know when Premium and VIP are ready. You may also leave a notification request.",
      "faq.q3": "Do I need to pay right away?",
      "faq.a3": "No. Payment takes place after a consultation. Just leave an application and a staff member will contact you. We do not collect card or bank details at this stage.",
      "faq.q4": "Where do you meet?",
      "faq.a4": "Choose the closest of the three hubs in Busan: Yeonsan-dong, Suyeong, and Yeongdo.",
      "faq.q5": "What does General membership include?",
      "faq.a5": "It includes experience-group outings twice a month, smartphone photo and blog classes four times a month, help starting a blog and writing coaching, a member group chat and a monthly regular gathering, and health and everyday-life information.",
      "faq.q6": "Who writes the blog posts?",
      "faq.a6": "We learn photography and writing together, and we help members write their own blog posts.",
      "faq.q7": "What are Companionship Gatherings?",
      "faq.a7": "They are hobby-friend meetups, hometown gatherings, and regular social events that several members attend together. This program is being prepared. If you check “I’m interested in Companionship Gatherings” on the application, we’ll contact you when it’s ready.",
      "faq.q8": "Do you arrange dates or marriages?",
      "faq.a8": "No. We do not arrange one-to-one dates or broker marriages. There is also no separate fee for introductions or for arranging meetings.",
      "done.joinTitle": "Your membership application has been received",
      "done.notifyTitle": "Your notification request has been received",
      "done.lead": "A staff member will contact you.",
      "done.body": "We’ll help you with membership and next steps using the phone number you left.",
      "done.call": "Call",
      "done.home": "Back to the start",
      "footer.tradeName": "Name",
      "footer.representative": "Representative",
      "footer.bizNo": "Business registration no.",
      "footer.address": "Address",
      "footer.phone": "Phone",
      "footer.privacy": "Privacy Policy",
      "footer.inyeon": "Companionship Gatherings",
      "footer.signup": "Membership",
      "footer.contact": "Contact",
      "footer.home": "Home",
      "tab.intro": "Intro",
      "tab.benefits": "Benefits",
      "tab.inyeon": "Social",
      "tab.signup": "Join",
      "tab.contact": "Contact",
      "privacy.docTitle": "Privacy Policy — {name}",
      "privacy.back": "← Home",
      "privacy.h1": "Privacy Policy",
      "privacy.intro": "{name} (the “community”) collects only the minimum personal information needed for membership applications and consultation, and handles it as follows.",
      "privacy.h1items": "1. Personal information we collect",
      "privacy.itemsLead": "We collect the following information through the application form.",
      "privacy.itemsRequired": "Required: name, phone number, preferred hub, preferred plan",
      "privacy.itemsOptional": "Optional: referrer, inquiry, interest in Companionship Gatherings",
      "privacy.h2purpose": "2. Purpose of collection and use",
      "privacy.purpose": "We use the collected personal information only for membership consultation and notices, member management, and updates on gatherings of interest. We do not use it for any other purpose.",
      "privacy.h3retain": "3. Retention and use period",
      "privacy.retain": "We keep the information until consultation ends, or until you leave or withdraw consent. If applicable law requires us to keep it longer, we keep it for that period.",
      "privacy.h4refuse": "4. Right to refuse consent",
      "privacy.refuse": "You may refuse consent to the collection and use of personal information. However, we cannot accept a membership application without consent to the required items.",
      "privacy.h5third": "5. Provision to third parties and processing entrusted to others",
      "privacy.third": "The community does not sell collected personal information or provide it to third parties for marketing. Application details are delivered to the operator through an email-delivery service (formsubmit.co) so we can follow up on your application.",
      "privacy.h6rights": "6. Your rights",
      "privacy.rights": "You may request to access, correct, delete, or stop the processing of your personal information, or to withdraw consent. Please contact us using the details below and we will help you promptly.",
      "privacy.h7contact": "7. Contact",
      "privacy.contactTrade": "Name:",
      "privacy.contactRep": "Representative:",
      "privacy.contactBiz": "Business registration no.:",
      "privacy.contactAddr": "Address:",
      "privacy.contactPhone": "Phone:",
      "privacy.h8change": "8. Changes to this policy",
      "privacy.change": "If we change this policy, we will post the changes on this page."
    }
  };

  function displayName(lang) {
    var cfg = global.APP_CONFIG || {};
    if (lang === "en") return cfg.nameEn || "Yoonseul Salon";
    return cfg.name || "윤슬살롱";
  }

  function getLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "ko") return saved;
    } catch (_) {}
    return "ko";
  }

  function interpolate(str, vars) {
    var lang = getLang();
    var map = Object.assign({ name: displayName(lang) }, vars || {});
    return String(str).replace(/\{(\w+)\}/g, function (_, key) {
      return map[key] != null ? map[key] : "";
    });
  }

  function t(key, vars) {
    var lang = getLang();
    var dict = I18N[lang] || I18N.ko;
    var str = dict[key];
    if (str == null && I18N.ko[key] != null) str = I18N.ko[key];
    if (str == null) return "";
    return interpolate(str, vars);
  }

  function applyI18n() {
    var lang = getLang();
    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var value = t(key);
      if (!key || value === "") return;
      el.textContent = value;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      var value = t(key);
      if (!key || value === "") return;
      el.innerHTML = value;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      var value = t(key);
      if (!key || value === "") return;
      el.setAttribute("aria-label", value);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      var value = t(key);
      if (!key || value === "") return;
      el.setAttribute("placeholder", value);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      var value = t(key);
      if (!key || value === "") return;
      el.setAttribute("alt", value);
    });

    document.querySelectorAll(".lang-toggle [data-lang]").forEach(function (btn) {
      var on = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });

    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("meta.description"));

    if (document.body && document.body.classList.contains("is-page")) {
      document.title = t("privacy.docTitle");
    } else {
      document.title = t("meta.title");
    }

    var appleTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (appleTitle) {
      var cfg = global.APP_CONFIG || {};
      appleTitle.setAttribute("content", lang === "en" ? (cfg.nameEnMark || "YOONSEUL SALON") : (cfg.name || "윤슬살롱"));
    }
  }

  function setLang(lang) {
    lang = lang === "en" ? "en" : "ko";
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
    applyI18n();
    if (typeof global.afterLangChange === "function") {
      global.afterLangChange(lang);
    }
  }

  function bindLangToggle() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest(".lang-toggle [data-lang]");
      if (!btn) return;
      setLang(btn.getAttribute("data-lang"));
    });
  }

  global.I18N_DICT = I18N;
  global.t = t;
  global.getLang = getLang;
  global.setLang = setLang;
  global.applyI18n = applyI18n;
  global.bindLangToggle = bindLangToggle;
  global.displayName = displayName;
})(window);
