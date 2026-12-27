# 공개 디자인 시스템 사례

[English](references.md) / [한국어](references-ko.md)

| 사례 | 운영 방식 | 이 프로젝트에 반영할 점 |
| --- | --- | --- |
| Lobe Icons | 검색 가능한 시각 카탈로그를 제공하고, 아이콘 식별자로 정적 SVG를 직접 참조할 수 있게 합니다. [카탈로그](https://icons.lobehub.com/), [정적 SVG 사용법](https://github.com/lobehub/lobe-icons/tree/master/packages/static-svg) | 파일 옆에 미리보기를 두고 자산 ID를 유지해 다른 프로젝트에서 이미지를 찾고 바로 참조할 수 있게 합니다. |
| Atlassian Design | 제품에서 단일 개념을 설명하는 스팟 삽화, 흐름을 설명하는 간략한 UI, 배경 패턴을 구분합니다. 빈 상태와 오류 같은 맥락에는 스팟을 권장하고 기존 라이브러리 자산의 활용을 안내합니다. [Illustrations](https://atlassian.design/guidelines/brand/illustrations/) | 용도를 갤러리의 첫 분류로 삼고 새로 만들기 전에 기존 자산을 찾습니다. |
| Atlassian Design Color | UI 색상 토큰에 적용 대상, 역할, 강조 수준을 표현합니다. [Color](https://atlassian.design/foundations/color) | 이 원칙을 이미지 팔레트에 적용해 HEX 값마다 배경, 강조, 중립처럼 역할을 붙입니다. |
| IBM Design Language | 선, 평면, 아이소메트릭 삽화를 각각 별도의 키트로 제공합니다. [Resources](https://www.ibm.com/design/language/resources/) | 스타일마다 대표 샘플과 형태·깊이·질감 규칙을 함께 둡니다. |
| Adobe Spectrum | 선형과 그라디언트 삽화를 화면에서 필요한 주목도에 따라 구분합니다. 강한 주목도를 가진 그라디언트 삽화는 제한적으로 사용합니다. [Illustration](https://spectrum.adobe.com/foundations/visual-language/illustration) | 같은 스타일이라도 사용처와 시각적 강조 수준을 명시합니다. |
| Adobe Firefly | 스타일 참조와 구조 참조를 별도로 조절할 수 있고, 참조의 영향 강도를 지정할 수 있습니다. [Style Image Reference](https://developer.adobe.com/firefly-services/docs/firefly-api/guides/concepts/style-image-reference/), [Structure Image Reference](https://developer.adobe.com/firefly-services/docs/firefly-api/guides/concepts/structure-image-reference/) | 생성 도구를 비교할 때 분위기와 구도를 독립 조건으로 기록합니다. |
| GitHub Octodex | 하나의 개발자 마스코트를 수십 가지 엔지니어링 상황으로 변주해 고정 슬러그로 중앙 갤러리에서 관리합니다. [Octodex](https://octodex.github.com) | 단일 개인 개발자 페르소나를 버전 관리되는 20개 상황별 샘플로 확장합니다. |
| GitLab Pajamas | 일관된 선화 기반의 오픈소스 SVG 라이브러리를 운영하며, 빈 상태와 오류 화면의 일대다 재사용 가이드라인을 Git에서 관리합니다. [Pajamas](https://design.gitlab.com) | 선 굵기 통일, UI 상태 커버리지, 라이트·다크 대응 SVG 구조를 표준화합니다. |
| Open Peeps | 손그림 인물을 머리, 안경, 복장, 앉은/선 자세 같은 모듈 속성으로 분해해 조합합니다. [Open Peeps](https://www.openpeeps.com) | 비율, 안경, 기본 복장을 고정하고 장면마다 자세와 작업물 소품만 교체합니다. |
| Dropbox Design | 화면 비중에 따라 일러스트를 Hero, Spot, Mini 단계로 구분해 시각적 강조 수준을 조절합니다. [Dropbox Design](https://dropbox.design) | 페르소나 색상 정책을 Tier 0 단색 선, Tier 1 작업물 강조선, Tier 2 보조 면 단계로 분리합니다. |
| Shopify Polaris | 절제된 브랜드 톤과 접근성 규칙을 빈 상태와 피드백 같은 구체적 UI 맥락에 연결합니다. [Polaris](https://polaris.shopify.com) | 모든 페르소나 장면을 실제 저장소·화면 배치와 영문·국문 대체 텍스트에 먼저 매핑합니다. |
| Notion 에디토리얼 선화 | 최소화된 표정의 단색 잉크 선화와 절제된 단일 강조색을 사용해 글과 문서가 주인공이 되게 합니다. | 기술 블로그와 위키용 무이목구비 세선 기본 스타일(`faceless-fineline-v1`)의 기준으로 삼습니다. |
