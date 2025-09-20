// HTML 문서에서 id가 "easter-egg"인 요소를 찾아 'easterEgg'라는 상수에 저장합니다.
const easterEgg = document.getElementById("easter-egg");
// 'easterEgg' 요소의 초기 텍스트 내용("정운이, 여진이, 도윤이, 하진이")을 'originalText'라는 상수에 저장해 둡니다.
const originalText = easterEgg.innerText;

// 'easterEgg' 요소에 'click' 이벤트가 발생했을 때 실행될 함수를 등록합니다.
easterEgg.addEventListener("click", () => {
  // 만약 현재 'easterEgg'의 텍스트가 처음에 저장해 둔 'originalText'와 같다면 아래 코드를 실행합니다.
  // (첫 번째 클릭 또는 다시 원래대로 돌아온 상태에서 클릭했을 때)
  if (easterEgg.innerText === originalText) {
    // 만약 'easterEgg' 요소의 클래스 목록에 'nicks' 클래스가 없다면,
    if (!easterEgg.classList.contains("nicks")) {
      // 'nicks' 클래스를 추가합니다. (style2.css에 정의된 스타일이 적용됩니다.)
      easterEgg.classList.add("nicks");
    }
    // 'easterEgg' 요소의 텍스트를 새로운 긴 문장으로 변경합니다.
    easterEgg.innerText =
      "바보 정운이, 이쁜 여진이, 수학 천재 도윤이, 무서운 하진이";
  } else {
    // 그렇지 않다면 (즉, 텍스트가 긴 문장으로 변경된 상태에서 클릭했다면) 아래 코드를 실행합니다.
    // 만약 'easterEgg' 요소의 클래스 목록에 'nicks' 클래스가 있다면,
    if (easterEgg.classList.contains("nicks")) {
      // 'nicks' 클래스를 제거합니다.
      easterEgg.classList.remove("nicks");
    }
    // 'easterEgg' 요소의 텍스트를 처음에 저장해 둔 'originalText'로 되돌립니다.
    easterEgg.innerText = originalText;
  }
});
