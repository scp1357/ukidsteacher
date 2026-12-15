# GitHub 입구 페이지 (교사 앱) — https://scp1357.github.io/teacher/

부모님 앱 입구(https://scp1357.github.io/kids/)와 같은 방식이에요. 이 주소를 열면 **교사 홈 웹앱**이 화면 가득 열려요.
카카오톡으로 보내면 목자와 양 떼 그림 미리보기가 나오고, 휴대폰 ‘홈 화면에 추가’를 하면 양 아이콘으로 앱처럼 쓸 수 있어요.

## 먼저 한 곳만 고쳐요
`index.html`을 메모장으로 열고, 아래 줄의 따옴표 안에 **교사 홈 웹앱 주소(…/exec)**를 넣어 저장해요.
```
var APP_URL = '교사_홈_웹앱_주소를_여기에';
```
→ 예) `var APP_URL = 'https://script.google.com/macros/s/AKfy……/exec';`
(주소를 안 넣고 올리면 입구 페이지에 “아직 교사 앱 주소가 들어가지 않았어요”라고 나와요.)

## 들어 있는 파일 (7개 모두 `teacher` 저장소 맨 바깥에 둬요)
| 파일 | 하는 일 |
|---|---|
| `index.html` | 입구 페이지. 교사 홈 웹앱 주소(APP_URL)가 들어가요 |
| `share.png` | 카카오톡·문자로 보낼 때 보이는 미리보기 그림 (1200×600) |
| `favicon.png` | 브라우저 탭 아이콘 |
| `icon-180.png` | 아이폰 ‘홈 화면에 추가’ 아이콘 |
| `icon-192.png`, `icon-512.png` | 안드로이드 ‘홈 화면에 추가’ 아이콘 |
| `manifest.webmanifest` | 안드로이드 앱 이름(유치부 교사)과 아이콘 정보 |

## 처음 만들기
1. github.com에 로그인 → 오른쪽 위 **＋ → New repository**.
2. 이름 `teacher` → **Public** → **Create repository**.
3. **uploading an existing file**(또는 **Add file → Upload files**)을 눌러 7개 파일을 한꺼번에 끌어다 놓고 **Commit changes**.
4. 저장소 **Settings → Pages**에서 Source는 **Deploy from a branch**, Branch는 **main**, 폴더는 **/(root)** → **Save**.
5. 1~2분 뒤 https://scp1357.github.io/teacher/ 를 열어 확인해요.

※ 저장소 이름을 `teacher`가 아닌 다른 이름으로 하면, `index.html`의 `og:image` · `twitter:image` 주소에 있는 `/teacher/`도 그 이름으로 바꿔 주세요(카카오톡 미리보기 그림 주소예요).

## 다시 올릴 때 (주소나 그림을 바꿨을 때)
**Add file → Upload files**로 바뀐 파일만 끌어다 놓고 **Commit changes**. 같은 이름의 파일은 새 파일로 바뀌어요.

## 알아 두면 좋은 점
- **교사용이라 검색에는 나오지 않게** 해 두었어요(`noindex`). 주소는 교사 단톡방에만 알려 주세요. 주소를 알아도 교사 이름 + 내 비밀번호가 있어야 들어갈 수 있어요.
- 홈에서 메뉴(출석 체크 · 아이들 정보 등)를 누르면 그 앱이 열리고, 각 앱의 🏠 홈 버튼을 누르면 교사 홈(구글 주소)으로 돌아와요. 다시 GitHub 입구로 시작하고 싶으면 홈 화면 아이콘을 누르면 돼요.
- **카카오톡 미리보기가 예전 그림이면:** https://developers.kakao.com/tool/debugger/sharing 에서 주소를 넣고 ‘캐시 초기화’를 눌러요.
- **홈 화면 아이콘:** 이미 추가한 아이콘은 저절로 바뀌지 않아요. 지우고 다시 ‘홈 화면에 추가’해 주세요.
