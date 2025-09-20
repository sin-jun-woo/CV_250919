// 'addToList'라는 이름의 화살표 함수를 선언합니다. '추가' 버튼 클릭 시 또는 Enter 키 입력 시 호출됩니다.
const addToList = () => {
  // id가 "input-field"인 요소(입력창)의 값을 가져오고, trim()으로 양쪽 끝의 공백을 제거합니다.
  const newItem = document.getElementById("input-field").value.trim();
  // 만약 입력된 값이 빈 문자열이 아니라면 (즉, 사용자가 무언가를 입력했다면) 아래 코드를 실행합니다.
  if (newItem !== "") {
    // id가 "list"인 요소(ul 태그)를 찾아 'list' 상수에 저장합니다.
    const list = document.getElementById("list");
    // 'li'라는 새로운 HTML 요소를 만듭니다.
    const newListItem = document.createElement("li");
    // 새로 만든 'li' 요소의 텍스트 내용을 사용자가 입력한 값(newItem)으로 설정합니다.
    newListItem.textContent = newItem;

    // 현재 'ul' 태그 안에 있는 모든 자식 요소(li들)를 배열로 변환하여 'currentItems'에 저장합니다.
    const currentItems = [...list.children];
    // 'ul' 태그의 내부 HTML을 모두 비웁니다. (화면에서 기존 목록이 일시적으로 사라집니다.)
    list.innerHTML = "";
    // 기존 아이템 배열(currentItems)과 새로 만든 아이템(newListItem)을 합친 새로운 배열을 만듭니다.
    // 그리고 이 새로운 배열의 각 아이템에 대해 반복 작업을 수행합니다.
    [...currentItems, newListItem].forEach((item) => {
      // 각 아이템을 비워진 'ul' 태그의 자식으로 다시 순서대로 추가합니다.
      // 결과적으로 기존 목록의 맨 뒤에 새 항목이 추가된 것처럼 보입니다.
      list.appendChild(item);
    });
  }
  // 입력창의 값을 빈 문자열로 만들어 다음 입력을 위해 초기화합니다.
  document.getElementById("input-field").value = "";
};

// 'handleKeyPress'라는 이름의 화살표 함수를 선언합니다. HTML의 onkeypress 속성에 의해 키를 누를 때마다 실행됩니다.
const handleKeyPress = (event) => {
  // 만약 눌린 키가 'Enter' 키라면,
  if (event.key === "Enter") {
    // 'addToList' 함수를 호출하여 아이템을 목록에 추가합니다.
    addToList();
    // 'false'를 반환하여 폼(form) 제출과 같은 브라우저의 기본 동작을 막습니다.
    return false;
  }
  // 'Enter' 키가 아니라면 'true'를 반환하여 일반적인 키 입력 동작(글자 입력 등)을 허용합니다.
  return true;
};
