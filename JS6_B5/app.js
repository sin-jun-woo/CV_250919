// HTML 문서에서 id가 "input-text"인 요소를 찾아 'inputText'라는 상수에 저장합니다.
const inputText = document.getElementById("input-text");
// HTML 문서에서 id가 "answer"인 요소를 찾아 'answer'라는 상수에 저장합니다.
const answer = document.getElementById("answer");
// 하트 아이콘을 'heartIcon'이라는 상수에 문자열로 저장합니다.
const heartIcon = "❤️";

// 'inputText' 요소에 'change' 이벤트가 발생했을 때 실행될 함수를 등록합니다.
// 'change' 이벤트는 사용자가 입력창에 값을 입력한 후, 포커스를 잃었을 때(예: 다른 곳을 클릭하거나 Enter 키를 눌렀을 때) 발생합니다.
inputText.addEventListener("change", (event) => {
  // 만약 'inputText'의 값(value)이 빈 문자열이 아니라면, 즉 사용자가 무언가를 입력했다면 아래 코드를 실행합니다.
  if (inputText.value !== "") {
    // 'answer' 요소의 내부 HTML(innerHTML)을 변경합니다.
    // 현재 입력된 값(inputText.value)에 heartIcon을 더한 문자열로 설정합니다.
    // (참고: `inputText.value += heartIcon`은 `inputText.value` 자체도 변경하지만, 그 결과값이 `answer.innerHTML`에 할당됩니다.)
    answer.innerHTML = inputText.value += heartIcon;
    // 'inputText'의 값을 빈 문자열로 만들어 입력창을 초기화합니다.
    inputText.value = "";
  }
});
