# FUNTION

FUNTION 스튜디오 포트폴리오 사이트. [Astro](https://astro.build)로 만든 정적 사이트입니다.

## 로컬에서 실행

Node.js 22.23.4 이상이 필요합니다.

```sh
npm install
npm run dev      # http://localhost:4321 에서 미리보기
npm run build    # dist/ 에 배포용 파일 생성
npm run preview  # 빌드 결과 미리보기
```

## 구조

```
src/
  content/work/     작업 하나 = 마크다운 파일 하나
  content.config.ts 작업 파일의 필드 정의
  pages/index.astro 홈 (작업 목록)
  pages/about.astro 정보
  pages/work/[slug].astro 작업 상세 템플릿
  layouts/Base.astro 상단 메뉴·공통 틀
  styles/global.css  색·폰트 변수 (강조색 --accent)
```

## 작업 추가하기

1. `src/content/work/` 에 새 파일을 만듭니다. 파일 이름이 주소가 됩니다.
   예: `lamp-2.md` → `/work/lamp-2/`
2. 이미지는 같은 폴더 아래 하위 폴더에 넣습니다. 예: `src/content/work/lamp-2/cover.jpg`
3. 아래 틀을 복사해 채웁니다.

```md
---
title: 작업 이름           # 필수
titleEn: ENGLISH NAME      # 선택, 제목 옆에 붙음
summary: 한 줄 설명         # 필수, 목록과 상세 상단에 나옴
fields: [제품, 웹]          # 선택, 목록의 '분야' 칸
year: 2026                 # 선택, 비우면 '—'
role: 기획 · 디자인          # 선택, 상세 페이지에만 나옴
order: 2                   # 선택, 클수록 목록 위로 (기본 0)
cover: ./lamp-2/cover.jpg  # 선택, 없으면 회색 자리 표시
coverAlt: 이미지 설명        # cover가 있으면 꼭 적기 (화면 낭독기용)
draft: true                # 선택, true면 사이트에 안 나옴
---

본문은 일반 마크다운으로 씁니다.

## 소제목

![이미지 설명](./lamp-2/detail-1.jpg)
```

4. `npm run build` 로 확인합니다. 필드가 틀리면 빌드가 어느 파일의 어느 필드인지 알려 줍니다.
5. 커밋하고 푸시하면 배포 서비스가 자동으로 다시 빌드합니다.

목록 번호(01, 02 …)는 목록 순서대로 자동으로 붙습니다.

## 배포

빌드 결과는 순수 정적 파일(`dist/`)이라 별도 어댑터가 필요 없습니다. 둘 중 하나를 고르면 됩니다.

**Cloudflare Pages**: Workers & Pages → Create → Pages → Git 저장소 연결 →
프레임워크 프리셋 `Astro`, 빌드 명령 `npm run build`, 출력 폴더 `dist`.
Node 버전은 저장소의 `.node-version` 파일로 지정됩니다.

**Vercel**: New Project → 이 저장소 가져오기. Astro를 자동으로 인식하므로 설정을 바꿀 필요가 없습니다.

도메인을 연결하면 `astro.config.mjs` 의 `site` 값을 그 주소로 바꾸세요.
