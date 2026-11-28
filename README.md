# 윤슬살롱 (YOONSEUL SALON) 회원가입 앱

스마트폰에서 바로 열리는 회원가입 페이지입니다.

**주소:** https://mh67223210-spec.github.io/senior-moim/

상단의 한글 | EN 버튼으로 한국어와 영어를 바꿀 수 있습니다. 기본 언어는 한국어입니다.

## 이름·연락처·사업자 정보 바꾸기

`config.js` 파일만 고치면 됩니다.

```js
window.APP_CONFIG = {
  name: "윤슬살롱",
  nameEn: "Yoonseul Salon",
  nameEnMark: "YOONSEUL SALON",
  phone: "[연락처]",              // 예: "010-1234-5678"
  email: "mh67223210@gmail.com",
  representative: "[대표자 성명]",  // 푸터에 표시
  businessNumber: "[사업자등록번호]",
  address: "[사업장 주소]"
};
```

`[대괄호]`로 된 값은 아직 채우지 않은 자리입니다. 준비한 뒤 대괄호를 지우고 적어 주세요.
바꾼 다음 GitHub에 올리면 앱 제목, 안내문, 홈 화면 이름, 하단에 바로 반영됩니다.
연락처를 넣으면 전화 버튼이 나타납니다.

## 가입 신청이 오는 곳

신청 내용은 formsubmit.co를 통해 `mh67223210@gmail.com` 메일로 도착합니다.
첫 신청 때 formsubmit에서 보내는 **확인 메일**의 링크를 한 번 눌러 주셔야
그다음 신청이 메일함으로 들어옵니다. 결제는 앱에서 받지 않습니다.
이메일로 도착하는 신청 항목 이름은 한국어로 유지됩니다.

## 홈 화면에 추가

- 안드로이드(Chrome): 메뉴 → 홈 화면에 추가
- 아이폰(Safari): 공유 버튼 → 홈 화면에 추가


## 회원 로그인

휴대폰 번호+비밀번호, 카카오 간편 로그인은 Supabase Auth로 동작합니다.
`config.js`의 `supabaseUrl`과 `supabaseAnonKey`를 채우기 전에는 로그인 화면만 안내 문구가 보입니다.
비밀번호는 가입 신청 메일로 보내지 않습니다.
