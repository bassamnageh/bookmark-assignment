const siteNameInput = document.getElementById("siteName");
const siteUrlInput = document.getElementById("siteUrl");
const form = document.getElementById("bookmark-form");
const tableBody = document.querySelector("#bookmarksTable tbody");

let bookmarks = [];

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = siteNameInput.value.trim();
  const url = siteUrlInput.value.trim();

  const urlPattern = /^(https?:\/\/)?([\w\d-]+\.)+[\w-]{2,}(\/.*)?$/;

  if (name === "" || !urlPattern.test(url)) {
    alert("Please enter a valid Site Name and URL.");
    return;
  }

  bookmarks.push({ name, url });
  renderBookmarks();
  form.reset();
});

function renderBookmarks() {
  tableBody.innerHTML = "";

  bookmarks.forEach((bookmark, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${bookmark.name}</td>
      <td><a href="${bookmark.url}" target="_blank">Visit</a></td>
      <td><button onclick="deleteBookmark(${index})">Delete</button></td>
    `;

    tableBody.appendChild(tr);
  });
}

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  renderBookmarks();
}






 