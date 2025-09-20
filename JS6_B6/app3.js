// 스크립트가 처음 실행될 때, id가 "list"인 ul 요소의 모든 자식(li들)을 가져와 배열 형태로 'initialItems' 상수에 저장합니다.
// 이 상수는 '초기 배열로 정렬' 옵션을 선택했을 때 원래 순서로 되돌리기 위해 사용됩니다.
const initialItems = [...document.getElementById("list").children];

// id가 "sortSelect"인 select(드롭다운 메뉴) 요소를 찾아 'sortSelect' 상수에 저장합니다.
const sortSelect = document.getElementById("sortSelect");

// 'sortSelect' 요소에 'change' 이벤트 리스너를 추가합니다.
// 사용자가 드롭다운 메뉴에서 다른 옵션을 선택할 때마다 이 함수가 실행됩니다.
sortSelect.addEventListener("change", () => {
  // 현재 선택된 option의 value 값("default", "alphabetical", "length")을 가져옵니다.
  const sortValue = sortSelect.value;
  // id가 "list"인 ul 요소를 찾아 'list' 상수에 저장합니다.
  const list = document.getElementById("list");
  // 현재 화면에 표시된 li 요소들을 배열 형태로 'items' 변수에 저장합니다.
  let items = [...list.children];

  // 만약 선택된 값이 "alphabetical"이라면,
  if (sortValue === "alphabetical") {
    // items 배열을 정렬합니다. sort 메서드는 비교 함수를 인자로 받습니다.
    items.sort((a, b) => {
      // 각 li 요소의 텍스트 내용(textContent)을 기준으로 가나다순으로 정렬합니다.
      // localeCompare는 다국어(한글 포함)를 올바르게 비교해 줍니다.
      return a.textContent.localeCompare(b.textContent);
    });
    // 만약 선택된 값이 "length"라면,
  } else if (sortValue === "length") {
    // items 배열을 정렬합니다.
    items.sort((a, b) => {
      // 각 li 요소의 텍스트 내용의 길이를 기준으로 오름차순으로 정렬합니다.
      return a.textContent.length - b.textContent.length;
    });
  } else {
    // 위의 두 경우가 아니라면 (즉, "default"가 선택되었다면),
    // items 배열을 스크립트 시작 시 저장해 둔 초기 순서('initialItems')로 되돌립니다.
    items = [...initialItems];
  }

  // 정렬된 순서대로 화면을 다시 그리기 위해, 현재 ul 목록의 모든 내용을 비웁니다.
  list.innerHTML = "";
  // 정렬된 'items' 배열의 각 항목('item')에 대해 반복 작업을 수행합니다.
  items.forEach((item) => {
    // 각 li 요소를 비워진 ul 목록에 순서대로 다시 추가합니다.
    list.appendChild(item);
  });
});
