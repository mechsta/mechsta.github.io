# AORR 상태 머신

## 1. Target과 완료 기준

Target은 `https://mechsta.github.io`에 배포할 정적 프로페셔널 웹사이트다. 구현 범위는 정적 HTML·CSS·JavaScript이며, 데스크톱·태블릿·모바일 반응형 레이아웃, `Games` 메뉴, 키보드·터치 조작이 가능한 2차원 지렁이 게임을 포함한다. 게임은 방향 전환, 먹이, 성장, 점수, 랜덤 먹이 배치, 벽·자기 몸·먹이 관련 충돌에 따른 종료와 재시작을 제공한다.

완료 기준은 다음을 모두 만족하는 것이다.

- 공개 콘텐츠가 프로필·경력·학력·기술·프로젝트·연락처를 포함하며, 비공개 개인정보·민감정보·토큰을 노출하지 않는다.
- 정적 사이트가 주요 화면 크기에서 깨지지 않고, 메뉴·내부 링크·이미지 대체 텍스트·키보드 포커스가 정상 동작한다.
- `Games` 메뉴에서 게임으로 이동하고 사이트 내비게이션으로 복귀할 수 있다.
- 게임이 키보드와 터치 입력 모두에 반응하고, 시작·재시작·점수·게임 종료 상태를 명확히 표시한다.
- Claude의 전체 검증이 통과한다. Claude CLI를 사용할 수 없는 경우에만 `CODEX_FALLBACK`으로 동일 검증 결과를 기록하고, 그 사실을 명시한다.
- GitHub Pages 배포 전 승인 조건이 충족되고, 승인 후 공개 URL에서 사이트와 게임이 정상 동작한다.

## 2. Act: Codex가 수행할 최소 수정

현재 저장소 구조를 기준으로 먼저 진입점과 기존 자산을 확인한다. 실제 구현 파일이 없으면 정적 사이트의 최소 파일 구성을 `[사람 확인 필요]`로 확정한 뒤 다음 범위만 수정한다.

- HTML: 공개 프로필 구조, 반응형 섹션, `Games` 메뉴·게임 영역·복귀 링크·접근성 속성을 추가한다.
- CSS: 기존 디자인 토큰을 유지하고, 데스크톱·태블릿·모바일 브레이크포인트, 포커스·터치 타깃·게임 보드 레이아웃만 추가한다.
- JavaScript: 게임 상태, 방향 입력, 키보드·터치 입력, 게임 루프, 먹이·성장·점수·충돌·종료·재시작만 구현한다.
- 콘텐츠·자산: 승인된 공개 문구와 개인 사용 가능 자산만 사용한다. 정보가 없으면 임의로 채우지 않고 `[사람 확인 필요]`로 둔다.
- 한 Retry에서는 실패 원인 하나에 해당하는 관련 파일만 수정한다. 범위를 넓히거나 구조를 재작성하지 않는다.

이 문서 작성 단계에서는 위 Act를 실행하지 않는다. 코드 수정, 테스트, 이미지 생성, commit, push, 배포는 수행하지 않는다.

## 3. Observe: Claude가 실행할 테스트와 수집할 결과

Claude는 저장소 루트에서 동일한 전체 검증을 실행하고 다음 결과를 수집한다.

- HTML: 진입점·링크·필수 요소·문법 검사 결과
- CSS: 콘솔 오류, 주요 뷰포트(데스크톱·태블릿·모바일)의 레이아웃 및 오버플로 결과
- JavaScript: 콘솔 오류, 메뉴·내부 링크·포커스·이벤트 동작 결과
- GAME: 키보드 방향 전환, 터치 방향 전환, 시작·재시작, 먹이·성장·점수, 벽·자기 몸 충돌, 게임 종료 결과
- CONTENT: 공개 범위, 문구, 대체 텍스트, 민감정보·토큰 노출 여부
- TEST: 실행한 명령, 종료 코드, 실패 테스트와 재현 절차
- GITHUB/DEPLOYMENT: 승인 이후에만 Pages URL, HTTPS, 자산 경로, 404·새로고침·모바일 동작 결과

Claude CLI 사용이 불가능하면 Claude 검증 결과 대신 `CODEX_FALLBACK`을 기록하고 Codex가 동일 항목을 실행한다. 이 fallback은 Claude 검증 통과로 간주하지 않으며, 배포 전 사람 확인이 필요하다.

## 4. Reason: 실패 원인 분류

