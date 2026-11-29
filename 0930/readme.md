# 9월 30일 수업내용

## 1. 박스 유형과 배치
- display: block(새 줄·크기 지정 가능), inline(줄 흐름·크기 불가), inline-block(줄 흐름·크기 지정 가능), none(숨김·공간 제거)
- position: static(기본 흐름), relative(원래 위치 기준 이동·공간 유지), absolute(절대 배치), fixed(화면 고정), float(left/right로 띄워 배치)
- 겹침·가시성·넘침: z-index(쌓임 순서), visibility: hidden(숨김·공간 유지), overflow(visible/hidden/scroll)

## 2. 리스트, 표, 폼 스타일링
- 리스트: list-style-type, list-style-image, list-style-position, list-style로 마커 꾸미기; display: inline-block + list-style-type: none으로 가로 메뉴 구성
- 표: border-collapse: collapse로 테두리 합치기, 셀 크기·여백·정렬 지정, nth-child(even) 줄무늬 및 :hover 효과 적용
- 폼: input[type=text] 등 속성 셀렉터와 :hover, :focus 가상 클래스로 입력창 스타일과 반응 상태 지정

## 3. 동적 효과
- 애니메이션: @keyframes로 구간별 스타일 정의 후 animation-name, animation-duration, animation-iteration-count 적용
- 전환(transition): 프로퍼티 값 변경 시 지정 시간 동안 부드럽게 변화
- 변환(transform): translate(이동), scale(확대·축소), rotate(회전), skew(기울임)   
