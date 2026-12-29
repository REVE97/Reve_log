# REVE · 경력기술서

Vue 3 + TypeScript + Vite 기반의 반응형 경력기술서입니다. 웜그레이 배경과 네이비 포인트를 사용합니다.

## 실행

```sh
npm install
npm run dev
npm run build
```

## TypeScript · FSD 구조

PDF 빌드 의존성을 포함한 검증 환경은 Node.js 24입니다. Node.js 22를 사용하는 경우 22.17 이상이 필요합니다.

```text
src/
├── app/                    # 진입점, 라우터, 공통 레이아웃, 전역 스타일
├── pages/
│   ├── home/               # 경력 화면과 전용 데이터
│   ├── side-project/       # 프로젝트 소개 화면
│   ├── journal/            # Engineering / Product Log 목록·상세
│   ├── create-markdown/    # 편집 화면과 문서 생성·편집 로직
│   ├── images-to-pdf/      # 이미지 PDF 화면과 변환 로직
│   └── sample/             # 샘플 화면, 수집 모델, examples 원본
├── features/
│   ├── export-pdf/          # 문서 미리보기와 PDF 다운로드
│   └── toggle-theme/        # 테마 전환 UI와 상태
├── entities/
│   ├── post/               # 게시글 타입·수집·content 원본
│   └── side-project/       # 화면·사이드바 공유 데이터와 이미지
└── shared/                 # 공통 UI, Markdown 처리, 아이콘
```

- `@/`는 `src/`를 가리킵니다. 페이지·기능·엔티티를 외부에서 가져올 때는 슬라이스의 `index.ts` 공개 API를 사용합니다.
- 의존 방향은 `app → pages → features → entities → shared`입니다. 같은 레이어의 서로 다른 슬라이스는 직접 참조하지 않습니다. `app`, `shared`는 세그먼트 간 참조를 허용합니다.
- 한 페이지에서만 사용하는 코드는 해당 페이지의 `ui`, `model`, `lib`에 둡니다. 재사용 요구가 생기면 하위 레이어로 추출합니다.
- Markdown 파서와 제한된 색상 문법은 `shared/lib/markdown`, 편집 액션은 `pages/create-markdown/lib`에서 관리합니다.
- 전역 CSS의 선언 순서·클래스·반응형·인쇄 스타일은 유지합니다. 자산을 옮길 때 CSS URL과 템플릿 경로도 함께 수정해야 합니다.
- `pages/sample/examples`의 Vue 파일은 실행과 소스 표시 양쪽에 쓰입니다. `.jsx` 파일은 React 예시를 표시하는 텍스트 자료이며 런타임 의존성이 아닙니다.

## 검증

```sh
npm ci
npm run type-check      # Vue 템플릿을 포함한 엄격 타입 검사
npm run check:fsd       # 레이어 방향·슬라이스 경계·공개 API 검사
npm run build          # 위 두 검사 후 Vite 프로덕션 빌드 및 PDF 생성
```

화면과 기능을 변경한 뒤에는 `npm run dev`로 직접 확인합니다. 글 검색·이미지·목차, Markdown 편집·입출력, 이미지 PDF 생성, 테마 전환과 모바일 레이아웃을 변경 범위에 맞춰 점검합니다. PDF의 레이아웃은 다운로드한 파일에서 확인합니다.

## 내용 수정

`src/pages/home/model/resume.ts`에서 프로필, 기술 스택과 경력을 관리합니다.

- `profile`: 이름, 생년월일, 직무, 연락처, 소셜 링크, 기술 스택
- `experience`: 회사 목록. 새 회사를 추가하려면 고유한 `id`와 회사 정보를 추가합니다.
- `projects`: 회사별 프로젝트 목록. 기간, 제목, 요약, 상세 내용과 기술 스택을 추가합니다.
- 프로젝트의 `url`, `links`, `outcome`은 선택 항목입니다. 성과 수치는 확인된 내용만 입력합니다.
- 회사와 프로젝트의 `id`는 전체 문서에서 중복되지 않도록 지정합니다.

화면과 인쇄 문서는 같은 데이터를 사용합니다. 디자인은 `src/app/styles/style.css`에서 수정합니다.