실패는 가장 직접적인 원인 하나로만 분류한다.

| 분류 | 판정 기준 |
|---|---|
| HTML | 구조, 문법, 링크, 필수 요소, 접근성 마크업 문제 |
| CSS | 레이아웃, 반응형, 시각 상태, 오버플로, 포커스 표시 문제 |
| JAVASCRIPT | 메뉴·링크·이벤트·상태 처리 또는 콘솔 오류 문제 |
| GAME | 입력, 게임 루프, 충돌, 먹이, 성장, 점수, 종료·재시작 문제 |
| CONTENT | 사실 불명확, 문구, 공개 범위, 대체 텍스트, 개인정보 문제 |
| TEST | 검증 명령·환경은 정상이나 테스트 정의 또는 실행 절차 문제 |
| ENVIRONMENT | 런타임·브라우저·의존 도구·권한·네트워크 등 실행 환경 문제 |
| GITHUB | 저장소·Pages 설정·권한·원격 접근 문제 |
| DEPLOYMENT | 배포 산출물, 경로, HTTPS, 캐시 또는 공개 URL 문제 |
| UNKNOWN | 증거가 부족하거나 둘 이상의 원인이 분리되지 않는 문제; `[사람 확인 필요]` |

## 5. Repeat: Codex 최소 수정 → Claude 동일 테스트 재실행

`VERIFYING`에서 실패하면 Claude의 증거와 하나의 원인 분류를 `RETRYING`에 기록한다. Codex는 해당 원인과 직접 관련된 파일만 최소 수정하고, 수정 내용·파일·재현 조건을 기록한다. 이후 같은 기준·같은 뷰포트·같은 입력 순서·같은 명령으로 Claude가 전체 검증을 다시 실행한다.

재검증이 통과하면 `PASSED`로 전이한다. 실패하면 원인이 실제로 하나로 분리되는지 다시 판단하여 다음 Retry를 만들며, 원인이 불명확하거나 파일 범위가 충돌하면 `HITL_REQUIRED`로 전이한다. 반복 횟수 상한과 상한 초과 처리는 `[사람 확인 필요]`로 둔다.

## 6. Stop과 HITL 조건

다음 조건에서는 루프를 멈춘다.

- 모든 Claude 전체 검증이 통과하면 `PASSED`다.
- `PASSED` 후 GitHub Pages push·배포는 자동 수행하지 않고 `DEPLOY_APPROVAL_REQUIRED`에서 사람 승인을 기다린다.
- 사람의 배포 승인이 있으면 배포하고 공개 URL을 확인한 뒤 `DEPLOYED`로 전이한다. 승인이 없으면 `DEPLOY_APPROVAL_REQUIRED`에 머문다.
- 요구사항·공개 콘텐츠·브랜드 자산·저장소 구조가 불명확하거나 안전한 판단이 불가능하면 `HITL_REQUIRED`로 전이한다.
- Claude CLI 또는 검증에 필요한 환경을 복구할 수 없으면 `CODEX_FALLBACK`으로 기록하고 사람 확인을 요청한다. 외부 권한·토큰·GitHub 설정이 필요한 경우 임의로 진행하지 않는다.
- 동일 원인이 반복되거나 안전한 최소 수정으로 해결되지 않으면 `BLOCKED`로 전이한다.
- 토큰이나 비공개 정보가 노출될 우려가 있으면 즉시 정지하고 `HITL_REQUIRED`로 전이한다.

허용 상태와 기본 전이는 `READY → ACTING → VERIFYING → PASSED → DEPLOY_APPROVAL_REQUIRED → DEPLOYED`다. 실패 시 `VERIFYING → RETRYING → ACTING`, 불명확·승인 필요 시 `HITL_REQUIRED`, 복구 불가 시 `BLOCKED`로 전이한다.

## 7. 개발 루프 표

