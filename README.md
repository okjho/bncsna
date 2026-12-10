# 비앤씨해운항공 홈페이지 (신규)

lolab.com 같은 흑백 톤·전체 화면 메뉴 스타일로 새로 만든 회사 사이트입니다.
문구, 3개 언어(KR/EN/中文), 문의 메일 기능은 기존 시안(cert-checker의 디자인 C)과 같습니다.

## 파일
| 파일 | 내용 |
|---|---|
| `index.html` 외 7개 | 메인, 회사소개, 서비스, 중국물류, 컨설팅, 3일 운송, 문의, 개인정보처리방침 |
| `assets/css/site.css` | 디자인 |
| `assets/js/site.js` | 화면 효과 (첫 화면 사진 전환, 숫자 카운트, 헤더, 맨 위로) |
| `assets/js/app.js` | 언어 전환, 메뉴, 문의 메일 발송 |
| `assets/js/site-config.js` | 문의 메일 연결 키, 회사 전화·이메일·주소 입력 |

## 미리보기 배포 (GitHub Pages)
1. 저장소 Settings → General → 맨 아래 Danger Zone → Change visibility → **Public**
   (무료 요금제에서는 공개 저장소만 Pages 사용 가능)
2. Settings → Pages → Source: Deploy from a branch → Branch: `main`, 폴더 `/ (root)` → Save
3. 1~2분 뒤 `https://okjho.github.io/bncsna/` 에서 확인

PC·모바일 화면을 한 번에 보려면 `https://okjho.github.io/bncsna/preview/`
(페이지·보기 방식 선택, 새 탭에서 열기 지원. 실제 공개 때는 `preview` 폴더를 지워도 됩니다.)

## 실제 공개 전 할 일
- 모든 HTML의 `<meta name="robots" content="noindex, nofollow">` 삭제
- `assets/js/site-config.js`에 Web3Forms 키와 회사 연락처 입력
- `privacy.html` 빈칸(대표자, 보호책임자, 시행일) 채우고 "초안" 안내 삭제
- 회사 도메인을 연결하려면 Settings → Pages → Custom domain에 주소 입력 후 도메인 업체에서 DNS 설정

## 더 lolab 느낌을 내려면 회사에서 받을 자료
- 첫 화면 배경 영상(10~20초), 고객사 로고, 실제 성과 숫자(절감률 등), 고객 후기, 회사 주소(지도용)

## 무료 소재 출처
`assets/media/`의 영상·사진은 Mixkit(mixkit.co) 무료 영상입니다. 출처 표기 없이 상업·비상업 사이트에 쓸 수 있는 소재이며,
영상 자체를 되팔거나 그대로 재배포하는 것은 안 됩니다. 회사 실제 영상이 생기면 같은 파일 이름으로 바꾸면 됩니다.
- hero-sea: Cargo ship sailing from a coast seen from the air (34288)
- hero-china: Shanghai containerport and cranes working (31011)
- hero-korea: Busan containerport at sunset (30124)
- aerial-yard: Huge container area on a shoreline, aerial shot (36309)

## 공유 미리보기·검색용 파일 (2026-12)

- 카톡·문자로 링크를 보내면 `assets/images/og-logo.jpg`(1200×630, 파란 배경 + 로고)가 미리보기 사진으로 뜹니다.
- 휴대폰 홈 화면에 추가하면 `assets/images/apple-touch-icon.png` 아이콘이 쓰입니다.
- `sitemap.xml`, `robots.txt`: 네이버 서치어드바이저·구글 서치콘솔 등록용입니다.
- `404.html`: 없는 주소로 들어왔을 때 보이는 안내 페이지입니다.

### 회사 도메인 연결 시 바꿀 곳

`https://okjho.github.io/bncsna/` 를 새 도메인(예: `https://www.bncsna.co.kr/`)으로 모두 바꿉니다.

- 각 페이지 `<head>` 의 `canonical`, `og:url`, `og:image`
- `sitemap.xml` 의 모든 주소
- `robots.txt` 의 `Sitemap:` 줄
- 함께 할 일: 각 페이지의 `noindex` 줄 삭제

## 현재 도메인 주소 및 Preview 도메인
- https://okjho.github.io/bncsna/
- https://okjho.github.io/bncsna/preview/
