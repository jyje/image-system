# 페르소나 일러스트레이션 시스템

[English](persona-system.md) / [한국어](persona-system-ko.md)

이 문서는 프로필, 기술 문서, 발표 자료, 제품 UI 전반에서 재사용하는 무이목구비 세선 개발자 페르소나(`faceless-fineline-v1`)와 상황별 샘플 20종을 정의합니다.

등록된 비교 샘플은 [catalog/catalog.json](../catalog/catalog.json)과 [gallery/README-ko.md](../gallery/README-ko.md)에서, 기계 판독용 20개 상황 설계는 [catalog/persona-scenes.json](../catalog/persona-scenes.json)에서 관리합니다. 검수 기준은 [curation-ko.md](curation-ko.md), 외부 디자인 시스템 배경은 [references-ko.md](references-ko.md)를 참고합니다.

## 캐릭터 명세 (`faceless-fineline-v1`)

자세와 소품만 바꿔도 모든 장면이 하나의 페르소나로 읽히도록 아래 기준을 고정합니다.

- **비율**: 5.5-6등신. 항상 머리부터 단정한 신발까지 전신이 보이도록 배치하고 사방에 충분한 순백 여백(`15-20%`)을 남깁니다.
- **선 성격**: `#FFFFFF` 바탕 위 `#193747` 잉크 색상의 균일한 가는 선(약 0.3mm 제도용 펜 느낌). 머리, 피부, 상의, 바지, 신발 내부는 모두 흰 여백으로 비우고 면 채색, 음영, 해칭, 그라디언트, 그림자는 피합니다.
- **머리와 얼굴**: 눈·눈썹·코·입을 생략한 무이목구비 윤곽. 깔끔한 턱선과 귀 외곽, 자연스러운 가르마 짧은 머리, 얇은 안경테만 유지합니다.
- **의상**:
  - **기본형 (`S01`)**: 얇은 둥근 안경, 깔끔한 목넥 니트, 테이퍼드 슬랙스, 단정한 무지 스니커즈.
  - **아우터 변형 (`S02`, `S03`)**: 크루넥 티셔츠 위 오픈 노칼라 초어 재킷 또는 캐주얼 블레이저, 일자 슬랙스, 미니멀 더비 슈즈. 한 시리즈 안에서 완전한 복장 연속성이 필요할 때는 기본형을 쓰고, 공식 개요나 구조 설명 장면에는 아우터 변형을 허용합니다.
- **착석 구도**: 앉아서 작업하는 장면도 오픈 와이어프레임 스툴과 가느다란 사이드 스탠드를 사용해 단정한 바지와 신발이 가려지지 않게 합니다.

## 색상 사용 단계 (`profile-light-v1` · `profile-dark-v1`)

캐릭터 본체는 모든 장면에서 채색 없는 세선으로 유지합니다. 색상은 화면의 주목도 필요에 따라 3단계로만 절제해 사용해 주변 글과 균형을 맞춥니다.

| 단계 | 라이트 팔레트 (`profile-light-v1`) | 다크 팔레트 (`profile-dark-v1`) | 적용 맥락 |
| --- | --- | --- | --- |
| **Tier 0 - 단색 세선** | `#FFFFFF` 바탕 위 전체 `#193747` 선 | `#13242E` 바탕 위 전체 `#E8F0F3` 선 | 글 가독성이 중심인 기술 글, 위키 노트, README 본문, 차분한 프로필 소개 (`S01`, `S02`, `S13`) |
| **Tier 1 - 작업물 강조선** | 인물은 `#193747` 선 유지, 활성 작업물·연결선·그래프 곡선·문제 구간에만 면 채우기 없이 `#680C2C` 선 | 인물은 `#E8F0F3` 선, 작업물 선만 `#F0A6BF` | 구조 설명, 멀티 에이전트·파이프라인 흐름, 클러스터 운영, 디버깅 추적, 404 경로 (`S03`, `S05`-`S11`, `S14`, `S18`, `S19`) |
| **Tier 2 - 저채도 면 보조** | 인물은 채색 없는 `#193747` 선 유지, 핵심 소품 뒤나 우측 영역에만 `#F3F6F7` 면 또는 `#FBE1E9` 보조 면 + `#680C2C` 강조선 1개 배치 | 인물 `#E8F0F3`, 보조 면 `#1D343F` 또는 `#365360`, 강조선 `#F0A6BF` | 대표 랜딩, `quiet-tray-v1`과 결을 맞추는 빈 상태, 마일스톤, 와이드 발표 표지(`persona-card-v1`), 릴리스 안내 (`S04`, `S12`, `S15`-`S17`, `S20`) |

