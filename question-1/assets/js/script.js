function findSeason() {
  let seasonNumber = Number(document.getElementById("seasonInput").value);
  let seasonName;

  switch (seasonNumber) {
    case 1: seasonName = "بهار"; break;
    case 2: seasonName = "تابستان"; break;
    case 3: seasonName = "پاییز"; break;
    case 4: seasonName = "زمستان"; break;
    default: seasonName = "نامعتبر";
  }
  console.log("سلام")
  console.log("شماره فصل وارد شده:", seasonNumber);
  console.log("نام فصل انتخابی:", seasonName);

  document.getElementById("result").innerText = "فصل انتخابی: " + seasonName;
}