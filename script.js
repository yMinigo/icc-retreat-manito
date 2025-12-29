// ==================================================
// FIXED MANITO MAPPING (GENERATED RANDOMLY ONCE)
// ==================================================
// Logic:
// 1. All participants were shuffled.
// 2. Assigned in a circular chain to ensure no self-matching and everyone has 1 assignment.
// 3. Mapping Key Format: "이름_생년월일"
// ==================================================

const MANITO_MAPPING = {
    // 윤지예 -> 장하은
    "윤지예_19981018": "장하은",
    // 장하은 -> 김성현
    "장하은_19930423": "김성현",
    // 김성현 -> 고영민
    "김성현_19990801": "고영민",
    // 고영민 -> 왕민규
    "고영민_19970620": "왕민규",
    // 왕민규 -> 박인애
    "왕민규_19911108": "박인애",
    // 박인애 -> 문예빈
    "박인애_20040708": "문예빈",
    // 문예빈 -> 전형석
    "문예빈_20040116": "전형석",
    // 전형석 -> 조선정
    "전형석_19920412": "조선정",
    // 조선정 -> 박신애
    "조선정_19940510": "박신애",
    // 박신애 -> 윤지예
    "박신애_20010329": "윤지예"
};

// ==================================================
// DOM ELEMENTS
// ==================================================
const nameInput = document.getElementById('username');
const birthdateInput = document.getElementById('birthdate');
const checkBtn = document.getElementById('check-btn');
const resetBtn = document.getElementById('reset-btn');
const inputSection = document.getElementById('input-section');
const resultSection = document.getElementById('result-section');
const userDisplay = document.getElementById('user-display');
const manitteeNameDisplay = document.getElementById('manittee-name');

// ==================================================
// EVENT LISTENERS
// ==================================================
checkBtn.addEventListener('click', handleCheck);
resetBtn.addEventListener('click', resetView);

// Allow "Enter" key to trigger check
birthdateInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        handleCheck();
    }
});

// ==================================================
// LOGIC FUNCTIONS
// ==================================================

function handleCheck() {
    const name = nameInput.value.trim();
    const birthdate = birthdateInput.value.trim();

    // Basic Validation
    if (!name || !birthdate) {
        alert('이름과 생년월일을 모두 입력해주세요.');
        return;
    }

    if (birthdate.length !== 8) {
        alert('생년월일은 8자리로 입력해주세요. (예: 19980101)');
        return;
    }

    // Create Key
    const key = `${name}_${birthdate}`;
    console.log(`Checking key: ${key}`); // Debugging purpose

    // Lookup
    const manittee = MANITO_MAPPING[key];

    if (manittee) {
        showResult(name, manittee);
    } else {
        alert('입력하신 정보가 명단에 없어 마니또를 확인할 수 없습니다.\n이름과 생년월일(8자리)을 정확히 입력했는지 확인해주세요.');
    }
}

function showResult(user, manittee) {
    userDisplay.textContent = user;
    manitteeNameDisplay.textContent = manittee;

    // Switch Views
    inputSection.classList.add('hidden');
    resultSection.classList.remove('hidden');
}

function resetView() {
    // Clear inputs
    nameInput.value = '';
    birthdateInput.value = '';

    // Switch Views
    resultSection.classList.add('hidden');
    inputSection.classList.remove('hidden');
}