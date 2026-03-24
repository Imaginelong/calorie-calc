// ===== 상태 관리 =====
let selectedGender = null;
let selectedActivityMultiplier = null;

// ===== 성별 선택 =====
/**
 * 성별 선택 처리
 * @param {string} gender - 선택된 성별 ('male' 또는 'female')
 */
function selectGender(gender) {
  selectedGender = gender;
  document.getElementById('btn-male').classList.remove('active');
  document.getElementById('btn-female').classList.remove('active');
  document.getElementById('btn-' + gender).classList.add('active');
}

// ===== 활동량 선택 =====
/**
 * 활동량 선택 처리
 * @param {string} id - 활동량 버튼 ID
 * @param {number} multiplier - 활동계수
 */
function selectActivity(id, multiplier) {
  selectedActivityMultiplier = multiplier;
  const ids = ['sedentary', 'light', 'moderate', 'active', 'very-active'];
  ids.forEach(function(i) {
    document.getElementById('activity-' + i).classList.remove('active');
  });
  document.getElementById('activity-' + id).classList.add('active');
}

// ===== 계산 실행 =====
/**
 * 칼로리 계산 및 결과 표시
 */
function calculate() {
  const age = parseFloat(document.getElementById('age').value);
  const height = parseFloat(document.getElementById('height').value);
  const weight = parseFloat(document.getElementById('weight').value);

  // 유효성 검사
  if (!selectedGender || !selectedActivityMultiplier || !age || !height || !weight) {
    document.getElementById('error-msg').classList.add('visible');
    return;
  }
  document.getElementById('error-msg').classList.remove('visible');

  // BMR 계산
  const bmr = calculateBMR(selectedGender, weight, height, age);

  // TDEE 계산
  const tdee = calculateTDEE(bmr, selectedActivityMultiplier);

  // 하루 목표 섭취 칼로리 계산
  const target = calculateDailyTarget(tdee);

  // 결과 표시
  document.getElementById('result-bmr').textContent = Math.round(bmr).toLocaleString();
  document.getElementById('result-tdee').textContent = Math.round(tdee).toLocaleString();
  document.getElementById('result-target').textContent = Math.round(target).toLocaleString();

  // 결과 영역 보이기
  document.getElementById('result-area').classList.add('visible');

  // 결과 위치로 스크롤
  document.getElementById('result-area').scrollIntoView({ behavior: 'smooth' });
}
