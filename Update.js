const editData = JSON.parse(localStorage.getItem("editData"));

if (editData) {
  document.getElementById("name").value = editData.name;
  document.getElementById("category").value = editData.category;
  document.getElementById("price").value = editData.price;
  document.getElementById("desc").value = editData.desc;

  localStorage.setItem("oldPhoto", editData.photo);
}

document.getElementById("update-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const category = document.getElementById("category").value;
  const price = document.getElementById("price").value;
  const desc = document.getElementById("desc").value;
  const photoFile = document.getElementById("photo").files[0];

  const oldPhoto = localStorage.getItem("oldPhoto");

  const index = editData.index;

  const updated = {
    index,
    name,
    category,
    price,
    desc,
    photo: null,
  };

  const reader = new FileReader();

  if (photoFile) {
    reader.onload = function () {
      updated.photo = reader.result;

      localStorage.setItem("tempUpdate", JSON.stringify(updated));
      window.location.href = "index.html";
    };
    reader.readAsDataURL(photoFile);
  } else {
    updated.photo = oldPhoto;

    localStorage.setItem("tempUpdate", JSON.stringify(updated));
    window.location.href = "index.html";
  }
});