## PDF 저장

경력기술서와 Side Project의 **미리보기**와 **PDF 다운로드**는 빌드할 때 생성한 같은 PDF 파일을 사용합니다. 미리보기를 열면 PDF.js가 각 페이지를 화면 너비에 맞춰 표시합니다. **웹 화면으로**를 누르면 원래 문서와 목차로 돌아갑니다.

### PDF 생성과 확인

`npm run build`는 Vite 빌드 후 `scripts/generate-pdf.mjs`를 실행합니다. Playwright가 로컬 미리보기 서버에서 두 페이지를 열고 Pretendard와 이미지 로딩을 확인한 뒤 A4 세로 PDF를 생성합니다. 기존 인쇄 CSS에 `scripts/pdf.css`를 추가로 적용해 자동 생성 문서의 간격을 조정합니다.

- 경력기술서 `/` → `dist/pdf/resume.pdf`
- 사이드 프로젝트 `/sideproject` → `dist/pdf/side-project.pdf`

Linux x64 빌드에서는 `@sparticuz/chromium`을 사용합니다. 다른 환경에서는 Playwright가 처음 빌드할 때 Chromium Headless Shell을 내려받아 캐시합니다. Vercel에서는 `npm run build`로 생성한 `dist`를 배포합니다.

PDF 미리보기와 다운로드는 `npm run build` 후 `npm run preview`로 확인합니다. `npm run dev`에서도 마지막 빌드의 `dist/pdf` 파일을 사용하므로 최초 확인 시와 문서 수정 후에는 다시 빌드하세요. Labs의 이미지 PDF 만들기는 별도로 `pdf-lib`를 사용합니다.

## Side Project

`/sideproject`에서 Bandiary와 MOA를 확인할 수 있습니다.

- `src/entities/side-project/model/sideProjects.ts`: 프로젝트 소개, 기능, 구현 내용, 이미지와 GitHub 링크
- `src/pages/side-project/ui/SideProjectCaseStudy.vue`: 프로젝트별 공통 화면
- `src/app/styles/style.css`: Resume과 Side Project의 공통·반응형·인쇄 스타일 통합 관리
- `src/entities/side-project/assets/`: Bandiary 첨부 원본 5장과 포트폴리오 PDF에서 추출한 MOA 소개 이미지

새 프로젝트는 데이터 배열에 추가합니다. 고유한 `id`를 지정하면 사이드바 목차에도 표시됩니다. 이미지 목록은 `screens`, 단일 소개 이미지는 `showcase`로 지정합니다. PDF 저장 시 각 프로젝트는 새 페이지에서 시작하며, 내용이 길면 다음 페이지로 이어집니다. 실제 페이지 나눔은 다운로드한 PDF에서 확인합니다.

## Engineering · Product Log

- `/engineering`: TIL, Trouble Shooting, 기술 분석 목록
- `/product-log`: 프로젝트별 개발일지, 사용자 피드백, 회고 타임라인
- `/{페이지}/{글 폴더명}`: 글 상세 주소. 예: `/engineering/test`, `/product-log/test`
- 제목·본문·태그 검색, 유형 필터, 최신순 정렬, Product Log의 프로젝트 필터를 제공합니다.
- 상세 글은 자동 목차, 코드 문법 강조, 표·인용·중첩 목록·이미지를 지원합니다.

### 글과 이미지 추가

`src/entities/post/content/Engineering` 또는 `src/entities/post/content/Product Log` 안에 글마다 폴더를 만듭니다.

```text
src/entities/post/content/
├── Engineering/
│   ├── test/
│   │   ├── index.md
│   │   └── state-flow.svg
│   └── my-new-note/
│       ├── index.md
│       └── screenshot.png
└── Product Log/
    └── test/
        ├── index.md
        └── development-flow.svg
```

글 폴더에는 `.md` 파일을 하나만 둡니다. 파일명은 자유롭게 정할 수 있으며 폴더명이 상세 URL이 되므로 영문 소문자·숫자·하이픈 사용을 권장합니다. 폴더명을 바꾸면 기존 글 주소도 바뀝니다. 이미지는 같은 글 폴더 또는 그 안의 하위 폴더에 보관합니다. 별도 글 목록 등록이나 Vue 컴포넌트 수정 없이 자동으로 읽습니다.