| 루프 | 입력 | Codex Act | Claude Verify | 통과 기준 | 다음 상태 |
|---|---|---|---|---|---|
| 0. 준비 | `MEMORY.md`, `STEP1_ANALYSIS.md`, 저장소 구조 | 요구사항·파일 경로·검증 범위를 기록하고 변경하지 않음 | Claude CLI 및 검증 가능 여부 확인 | 범위와 담당이 명확함 | `ACTING` 또는 `HITL_REQUIRED` |
| 1. 최소 구현 | 승인된 콘텐츠·현재 정적 파일 | HTML·CSS·JavaScript의 최소 구현만 수정 | 전체 HTML/CSS/JavaScript/GAME/CONTENT 검사 | 필수 기능과 오류 기준 충족 | `VERIFYING` |
| 2. 검증 | Codex 변경분 | 대기, 수정 없음 | 동일 명령·뷰포트·입력으로 전체 검증 및 결과 수집 | 모든 항목 통과 | `PASSED` |
| 3. Retry | 실패 증거 1건·분류 1개·관련 파일 | 원인 하나와 관련 파일만 최소 수정 | 동일 전체 검증 재실행 | 실패 원인 해소 및 전체 통과 | `VERIFYING` 또는 `HITL_REQUIRED` |
| 4. Fallback | Claude CLI 사용 불가 증거 | `CODEX_FALLBACK`으로 동일 검증 수행 | 실행 불가 사유를 결과에 기록 | 사람 확인 전까지 Claude 통과로 취급하지 않음 | `HITL_REQUIRED` 또는 `BLOCKED` |
| 5. 배포 승인 | `PASSED` 결과, Pages 대상·URL | push·배포 전 변경 요약과 위험을 제시 | 배포 전 로컬 산출물 재확인 | 사람의 명시적 승인 | `DEPLOY_APPROVAL_REQUIRED` |
| 6. 배포 확인 | 승인, GitHub Pages 결과 | 승인된 변경을 push·배포 | 공개 URL·HTTPS·404·자산·반응형·게임 재확인 | 공개 URL에서 전체 기능 통과 | `DEPLOYED` 또는 `RETRYING` |
| 7. 중단 | 불명확 요구·권한·보안·환경 차단 | 작업 중지, 증거와 필요한 결정을 기록 | 재현 정보 및 미검증 항목 기록 | 사람 결정 또는 차단 해소 | `HITL_REQUIRED` 또는 `BLOCKED` |
## Self-Correcting TDD Loop

### Roles and verified runtime

- Worker: Codex. Codex analyzes the repository and applies only the minimum code change needed for one identified cause.
- Verifier: Claude Code CLI Sonnet. Codex does not duplicate tests executed by Claude.
- CLI check (2026-07-23): Claude Code is installed at `C:\Users\mechs\.local\bin\claude.exe`, version `2.1.206`; direct execution succeeds, but the install directory is missing from the current PATH, so bare `claude` is not resolvable.
- Login and model discovery: not yet verified. Selected Sonnet model: `UNVERIFIED`; Sonnet 5 availability is not confirmed.
- Fallback: `CODEX_FALLBACK` is permitted only if Claude cannot be authenticated or executed after using the absolute path/PATH correction. If used, Codex performs both changes and verification and records the fallback reason. Claude verification results must not be claimed.

### Loop order

1. Claude runs the baseline test suite before any change.
2. Claude reports failed checks, key errors, related files and lines, and a deterministic fingerprint.
3. Codex identifies one cause and changes only the minimum required code/files.
4. Claude reruns the same test suite.
5. On failure, Claude reports the new result and fingerprint.
6. Codex makes the next minimum correction and requests Claude verification.
7. The state is `PASSED` only when Claude's complete verification suite passes.

### Verification scope

- File existence and relative paths
- HTML structure and internal links
- Responsive CSS
- JavaScript errors
- Worm game behavior and keyboard/touch input
- Local HTTP responses
- Viewports: 375px, 768px, and 1440px
- GitHub Pages compatibility

### Failure record and retry policy

Every baseline, retry, fallback, and final verification record must include: executor and model, command, exit code, key error, related file/line, fingerprint, and final state.

- Maximum six retries per error.
- Stop when the same fingerprint occurs six times.
- Each retry addresses one cause and changes the minimum file set.
- Tests must not be deleted or weakened.
- `PASSED` requires the full Claude suite; otherwise use `RETRYING`, `CODEX_FALLBACK`, `HITL_REQUIRED`, or `BLOCKED` as applicable.

## Step 8 Change Request 실행 순서

`CHANGE_REQUEST.md`의 CR-01부터 CR-07까지 의존성 순서로 진행한다. 먼저 가상 콘텐츠 표기·공개 범위·사진/애니메이션 자산 사용권을 사람 확인하고, 이후 콘텐츠 구조·시각 개선·자산·모션·반응형을 구현한다. 모든 Claude 검증 통과 후 별도 배포 승인을 받는다.
