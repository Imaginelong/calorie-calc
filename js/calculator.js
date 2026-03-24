// ===== BMR, TDEE 계산 로직 =====

/**
 * BMR 계산 (Mifflin-St Jeor 공식)
 * @param {string} gender - 성별 ('male' 또는 'female')
 * @param {number} weight - 몸무게 (kg)
 * @param {number} height - 키 (cm)
 * @param {number} age - 나이 (세)
 * @returns {number} 기초대사량 (kcal)
 */
function calculateBMR(gender, weight, height, age) {
  if (gender === 'male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  }
}

/**
 * TDEE 계산 (총 일일 소비 칼로리)
 * @param {number} bmr - 기초대사량 (kcal)
 * @param {number} activityMultiplier - 활동계수
 * @returns {number} 일일 총 소비 칼로리 (kcal)
 */
function calculateTDEE(bmr, activityMultiplier) {
  return bmr * activityMultiplier;
}

/**
 * 하루 목표 섭취 칼로리 계산 (TDEE - 513kcal)
 * @param {number} tdee - 일일 총 소비 칼로리 (kcal)
 * @returns {number} 하루 목표 섭취 칼로리 (kcal)
 */
function calculateDailyTarget(tdee) {
  return tdee - 513;
}