Markdown 상단에 아래 정보를 추가하고 그 아래에 Velog 본문을 붙여 넣습니다.

```markdown
---
title: "새 글의 제목"
date: 2026-09-09
category: TIL
project: Bandiary
tags: [Vue, JavaScript]
summary: "목록에 표시할 짧은 소개입니다."
cover: ./screenshot.png
---
# 새 글의 제목

> **주요 내용** : 학습하고 구현한 내용

## 개발 내용

본문을 작성합니다.

![화면을 설명하는 대체 텍스트](./screenshot.png)

## 개발 후기

배운 점을 정리합니다.
```

- `title`: 글 제목. 생략하면 본문의 첫 `# 제목`, 그마저 없으면 폴더명을 사용합니다.
- `date`: 작성일 또는 게시 기준일, `YYYY-MM-DD`. 날짜가 없는 글은 목록 아래에 표시합니다.
- `category`: Engineering은 `TIL`, `Trouble Shooting`, `기술 분석`, Product Log는 `개발일지`, `사용자 피드백`, `회고` 권장. 새로운 유형도 필터에 자동 추가됩니다.
- `project`: 관련 프로젝트. Product Log의 프로젝트 필터에 사용하며 생략할 수 있습니다.
- `tags`: 대괄호로 감싼 태그 목록.
- `summary`: 목록 및 상세 상단의 소개.
- `cover`: 글 폴더 기준 대표 이미지 경로. 생략하면 이미지 없이 목록을 표시합니다.

메타데이터가 없는 Velog 원문도 표시할 수 있지만 날짜·요약·분류는 위 형식으로 추가하는 것을 권장합니다. 본문의 첫 `# 제목`은 상세 페이지 제목과 중복되지 않게 제외합니다. 이후 날짜별 `#` 제목이 있으면 본문 전체 제목 수준을 한 단계 낮추고, 반복 소제목에는 고유 목차 ID를 붙입니다. 첨부 OTA 개발일지의 역사적 서술은 유지하고 테스트 도식만 추가했습니다.

### 이미지와 Markdown 지원 범위

- 로컬 이미지: `![설명](./파일명.png)`, 하위 폴더는 `./images/파일명.png`.
- 지원 확장자: `.svg`, `.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`, `.avif` (소문자).
- 외부 이미지는 `https://` 주소를 지원합니다. Velog 이미지 주소를 유지할 수 있지만 외부 서버의 제공 여부에 따라 표시가 달라집니다.
- 글 폴더 밖 상대 경로는 사용하지 않습니다. 자체 관리하려면 이미지를 글 폴더 안으로 복사하세요.
- Markdown 표·제목·링크·강조·취소선·인용·코드·중첩 목록과 줄바꿈을 지원합니다.
- 코드 문법 강조: JavaScript, TypeScript, HTML/XML, CSS, JSON, Bash 및 해당 언어의 별칭. 다른 언어는 일반 코드 블록으로 표시합니다.
- 원시 HTML은 실행하지 않고 문자로 표시합니다. Velog의 `<img>`나 `<iframe>`은 Markdown 이미지 또는 링크로 바꿔주세요. 수식·Mermaid·체크박스 전용 렌더링은 이번 범위에 포함하지 않았습니다.

### 게시·검증

새 글은 다음 순서로 추가합니다.

