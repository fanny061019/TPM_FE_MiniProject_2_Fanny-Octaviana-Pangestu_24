// ==========================
// MODE DEMO — ADD PRODUCT
// ==========================

document.getElementById("add-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const inputs = document.querySelectorAll(".form-row input");

  const name = inputs[0].value;
  const category = inputs[1].value;
  const price = inputs[2].value;
  const desc = inputs[3].value;
  const photoFile = inputs[4].files[0];

  let tempList = JSON.parse(localStorage.getItem("tempList")) || [];

  const reader = new FileReader();

  reader.onload = function () {
    tempList.push({
      name,
      category,
      price,
      desc,
      photo: reader.result,
    });

    localStorage.setItem("tempList", JSON.stringify(tempList));
    window.location.href = "index.html";
  };

  if (photoFile) {
    reader.readAsDataURL(photoFile);
  } else {
    tempList.push({
      name,
      category,
      price,
      desc,
      photo: null,
    });

    localStorage.setItem("tempList", JSON.stringify(tempList));
    window.location.href = "index.html";
  }
});
