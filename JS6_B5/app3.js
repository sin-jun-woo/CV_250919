// 'items'라는 객체를 선언하여 장보기 항목 관련 요소들을 관리합니다.
let items = {
  // HTML 문서에서 'item' 클래스를 가진 모든 요소(체크박스들)를 찾아 NodeList 형태로 저장합니다.
  all: document.querySelectorAll(".item"),
  // 완료된 항목들을 저장하기 위해 빈 배열로 초기화합니다.
  done: [],
};

// 'progress'라는 객체를 선언하여 진행률 표시 관련 요소들을 관리합니다.
let progress = {
  // HTML 문서에서 id가 'all'인 요소(전체 항목 수를 표시할 span)를 찾아 저장합니다.
  all: document.getElementById("all"),
  // HTML 문서에서 id가 'done'인 요소(완료된 항목 수를 표시할 span)를 찾아 저장합니다.
  done: document.getElementById("done"),
};

// HTML 문서에서 id가 'home'인 요소(완료 메시지를 표시할 p 태그)를 찾아 상수에 저장합니다.
const home = document.getElementById("home");

// 스크립트가 처음 실행될 때, 전체 항목 수를 화면에 표시합니다.
// 'items.all.length'는 전체 체크박스의 개수입니다.
progress.all.innerText = items.all.length;

// 'items.all'에 저장된 모든 체크박스 각각에 대해 반복 작업을 수행합니다.
items.all.forEach((item) => {
  // 각 체크박스('item')에 'change' 이벤트 리스너를 추가합니다.
  // 'change' 이벤트는 체크박스의 상태가 변경될 때 발생합니다.
  item.addEventListener("change", (event) => {
    // 'items.done'이 truthy한 값(현재는 빈 배열 `[]`이므로 항상 참)인지 확인합니다.
    if (items.done) {
      // 'item' 클래스를 가지면서 현재 체크된(:checked) 모든 요소를 다시 찾아 'items.done'에 덮어씁니다.
      items.done = document.querySelectorAll(".item:checked");
      // 완료된 항목의 개수('items.done.length')를 화면의 완료 수 부분에 업데이트합니다.
      progress.done.innerText = items.done.length;

      // 만약 완료된 항목의 수와 전체 항목의 수가 같다면,
      if (items.done.length == items.all.length) {
        // 'home' 요소의 텍스트를 "집에 가자!"로 변경합니다.
        home.innerText = "집에 가자!";
      } else {
        // 그렇지 않다면 (아직 모든 항목이 완료되지 않았다면), 'home' 요소의 텍스트를 비웁니다.
        home.innerText = "";
      }
    }
  });
});