1. **페이지 선택**: TIL·Trouble Shooting·기술 분석은 `src/entities/post/content/Engineering`, 개발일지·사용자 피드백·회고는 `src/entities/post/content/Product Log`를 선택합니다. 기존 디렉터리의 대소문자와 `Product Log`의 공백은 그대로 유지합니다.
2. **글 폴더 생성**: 선택한 디렉터리 바로 아래에 `vue-api-error`처럼 고유한 폴더를 만듭니다. Markdown을 분류 디렉터리에 바로 넣거나 글 폴더보다 더 깊이 넣으면 현재 자동 수집 대상이 아닙니다. 글 폴더 하나가 글 하나입니다.
3. **이미지 복사**: 글 폴더에 대표 이미지와 본문 이미지를 넣습니다. 예: `cover.png`, `error.png`. 이미지가 많으면 글 폴더 안에 `images` 하위 폴더를 만들어도 됩니다.
4. **Markdown 작성**: 글 폴더 바로 아래에 `index.md` 하나를 만들고 위 예시의 메타데이터와 본문을 작성합니다. 예시 글을 복사했다면 제목·날짜·요약·분류·태그·이미지 경로를 수정합니다.
5. **이미지 연결**: `cover: ./cover.png`는 목록의 썸네일입니다. 본문에도 표시하려면 별도로 `![대표 이미지 설명](./cover.png)`을 작성합니다. `images` 하위 폴더는 `![오류 화면](./images/error.png)`처럼 참조합니다. 파일명·대소문자·확장자는 실제 파일과 일치해야 합니다.
6. **로컬 미리보기**: 프로젝트 루트에서 `npm run dev`를 실행하고 터미널에 표시된 주소를 엽니다. 해당 페이지에서 새 글이 목록에 나타나는지, 글 상세·이미지·목차·검색·필터가 정상인지 확인합니다. Engineering의 `vue-api-error` 폴더라면 상세 경로는 `/engineering/vue-api-error`입니다. 새 파일이 반영되지 않으면 새로고침하거나 개발 서버를 재시작합니다.
7. **빌드 확인**: 아래 명령을 실행해 배포 파일이 생성되는지 확인합니다. 본문 표시나 잘못된 메타데이터는 빌드만으로 모두 확인되지 않으므로 6단계의 화면 확인도 진행합니다.

```sh
npm run build
```

8. **배포 반영**: Markdown과 이미지 파일을 함께 커밋·푸시하고 기존 배포 과정에서 새 빌드를 배포합니다. Git 자동 배포가 연결되어 있으면 해당 브랜치에 푸시한 뒤 배포 완료를 확인합니다. 연결되어 있지 않으면 기존 수동 배포 절차를 따릅니다. 배포 사이트에서도 새 글의 상세 주소와 이미지를 확인합니다.

`src/entities/post/model/posts.ts`나 라우터에 글을 별도로 등록할 필요는 없습니다. `src/shared/lib/markdown/markdown.ts`는 실제 화면의 Markdown 변환에 사용되므로 유지해야 합니다.

웹 관리자·업로드 API·DB는 사용하지 않습니다. 글 파일은 공개 콘텐츠로 취급하며 비공개 자료는 넣지 않습니다. 미래 날짜를 입력해도 예약 게시가 되지 않습니다.

현재는 기존 SPA 구조를 유지합니다. 글별 정적 HTML 생성·검색엔진용 메타 정보·RSS는 추가하지 않았습니다.

구현 파일:
- `src/entities/post/model/posts.ts`: Markdown·이미지 자동 수집 및 목록 정보
- `src/shared/lib/markdown/markdown.ts`: 메타데이터, 본문 렌더링, 이미지 경로, 목차
- `src/pages/journal/ui/JournalPage.vue`: 두 기록 페이지의 공통 목록
- `src/pages/journal/ui/JournalPostPage.vue`: 공통 상세 글
- `src/app/styles/style.css`: 새 페이지를 포함한 모든 스타일

## Labs · Markdown 만들기

사이드바의 **Labs → Markdown 만들기** 또는 `/labs/createmarkdown`에서 글을 작성합니다.

