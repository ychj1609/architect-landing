# 윤선건축사사무소 랜딩

건물주와 공인중개사에게 명함 QR·카카오톡으로 공유하는 원페이지입니다.

## 실행

```bash
npm install
npm run dev
```

## 문구 수정

화면 글자는 `src/data/officeData.ts` 에 있습니다. 사무소명, 건축사명, 전화, 지역, 전문 분야, 자가진단 질문과 결과 문장을 그 파일에서 고칩니다.

선택지의 `id` 와 단계 `id`(location, buildingUse, issues, scale)는 그대로 둡니다. `label` 과 `checkpoint` 는 바꿔도 됩니다.

카카오톡 링크 미리보기는 `index.html` 의 title 과 og 태그를 읽습니다. 사무소명이나 한 줄 소개를 바꾸면 그 파일도 같이 수정합니다.

## 상담 접수

상담 신청은 `VITE_GOOGLE_SCRIPT_URL` 로 POST 합니다. 값이 있으면 그 전체 주소를 쓰고, 끝의 `/exec` 가 없으면 붙입니다. 비어 있으면 코드에 있는 기본 웹 앱 주소로 보냅니다.

전송 본문은 `name`, `phone`, `location`, `buildingType`, `violationType`, `area`, `approvalDate`, `diagnosisResult`, `message` 키를 가진 JSON 문자열이며 `Content-Type: text/plain` 과 `no-cors` 를 사용합니다. 네트워크 오류가 나면 폼에 재시도 안내를 띄웁니다.

스크립트는 `google-apps-script/Code.gs` 입니다. 상담 내용이 쌓일 스프레드시트에서 Apps Script로 배포하고, 액세스 권한은 모든 사용자로 둡니다.

## 빌드

```bash
npm run build
npm run preview
```