### 색상 가드레일

- 캐릭터의 머리, 피부, 의상, 바지, 신발에는 단색 채우기를 넣지 않습니다.
- 상태 표현 때문에 원색(초록·노랑·빨강)을 섞지 않습니다. 디버깅(`S18`)이나 상태 표시(`S10`, `S11`, `S20`)에서도 인물은 `#193747` 중립으로 두고 `#680C2C` 하나로만 초점을 잡습니다.
- `#FBE1E9` 보조 면은 전체 캔버스 면적의 약 15% 이하로 유지해 선화가 주인공이 되게 합니다.
- 최종 승인 SVG에서는 인물 선(`ink`)과 작업물 강조선(`accent`)을 별도 `<g>` 그룹으로 분리해 다크 모드(`profile-dark-v1`)에 바로 대응합니다.

## 상황별 샘플 20종 (`S01`-`S20`)

현재 `S01`-`S03` 3종은 [gallery/README-ko.md](../gallery/README-ko.md)에 비교용 샘플(`sample`)로 등록되어 있습니다. 나머지 17종(`S04`-`S20`)은 [catalog/persona-scenes.json](../catalog/persona-scenes.json)에 고정 자산 ID와 레시피를 미리 정의해 단계적으로 제작합니다.

### A. 프로필과 핵심 동작

| 번호 | 자산 ID | 상태 | 레시피 | 색상 단계 | 주요 배치 | 자세와 소품 |
| --- | --- | --- | --- | --- | --- | --- |
| **S01** | `persona-coding-stool-v1` | `sample` | `persona-spot-v1` | Tier 0 | 프로필 소개 및 코딩 글 | 오픈 와이어프레임 스툴에 앉아 슬림 노트북으로 차분하게 코딩 |
| **S02** | `persona-design-tablet-v1` | `sample` | `persona-spot-v1` | Tier 0 | 구조 설계 및 리뷰 문서 | 서서 태블릿과 스타일러스로 구조를 스케치·설명 |
| **S03** | `persona-build-nodes-v1` | `sample` | `persona-spot-v1` | Tier 1 | 플랫폼 및 시스템 개요 | 손에 든 `#680C2C` 와이어프레임 큐브와 점선 네트워크 노드 연결 |
| **S04** | `persona-milestones-badges-v1` | `planned` | `persona-spot-v1` | Tier 2 | 경력 타임라인 및 자격 소개 | 세로로 정렬된 와이어프레임 마일스톤을 안내하며 최상단 배지만 `#FBE1E9` + `#680C2C` 강조 |

### B. AI와 데이터 워크플로

| 번호 | 자산 ID | 상태 | 레시피 | 색상 단계 | 주요 배치 | 자세와 소품 |
| --- | --- | --- | --- | --- | --- | --- |
| **S05** | `persona-agent-team-v1` | `planned` | `persona-spot-v1` | Tier 1 | 멀티 에이전트 구조 및 가이드 | `#680C2C` 점선 메시지 호로 연결된 3개의 에이전트 노드를 조율 |
| **S06** | `persona-chat-ops-v1` | `planned` | `persona-spot-v1` | Tier 1 | 대화형 워크플로 및 온보딩 | 슬림 모바일 기기와 말풍선, `#680C2C` 인증 체크 윤곽을 확인 |
| **S07** | `persona-ml-pipeline-v1` | `planned` | `persona-spot-v1` | Tier 1 | ML 파이프라인 및 워크플로 자동화 | 4단계 와이어프레임 파이프라인에서 `#680C2C` 활성 단계와 화살표를 지시 |
| **S08** | `persona-spatial-twin-v1` | `planned` | `persona-spot-v1` | Tier 1 | 공간 맵핑 및 3D 모델 사례 | 양손 위 아이소메트릭 공간 그리드에서 `#680C2C` 기준 윤곽을 점검 |

### C. 인프라와 운영