1. 기록 위치를 선택합니다. Engineering에서는 `TIL`, `Trouble Shooting`, `기술 분석`, Product Log에서는 `개발일지`, `사용자 피드백`, `회고`가 분류 드롭다운에 표시됩니다. 위치를 변경하면 해당 위치의 첫 분류가 선택됩니다.
2. 제목·날짜·분류·태그·요약을 입력합니다. 태그는 쉼표로 구분합니다. 관련 프로젝트와 대표 이미지 경로는 이 폼에서 입력하지 않습니다.
3. Markdown 본문을 작성합니다. 본문에는 메타데이터를 붙이지 않습니다. 제목은 메타데이터의 `title`에만 저장하며 별도의 `# 제목`이나 이미지 예시를 자동 삽입하지 않습니다. 기존 작성 예시의 `이미지 첨부 예시` 주석과 `state-flow.svg` 예시 이미지가 함께 포함된 블록도 생성 시 제외합니다.
4. **미리보기**로 제목·날짜·태그·본문·목차를 확인하고 **작성으로 돌아가기**로 계속 수정합니다. 기존 글 페이지와 동일한 Markdown 파서를 사용하므로 본문은 `##` 소제목부터 작성하세요. 로컬 이미지 업로드·미리보기 기능은 제공하지 않습니다.
5. **MD 다운로드**를 누르면 UTF-8 `index.md` 파일이 생성됩니다. 제목·날짜·분류·본문은 필수이며, 특수문자가 포함된 메타데이터는 YAML 직렬화로 저장합니다.
6. 다운로드한 파일을 `src/entities/post/content/Engineering/글-폴더/` 또는 `src/entities/post/content/Product Log/글-폴더/`에 넣고 기존 방식으로 빌드·배포합니다. 직접 작성한 이미지 참조가 있다면 이미지도 해당 경로에 배치합니다. 브라우저에서 중복 다운로드 시 `index (1).md`처럼 이름이 바뀔 수 있으므로 글 폴더에 MD 파일 하나만 남겨주세요.

기록 위치 선택은 분류와 저장 위치 안내에 사용되며, 실제 게시 페이지는 파일을 넣는 디렉터리로 결정됩니다. 입력 내용은 현재 페이지에서만 유지되므로 페이지 이동·새로고침 전에 다운로드하세요. 자동 게시나 영구 초안 저장 기능은 포함하지 않습니다.

- `src/pages/create-markdown/ui/CreateMarkdownPage.vue`: 입력 폼·미리보기·파일 다운로드
- `src/pages/create-markdown/lib/createMarkdown.ts`: 기존 게시 형식과 호환되는 Markdown 생성
- 공통 아이콘은 `src/shared/ui/icon/icons.ts`에 `@lucide/vue` 컴포넌트를 등록하고 `<AppIcon name="labs" />` 형태로 사용합니다.

### 기존 Markdown 불러오기

미리보기 오른쪽의 **불러오기** 버튼에서 `.md` 또는 `.markdown` 파일을 선택하면 제목·작성일·분류·태그·요약·본문을 폼에 채웁니다. `cover`는 가져오지 않으며, 현재 폼에 없는 추가 메타데이터도 저장 대상에 포함하지 않습니다. 본문에 직접 작성한 이미지 링크나 제목은 그대로 가져옵니다.

분류를 기준으로 Engineering / Product Log를 자동 선택합니다. 태그는 문자열 배열이어야 하며, 날짜는 유효한 `YYYY-MM-DD`, 분류는 현재 드롭다운에서 제공하는 여섯 가지 중 하나여야 합니다. 요약·태그가 없으면 빈 값으로 채웁니다. 잘못된 파일은 오류를 표시하고 기존 폼을 유지합니다. 정상적으로 불러오면 현재 입력 내용을 교체하므로 보관할 내용은 먼저 다운로드하세요. 파일은 브라우저에서 읽으며 서버에 업로드하지 않습니다.

## Labs · 이미지 PDF 및 UI 샘플

- `/labs/imagestopdf`: JPG·PNG·WebP 선택, 순서 변경, 회전, 출력 설정, 취소, PDF 다운로드. 화면은 `src/pages/images-to-pdf/ui/ImagesToPdfPage.vue`, 페이지 배치·이미지 처리 함수는 `src/pages/images-to-pdf/lib/imagePdf.ts`입니다.
- `/labs/sample`: 샘플 검색·카테고리·페이지 이동·실행·소스 보기·복사. 새 샘플 원본을 `src/pages/sample/examples/`에 넣고 `src/pages/sample/model/samples.ts`의 목록에 등록합니다.
- 게시글 폴더명과 기존 경로(`/engineering/:slug`, `/product-log/:slug`)는 유지합니다. 콘텐츠 폴더를 다시 옮기면 `src/entities/post/model/posts.ts`의 glob과 경로 해석을 함께 변경해야 합니다.
