<div align="center">

# jyje/image-system

<img src="assets/brand/jyje.svg" width="112" height="112" alt="jyje 로고">

개인 디자인 시스템을 위한 이미지 생성 워크플로와 재사용 갤러리입니다.

[English](README.md) / [한국어](README-ko.md) / [갤러리](gallery/README-ko.md) / [문서](docs/README-ko.md)

</div>

jyje 개인 프로젝트에 쓸 이미지를 만들고 다시 쓰는 저장소입니다. 먼저 갤러리에서 찾아보고, 맞는 이미지가 있으면 파일을 바로 씁니다. 새 이미지가 필요하면 기존 팔레트, 스타일, 레시피를 가져와 용도에 맞게 바꿉니다.

기본 강조색은 `jyje/profile`과 `jyje/profile-2`에서 공통으로 쓰는 팥죽색 `#680C2C`입니다.

## 시작하기

GitHub나 Markdown 미리보기에서 [갤러리](gallery/README-ko.md)를 엽니다. 초기 방향을 비교할 수 있는 자체 제작 SVG 샘플 2종이 들어 있습니다. 샘플과 사용 승인 자산은 구분해 표시합니다.

Node.js 22에서 Corepack과 pnpm으로 갤러리를 갱신하고 검증할 수 있습니다. 스크립트는 Node.js 기본 모듈만 사용합니다.

```sh
corepack enable
pnpm build
pnpm check
```

## 정적 갤러리 미리보기

`pnpm site`를 실행해 같은 카탈로그에서 영문·국문 페이지를 생성합니다. 영문은 `dist/gallery/index.html`, 국문은 `dist/gallery/ko/index.html`을 엽니다. 로컬에서 언어 전환을 보려면 `dist/gallery/`를 HTTP로 제공합니다. 카테고리 필터와 태그·키워드 검색으로 자산을 찾고, 존재하는 파일 유형별 복사 버튼(`SVG 복사`, `PNG 복사` 등)으로 `raw.githubusercontent.com` 또는 외부 CDN 주소를 바로 복사할 수 있습니다.

복사한 Raw URL은 `main`의 파일을 가리킵니다. `main`에 푸시하면 [.github/workflows/pages.yml](.github/workflows/pages.yml) 워크플로가 카탈로그를 검증하고 `dist/gallery/`를 빌드해 변경 사항이 있을 때 `gh-pages` 브랜치 루트에 자동 게시합니다.

반응형 그리드는 [Through The Lens](https://github.com/Vojislav77/gallery-website)를 바탕으로 구성했습니다. MIT 라이선스 고지는 [LICENSE.template](site/LICENSE.template)에 있습니다.

- [프로젝트 목표](GOAL-ko.md)에 프로젝트 목적과 성공 기준을 정리했습니다.
- [프로젝트 계획](PLAN-ko.md)에서 초기 갤러리와 생성 파일럿의 진행 상황을 관리합니다.
- [문서](docs/README-ko.md)에서 큐레이션, 검수, 공개 사례를 확인할 수 있습니다.
- [catalog/catalog.json](catalog/catalog.json)에서 갤러리의 원본 데이터를 관리합니다.
