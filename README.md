# 비트코인 크립토 기초 강의 (Bitcoin & Crypto Basics)

초대받은 수강자만 Google 로그인으로 볼 수 있는 정적 강의 사이트입니다.
GitHub 저장소 `dasibit/bitcoin-course`에 이 폴더 구조 그대로 올려
GitHub Pages로 배포합니다. 모든 경로는 상대 경로라서 어느 주소에
올려도 그대로 동작합니다.

## 폴더 구조

```
index.html                       진입점 — 로그인 게이트와 화면 레이아웃, 강의 목록 등록
assets/
  css/
    style.css                    전체 디자인 (반응형·모바일 탭바 포함)
  js/
    i18n.js                      언어 상태(기본 영어)와 화면 문구 한국어/영어
    curriculum.js                전체 목차(7개 마당·26강 제목), 추천 무료 강의, 강의 등록소
    firebase.js                  Firebase 연동 — Google 로그인, 허용 목록, 진도 저장, 관리자 데이터
    app.js                       화면 렌더링 (대시보드·강의 목록·복습·용어장·설정·관리자 화면)
    lessons/
      lesson-01.js               1강 전체 (본문·퀴즈·용어, 한국어+영어)
      lesson-02.js               2강 전체
      _template.js               새 강의 틀 (복사해서 사용, 직접 로드하지 않음)
  hero.jpg, network.jpg, ...     이미지와 유튜브 썸네일
```

CSS·JS가 `assets/` 아래 있는 이유: 이 사이트는 Muse 미리보기와
GitHub Pages 양쪽에서 같은 파일로 돌아가는데, Muse 쪽은 `index.html`과
`assets/` 아래 파일만 서빙합니다. 그래서 폴더 구조 전체를 `assets/`
안에 두어 두 곳 모두에서 수정 없이 동작하게 했습니다.

## 새 강의 추가하기 (하루 1강)

강의 하나를 여는 데 필요한 작업은 **파일 하나 추가 + 목록 한 줄 등록**뿐입니다.

1. `assets/js/lessons/_template.js`를 복사해
   `assets/js/lessons/lesson-03.js`처럼 강의 번호로 이름을 바꿉니다.
   (기존 강의를 복사해 고쳐도 됩니다.)
2. 파일 안의 `id`, 퀴즈 세트 이름(`l3rev`, `l3`), 본문, 퀴즈, 용어를
   새 강의 내용으로 바꿉니다. 한국어와 영어 둘 다 채웁니다.
3. `index.html`의 "강의 목록" 구간에 한 줄을 추가합니다.

   ```html
   <script src="assets/js/lessons/lesson-03.js"></script>
   ```

4. 이미지가 필요하면 `assets/`에 넣고 `assets/파일명.jpg` 상대 경로로 씁니다.

등록되는 순간 자동으로 따라오는 것들:

- 강의 목록에서 "준비 중"이 "강의 보기"로 바뀌고 강의가 열립니다.
- 대시보드 부제("지금 1–3강 공개")와 "이번 주 소식"이 갱신됩니다.
- 용어장에 새 강의 용어가 쌓이고, 관리자 화면의 강의별 퀴즈 통계에
  새 강의가 포함됩니다.
- 진도·퀴즈 점수 저장은 기존 구조 그대로 동작합니다.

강의 제목은 `assets/js/curriculum.js` 목차에 26강까지 이미 들어 있습니다.
제목을 바꿀 때만 그 파일을 수정하세요.

## 로그인·관리자

- 관리자: `hanblues@gmail.com` (항상 로그인 가능, 관리자 모드 표시)
- 수강자: 관리자 모드에서 허용 이메일을 추가하면 그 Google 계정으로
  로그인할 수 있습니다. 회원가입은 없습니다.
- 진도와 퀴즈 점수는 Firestore `users/{uid}`에 저장돼 기기가 바뀌어도 이어집니다.
- Firebase 최초 설정(Google 로그인 켜기, 승인 도메인, Firestore 규칙)은
  관리자 모드 화면 하단의 안내를 따르세요.

## 배포

이 폴더 전체를 GitHub 저장소에 올리면 GitHub Pages가 `index.html`을
진입점으로 서빙합니다. 빌드 과정은 없습니다.