| 번호 | 자산 ID | 상태 | 레시피 | 색상 단계 | 주요 배치 | 자세와 소품 |
| --- | --- | --- | --- | --- | --- | --- |
| **S09** | `persona-home-cluster-v1` | `planned` | `persona-spot-v1` | Tier 1 | 클러스터 구성 및 하드웨어 랩 문서 | 오픈 선반 위 다중 노드 랙에서 `#680C2C` 연산 노드 링크를 연결 |
| **S10** | `persona-gitops-sync-v1` | `planned` | `persona-spot-v1` | Tier 1 | 지속적 배포 및 상태 동기화 문서 | 브랜치 분기와 클러스터 육각 노드를 `#680C2C` 순환 동기화 화살표로 연결 |
| **S11** | `persona-observability-v1` | `planned` | `persona-spot-v1` | Tier 1 | 모니터링 대시보드 및 운영 문서 | 테두리 없는 시계열 그래프에서 `#680C2C` 핵심 메트릭 곡선을 관찰 |
| **S12** | `persona-hybrid-balance-v1` | `planned` | `persona-spot-v1` | Tier 2 | 하이브리드 아키텍처 및 비용 최적화 | 클라우드와 온프레미스 서버 상자의 균형을 `#F3F6F7` 보조 면과 `#680C2C` 중심선으로 표현 |

### D. 글쓰기, 큐레이션, 발표

| 번호 | 자산 ID | 상태 | 레시피 | 색상 단계 | 주요 배치 | 자세와 소품 |
| --- | --- | --- | --- | --- | --- | --- |
| **S13** | `persona-digital-garden-v1` | `planned` | `persona-spot-v1` | Tier 0 | 기술 글쓰기, 위키 노트, 아카이브 | 펼친 노트 위로 연결된 3장의 와이어프레임 지식 카드가 떠오르는 모습 |
| **S14** | `persona-pilot-curation-v1` | `planned` | `persona-spot-v1` | Tier 1 | 실험 목록 및 파일럿 템플릿 | 3장의 와이어프레임 실험 카드 중 `#680C2C`로 선택된 카드 하나를 들어 올림 |
| **S15** | `persona-presenting-board-v1` | `planned` | `persona-card-v1` | Tier 2 | 발표 표지 및 와이드 배너 | 와이드 오른쪽 1/3의 `#F3F6F7` 패널 앞에서 왼쪽 제목 여백을 향해 열린 손으로 안내 |
| **S16** | `persona-curating-gallery-v1` | `planned` | `persona-spot-v1` | Tier 2 | 디자인 리뷰 및 에셋 검수 가이드 | 2개의 프레임을 비교하며 승인 프레임에 `#680C2C` 선과 작은 `#FBE1E9` 배지를 표시 |

### E. 제품 UI와 상태 피드백

| 번호 | 자산 ID | 상태 | 레시피 | 색상 단계 | 주요 배치 | 자세와 소품 |
| --- | --- | --- | --- | --- | --- | --- |
| **S17** | `persona-empty-state-v1` | `planned` | `persona-spot-v1` | Tier 2 | 빈 목록 및 초기 화면 | `quiet-tray-v1`과 통일된 `#F3F6F7`·`#FBE1E9` 보조 면과 `#680C2C` 점이 놓인 빈 트레이 옆에 선 모습 |
| **S18** | `persona-debugging-v1` | `planned` | `persona-spot-v1` | Tier 1 | 장애 회고 및 트러블슈팅 문서 | 미니멀 돋보기로 떠 있는 로그 블록 안 `#680C2C` 문제 라인 한 줄을 살핌 |
| **S19** | `persona-not-found-v1` | `planned` | `persona-spot-v1` | Tier 1 | 404 경로 없음 및 점검 안내 | 접힌 와이어프레임 지도를 들고 `#680C2C` 열린 원으로 끝난 점선 경로를 바라봄 |
| **S20** | `persona-shipped-v1` | `planned` | `persona-spot-v1` | Tier 2 | 릴리스 노트 및 완료 화면 | 릴리스 상자 위로 작은 `#FBE1E9` 원과 `#680C2C` 체크 스파크가 떠오르는 모습 |

## 잔여 장면 제작 워크플로

1. `persona-coding-stool-v1.png`를 스타일·비율 기준(5.5-6등신, 무이목구비, `#193747` 세선)으로 삼아 카테고리별 3-4종씩 소규모 배치로 생성합니다.
2. 원본 배치와 실험 기록은 먼저 `temp/`에 보관하고, 등신비·안경테 연속성·순수 `#FFFFFF` 배경·`#680C2C` 절제 원칙을 검수합니다.
3. 승인한 장면은 PNG와 함께 `ink`/`accent` 그룹이 분리된 SVG로 정리해 라이트·다크 테마에 대응합니다.
4. `catalog/catalog.json`에 자산을 등록하고 `catalog/persona-scenes.json` 상태를 갱신한 뒤 `pnpm build && pnpm check`로 검증합니다.
