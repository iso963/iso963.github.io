const nameInput = document.getElementById("nameInput");
const addBtn = document.getElementById("addBtn");
const drawBtn = document.getElementById("drawBtn");
const clearBtn = document.getElementById("clearBtn");
const nameList = document.getElementById("nameList");
const statusText = document.getElementById("status");
const winnerCard = document.getElementById("winnerCard");
const winnerName = document.getElementById("winnerName");
const confetti = document.getElementById("confetti");

let names = [];

function renderNames() {
  nameList.innerHTML = "";

  names.forEach((name, index) => {
    const item = document.createElement("li");
    item.className = "name-item";

    const text = document.createElement("span");
    text.textContent = name;

    const remove = document.createElement("button");
    remove.className = "remove-btn";
    remove.textContent = "حذف";
    remove.addEventListener("click", () => {
      names.splice(index, 1);
      renderNames();
    });

    item.append(text, remove);
    nameList.appendChild(item);
  });
}

function addName() {
  const value = nameInput.value.trim();
  if (!value) return;

  names.push(value);
  nameInput.value = "";
  renderNames();
  statusText.textContent = `عدد المشاركين: ${names.length}`;
}

function popConfetti() {
  confetti.innerHTML = "";
  const colors = ["#f87171", "#60a5fa", "#34d399", "#fbbf24", "#c084fc"];

  for (let i = 0; i < 36; i++) {
    const piece = document.createElement("span");
    piece.style.right = `${Math.random() * 100}%`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = `${Math.random() * 400}ms`;
    confetti.appendChild(piece);
  }
}

function runDraw() {
  if (names.length < 2) {
    statusText.textContent = "أضف اسمين على الأقل لإجراء القرعة.";
    return;
  }

  winnerCard.classList.add("hidden");
  statusText.textContent = "جاري السحب...";

  setTimeout(() => {
    const winner = names[Math.floor(Math.random() * names.length)];
    winnerName.textContent = winner;
    winnerCard.classList.remove("hidden");
    statusText.textContent = "مبروك للفائز! 🎊";
    popConfetti();
  }, 900);
}

addBtn.addEventListener("click", addName);
drawBtn.addEventListener("click", runDraw);
clearBtn.addEventListener("click", () => {
  names = [];
  nameList.innerHTML = "";
  winnerCard.classList.add("hidden");
  confetti.innerHTML = "";
  statusText.textContent = "تم مسح القائمة. أضف أسماء جديدة.";
});

nameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addName();
});
