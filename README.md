# ATZ LOOKBOOK

1. VS Code에서 ATZ-LOOKBOOK 폴더를 엽니다.
2. Live Server 확장 설치 후 index.html을 우클릭하고 Open with Live Server를 선택합니다.
3. looks.js에서 예시 항목을 실제 코디로 교체하고 저장합니다. 새 코디는 중괄호 블록 하나를 쉼표까지 복사해 배열 안에 추가합니다. id는 영문과 숫자, 하이픈으로 고유하게 지정하세요.
4. images에 사진을 넣고 photo에 "images/photo.jpg"처럼 입력하세요. post에는 X 또는 Instagram 공개 게시물 주소 하나를, youtube에는 영상 공유 주소를 넣으세요. 빈칸은 등록 예정으로 표시됩니다.

OFFICIAL POST는 주소로 플랫폼을 자동 구분합니다. Instagram은 게시물(/p/), 릴스(/reel/), IGTV(/tv/)의 직접 링크를 사용하세요. 기존 x 필드도 post가 없으면 계속 읽습니다.

연도 범위는 app.js 상단 years, 색상과 간격은 style.css, 제목과 문구는 index.html에서 변경합니다.
X의 첨부 사진도 보이게 하려면 app.js에서 cards: 'hidden', 부분을 삭제하세요.
인터넷 연결이 필요합니다. 파일을 직접 열면 영상이 제한될 수 있습니다. 차단된 게시물이나 임베드 제한 영상은 원문 링크로 확인하세요.
