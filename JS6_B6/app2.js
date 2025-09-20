// 검색 대상이 될 학교 및 관련 키워드 목록을 배열로 미리 정의합니다.
const schools = [
  "코딩밸리대학교",
  "코밸대 근처 핫플",
  "코밸대",
  "코밸대 도서관 데이트",
  "코밸대 먹거리",
  "코밸대 학식",
  "코딩밸리 대학교 입학식",
  "코딩밸리",
  "코밸대 근처 자취",
  "코밸대 기숙사",
  "코밸대 컴공과",
  "코밸대 컴공과 등급컷",
  "코밸대 호수",
  "코밸대 마스코트",
  "코딩밸리 대학교 졸업",
];

// 사용자가 입력할 때마다 목록을 필터링하는 함수입니다. HTML의 oninput 속성에 의해 호출됩니다.
const filterList = () => {
  // id가 "filterInput"인 입력창 요소를 찾아 그 값을 가져옵니다.
  // .trim()으로 양쪽 끝의 불필요한 공백을 제거하고,
  // .toLowerCase()로 모두 소문자로 변환하여 대소문자 구분 없이 검색할 수 있도록 합니다.
  const filterValue = document
    .getElementById("filterInput")
    .value.trim()
    .toLowerCase();

  // 검색 결과를 표시할 id가 "list"인 ul 요소를 찾아 'list' 상수에 저장합니다.
  const list = document.getElementById("list");
  // 새로운 검색을 시작하기 전에 이전 검색 결과를 모두 지웁니다.
  list.innerHTML = "";

  // 만약 사용자가 무언가를 입력했다면 (filterValue가 빈 문자열이 아니라면) 아래 코드를 실행합니다.
  if (filterValue) {
    // 'schools' 배열의 각 항목('school')에 대해 필터링을 수행합니다.
    // 각 'school' 이름을 소문자로 바꾸고, 사용자가 입력한 'filterValue'를 포함하는지(.includes()) 확인합니다.
    // 조건을 만족하는 항목들만 모아 'filteredSchools'라는 새로운 배열을 만듭니다.
    const filteredSchools = schools.filter((school) =>
      school.toLowerCase().includes(filterValue)
    );
    // 필터링된 결과 배열('filteredSchools')의 각 항목에 대해 반복 작업을 수행합니다.
    filteredSchools.forEach((school) => {
      // 새로운 'li' (리스트 아이템) 요소를 생성합니다.
      const listItem = document.createElement("li");
      // 생성된 'li' 요소의 텍스트 내용을 현재 항목('school')의 이름으로 설정합니다.
      listItem.textContent = school;
      // 완성된 'li' 요소를 화면의 'ul' 목록에 자식으로 추가합니다.
      list.appendChild(listItem);
    });
  }
};
