// ===============================
// MODE DEMO — CARD DEFAULT + CARD TAMBAHAN
// ===============================

// ----------- TAMPILKAN CARD TAMBAHAN (tempList) --------------
let tempList = JSON.parse(localStorage.getItem("tempList")) || [];

function addTempCards() {
  const container = document.querySelector(".products");

  tempList.forEach((p) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
            <div class="card-header">
                <img src="${
                  p.photo || "Aset/Wireless Earbuds.png"
                }" class="product-img">
                <h3>${p.name}</h3>
            </div>

            <div class="card-body">
                <p><strong>Category:</strong> <span>${p.category}</span></p>
                <p><strong>Price:</strong> <span>$${p.price}</span></p>
                <p><strong>Description:</strong> <span>${p.desc}</span></p>
            </div>

            <div class="card-footer">
                <button class="btn-edit"><img src="Aset/Text.png"></button>
                <button class="btn-delete"><img src="Aset/Link_margin.png"></button>
            </div>
        `;
    container.appendChild(card);
  });
}

addTempCards();

// ===============================
// DELETE CARD (UI ONLY)
// ===============================
document.addEventListener("click", function (e) {
  const del = e.target.closest(".btn-delete");
  if (!del) return;

  const card = del.closest(".card");

  // card default index: 0–2
  // card tambahan index: mulai dari 3
  const allCards = [...document.querySelectorAll(".card")];
  const index = allCards.indexOf(card);

  if (index >= 3) {
    tempList.splice(index - 3, 1);
    localStorage.setItem("tempList", JSON.stringify(tempList));
  }

  card.remove();
});

// ===============================
// EDIT CARD => SIMPAN DATA KE localStorage
// ===============================
document.addEventListener("click", function (e) {
  const edit = e.target.closest(".btn-edit");
  if (!edit) return;

  const card = edit.closest(".card");
  const index = [...document.querySelectorAll(".card")].indexOf(card);

  const editData = {
    index,
    name: card.querySelector("h3").textContent,
    category: card.querySelectorAll(".card-body p span")[0].textContent,
    price: card
      .querySelectorAll(".card-body p span")[1]
      .textContent.replace("$", ""),
    desc: card.querySelectorAll(".card-body p span")[2].textContent,
    photo: card.querySelector(".product-img").src,
  };

  localStorage.setItem("editData", JSON.stringify(editData));
  window.location.href = "Update.html";
});

// ===============================
// TERIMA DATA UPDATE DARI Update.js
// ===============================
const updated = JSON.parse(localStorage.getItem("tempUpdate"));

if (updated) {
  const cards = document.querySelectorAll(".card");
  const card = cards[updated.index]; // ⭐ INI YANG PENTING

  if (card) {
    card.querySelector("h3").textContent = updated.name;
    card.querySelectorAll(".card-body p span")[0].textContent =
      updated.category;
    card.querySelectorAll(
      ".card-body p span"
    )[1].textContent = `$${updated.price}`;
    card.querySelectorAll(".card-body p span")[2].textContent = updated.desc;
    card.querySelector(".product-img").src = updated.photo;
  }

  // bersihkan setelah update selesai
  localStorage.removeItem("tempUpdate");
  localStorage.removeItem("editData");
  localStorage.removeItem("oldPhoto");
}
