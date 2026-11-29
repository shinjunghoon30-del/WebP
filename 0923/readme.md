# 9월23일 수업내용

## 1. CSS (Cascading Style Sheet)
HTML 문서의 색이나 모양 등 외관을 꾸미는 언어
CSS로 작성된 코드를 스타일 시트(style sheet)라고 부름
하위 노드에 똑같이 적용됨

### CSS3의 기능
- 색상과 배경
- 텍스트
- 폰트
- 박스 모델(Box Model)
- 비주얼 포맷 및 효과
- 리스트
- 테이블
- 사용자 인터페이스

## 2. 셀렉터(selector)
HTML 태그의 모양을 꾸밀 스타일 시트를 선택하는 기능

### 주요 셀렉터
- 기본 셀렉터: 전체(*), 태그 이름(h3, li), class(.warning, body.main — 그룹 스타일링에 적합), id(#list — 고유 요소 지정에 적합)
- 조합 셀렉터: 자식 셀렉터(div > strong — 직계 자식), 자손 셀렉터(ul strong — 하위 모든 자손), 속성 셀렉터(input[type=text])
- 가상 클래스 셀렉터: :hover, :active, :focus, :link, :visited, :first-letter, :first-line, :nth-child(...) 등 상태·구조 조건에 따라 스타일을 적용
