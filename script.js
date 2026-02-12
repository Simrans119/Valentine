const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

noBtn.addEventListener("mouseover", () => {
  // Move "No" around randomly
  noBtn.style.position = "absolute";
  noBtn.style.top = Math.random() * 80 + "%";
  noBtn.style.left = Math.random() * 80 + "%";
});

yesBtn.addEventListener("click", () => {
  alert("Yooo!💖 Mka mahit hot, 'No' chya mage mage jaun aalas na?? but end la 'Yes' ch mhnayla lagnareee itemm!");
});
