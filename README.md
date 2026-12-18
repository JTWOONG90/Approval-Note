# Approval Note 1.0.0

개인 출장정산서/지출결의서 관리용 PWA (Progressive Web App)입니다.
서버로 결재 데이터나 백업을 보내지 않고 기기 브라우저에 저장합니다.

## GitHub Pages 설치
1. GitHub에서 새 공개 저장소(예: approval-note)를 생성합니다.
2. 압축을 풀고 **폴더 안의 파일들**을 저장소 최상위에 업로드합니다.
3. Commit changes를 누릅니다.
4. Settings → Pages → Build and deployment → Source: Deploy from a branch.
5. Branch: main → /(root) → Save. 배포 완료를 기다립니다.
6. https://사용자명.github.io/approval-note/ (예시)를 iPhone Safari에서 방문합니다.
7. 공유 → 홈 화면에 추가 → 웹 앱으로 열기(표시되는 경우) → 추가.

## 사용
- 출장정산서, 지출결의서에서 기안 → 제출 → 수령.
- 날짜별 기록 점 색상: 기안 회색 / 제출 검정 / 수령 빨강.
- 입력 중 백그라운드로 이동 시 화면 유지(운영체제가 앱을 종료하지 않은 경우).
- 작성 중인 내용은 영구 저장하지 않음. 저장한 기록만 유지.
- 실행 시 로컬 자동 백업, 설정에서 JSON 파일 백업/복구.
- 앱에 자동 업데이트 없음. 설정 → 업데이트 확인에서 승인 시 새 버전을 가져옴.
- 첫 접속은 인터넷이 필요하며, 캐시 설치 완료 후 오프라인 사용 가능.
- 2026~2027 한국 공휴일/대체공휴일 데이터 포함. 그 외 연도는 고정 휴일만 표시하며 사용자 휴무일 추가 가능.

## 향후 버전 배포
- 같은 저장소/주소를 유지합니다.
- 새 파일로 덮어쓰기 전에 파일 백업을 합니다.
- 일반 앱 업데이트 시 index.html의 approval-version 메타와 JS VERSION, version.json의 버전을 일치시킵니다.
- sw.js는 일반 기능 업데이트 때 변경하지 않습니다. 캐시된 앱 버전은 사용자가 앱 설정에서 업데이트 확인하고 승인할 때만 바뀝니다.
- iOS가 사이트 데이터/캐시를 제거하거나 홈 화면 앱을 삭제하면 저장 데이터가 사라질 수 있으므로 파일 백업을 별도로 보관합니다.
- 결재 내역이나 백업 JSON은 GitHub에 올리지 마세요. Pages는 정적 앱 파일 공개 배포만 담당합니다.
- 앱 설치/백그라운드/수동 업데이트의 실제 iOS 검증은 사용자의 기기에서 필요합니다.

공식 참고:
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios
- https://astro.kasi.re.kr/life/post/calendarData?year=2026
- https://astro.kasi.re.kr/life/post/calendarData?year=2027
