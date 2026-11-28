/* ============================================
 *  모임 정보와 사업자 안내는 이 파일만 고치면 됩니다.
 *  저장한 뒤 GitHub에 올리면 앱에 바로 반영됩니다.
 *
 *  [대괄호]로 된 값은 아직 채우지 않은 자리입니다.
 *  준비되면 대괄호를 지우고 실제 내용을 적어 주세요.
 * ============================================ */
window.APP_CONFIG = {
  // 모임 이름 (앱 제목, 안내문, 홈 화면 이름에 쓰입니다)
  name: "윤슬살롱",

  // 영문 이름 (로고에는 대문자 YOONSEUL SALON, 영문 본문에는 아래 표기를 씁니다)
  nameEn: "Yoonseul Salon",
  nameEnMark: "YOONSEUL SALON",

  // 문의 전화번호 (예: "010-1234-5678")
  // 아직 없으면 "[연락처]" 그대로 두세요. 전화 버튼은 숨겨집니다.
  phone: "[연락처]",

  // 가입 신청이 도착할 이메일 (formsubmit.co 를 통해 전달됩니다)
  email: "mh67223210@gmail.com",

  // ----- 아래 세 항목은 앱 하단(푸터)에 그대로 표시됩니다 -----
  representative: "[대표자 성명]",
  businessNumber: "[사업자등록번호]",
  address: "[사업장 주소]",

  // ----- 회원 로그인 (Supabase) -----
  // 준비되면 대괄호를 지우고 프로젝트 값을 붙여 넣으세요.
  // 예: "https://abcdxyz.supabase.co"
  supabaseUrl: "[SUPABASE_URL]",
  // 예: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."  (anon / public 키만 넣습니다)
  supabaseAnonKey: "[SUPABASE_ANON_KEY]"
};
