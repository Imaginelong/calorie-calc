# 프로젝트 개요
- 서비스명: 체지방 감량 칼로리 계산기
- 목표: 체지방 -2kg/월 목표에 맞는 하루 섭취 칼로리를 계산해주는 한 페이지 웹앱

# 기술 스택
- HTML / CSS / Vanilla JavaScript (단일 파일: index.html)
- 프레임워크 없음 — 설치 없이 브라우저에서 바로 실행
- BMR 계산식: Mifflin-St Jeor 공식

# 작업 규칙
- 새 기능은 REQUIREMENTS.md 기준으로 만든다
- 한 번에 큰 변경 금지, 작은 커밋으로 나눈다
- 변경 전에 계획을 먼저 말한다

## 작업 마무리 규칙
- 작업이 끝나면 반드시 아래 순서를 따른다:
  1. 오늘 작업 내용을 CLAUDE.md 작업 이력에 정리한다
  2. 정리가 끝나면 나에게 이렇게 물어본다:
     "파일 분리 정리를 하겠습니까? (Y/N)"
  3. Y를 선택하면 변경된 코드를 역할별 파일로 분리 정리한다
  4. N을 선택하면 그대로 마무리한다
- 이 규칙은 내가 "마무리", "오늘 끝", "여기까지" 같은 말을 했을 때 자동으로 실행한다

# 스타일 규칙
- 메인 색상: #2563eb (파란색)
- 버튼은 둥근 모서리 (rounded-lg)
- 모바일 먼저 반응형으로
- 최대 너비: 540px (모바일 중심 레이아웃)

# 완료된 작업
- [x] REQUIREMENTS.md 작성
- [x] index.html 초기 버전 생성
  - 신체 정보 입력 폼 (성별, 나이, 키, 몸무게)
  - 활동량 선택 (5단계)
  - BMR / TDEE / 목표 섭취 칼로리 계산 및 결과 표시
  - 유효성 검사 (미입력 항목 에러 처리)
- [x] 서비스 소개 섹션 추가 (입력 폼 위, 3가지 핵심 포인트)
- [x] 활동량 선택 UI 개선 (2025-03-23)
  - 직업 + 운동 횟수 + 걸음 수 조합으로 구체적으로 변경
  - 레이아웃을 세로 배치 (제목 위, 설명 아래)로 변경
  - 설명 폰트: 12px, 색상: #999 (active 상태: #6b9bd2)
- [x] REQUIREMENTS.md 업데이트 (활동량 옵션 상세 명시)
- [x] GitHub 저장소 생성 및 초기 커밋
  - 저장소: https://github.com/Imaginelong/calorie-calc.git
- [x] GitHub Pages 배포
  - 링크: https://imaginelong.github.io/calorie-calc/
- [x] Vercel 배포
  - 링크: https://calorie-calculator-flax.vercel.app
- [x] 파일 분리 작업 시작 (2025-03-24)
  - css/, js/ 폴더 생성
  - base.css, layout.css, card.css, button.css, result.css 생성
  - calculator.js, ui.js 생성
  - index.html에서 CSS/JS 분리 적용 (중단됨)

# 현재 상태
- ✅ index.html 단일 파일로 기본 기능 완성
- ✅ 모든 요구사항 구현 완료 (REQUIREMENTS.md와 100% 일치)
- ✅ 2가지 배포 링크 활성화:
  - GitHub Pages: https://imaginelong.github.io/calorie-calc/
  - Vercel: https://calorie-calculator-flax.vercel.app
- ✅ 메인 색상 #2563eb (파란색) 적용 완료
- ✅ 반응형 디자인 (모바일 중심, 최대 너비 540px)
- ✅ 파일 분리 작업 중단됨 (단일 파일 유지)

# 다음에 할 일
- [ ] 사용자 피드백 수집 및 분석
- [ ] UI/UX 개선 (피드백 기반)
- [ ] 추가 기능 검토 (예: 결과 저장, 계산 기록)
- [ ] 다른 감량 목표 설정 옵션 추가 (선택사항)
- [ ] 휴대기기 테스트 강화
- [ ] 파일 분리 작업 재개 (선택사항)

# 다음에 할 일
- [ ] 사용자 피드백 수집 및 분석
- [ ] UI/UX 개선 (피드백 기반)
- [ ] 추가 기능 검토 (예: 결과 저장, 계산 기록)
- [ ] 다른 감량 목표 설정 옵션 추가 (선택사항)
- [ ] 휴대기기 테스트 강화
