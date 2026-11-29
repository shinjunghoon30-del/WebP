# 9월 16일 수업 내용

## 1. HTML5 문서 구조화와 시맨틱 태그
주요 시맨틱 블록 태그<header>: 페이지나 섹션의 머리말(제목, 소개 등)
- <nav>: 하이퍼링크 모음이나 목차 영역
- <section>: 문서의 장·절 등 본문 영역(일반적으로 <h1>~<h6> 제목 태그 포함)
- <article>: 본문과 연관되지만 독립적인 콘텐츠 영역(기사, 포스트, 댓글 등; 내용이 길면 내부에 여러 <section> 배치 가능)
- <aside>: 본문에서 비켜난 노트·팁·보조 정보 영역(좌·우측 배치 등)<footer>: 꼬리말 영역(작성자, 저작권 정보 등)
- <figure> & <figcaption>: 사진·차트·코드 등 본문 삽화를 하나로 묶고 캡션(figcaption)을 붙임
- <details> & <summary>: 클릭해 펼치거나 접는 상세 정보 블록(제목은 summary)

### 주요 시맨틱 인라인 태그
- <mark>: 강조·하이라이팅할 중요한 텍스트
- <time>: 시간·날짜 정보
- <meter>: 주어진 범위나 비율의 데이터 양
- <progress>: 작업 진행 정도

## 2. 웹 폼(<form>)과 전송 방식
### <form> 태그의 주요 속성
- name: 폼 이름 지정
- action: 폼 데이터를 처리할 서버 측 응용프로그램(JSP, Java, PHP, C/C++ 등)의 URL
- method: 서버 전송 방식(GET, POST)
- enctype: 전송 데이터 인코딩 방식
- target: 서버 응답 결과를 출력할 윈도우 이름

## 3. 폼 요소, 캡션, 입력 보조 기능
### 입력·버튼·목록
- 텍스트: text(한 줄), password(암호), textarea(여러 줄)
- 선택/목록: checkbox(다중 선택), radio(동일 name 중 단일 선택), select+option(드롭다운 콤보박스), datalist+option(입력 추천 목록)
- 버튼: button(일반), submit(전송), reset(초기화), image(이미지 버튼) — input과 button 태그 모두 지원   
### 캡션과 그룹핑
- label: 캡션과 입력 요소를 묶거나(for–id 연결) 텍스트·이미지 클릭 시 입력 요소 선택
- fieldset & legend: 관련 폼 요소를 테두리로 묶고 제목(legend) 부여
### 특수 입력 및 힌트
- 색(color, #rrggbb), 날짜/시간(month, week, date, time, datetime-local), 숫자(number 스핀, range 슬라이드)
- placeholder(입력 힌트), 형식 입력(email, url, tel, search)
