let editIndex = null;

document.addEventListener("DOMContentLoaded", loadData);

document.getElementById("hotelForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const address = document.getElementById("adrs").value;
  const star = document.querySelector('input[name="star"]:checked').value;
  const country = document.getElementById("country").value;

  let accommodation = [];
  document
    .querySelectorAll('input[name="accommodation[]"]:checked')
    .forEach((cb) => {
      accommodation.push(cb.value);
    });

  let hotel = { name, address, star, country, accommodation };

  let num = parseInt(localStorage.getItem("num_of_data")) || 0;

  if (editIndex != null) {
    localStorage.setItem("hotel_" + editIndex, JSON.stringify(hotel));
    editIndex = null;
  } else {
    num++;

    let hotelKey = "hotel_" + num;

    localStorage.setItem(hotelKey, JSON.stringify(hotel));
    localStorage.setItem("num_of_data", num);
  }

  loadData();
  document.getElementById("hotelForm").reset();
});

function addRow(hotel, index) {
  let table = document.querySelector("#dataTable tbody");
  let newRow = table.insertRow();

  newRow.setAttribute("draggable", "true");

  newRow.insertCell(0).innerHTML = index;
  newRow.insertCell(1).innerHTML = hotel.name;
  newRow.insertCell(2).innerHTML = hotel.address;
  newRow.insertCell(3).innerHTML = hotel.star;
  newRow.insertCell(4).innerHTML = hotel.country;
  newRow.insertCell(5).innerHTML = hotel.accommodation.join(", ");

  let actionCell = newRow.insertCell(6);

  let deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  deleteBtn.addEventListener("click", () => {
    deleteData(index);
  });
  actionCell.appendChild(deleteBtn);

  let editBtn = document.createElement("button");
  editBtn.innerText = "Edit";
  editBtn.addEventListener("click", () => {
    editData(index);
  });
  actionCell.appendChild(editBtn);

  DragDrop(newRow);
}

let dragStart = null;

function DragDrop(row) {
  
  row.addEventListener("dragstart", function () {
    dragStart = row;
    row.classList.add("dragging");
  });

  row.addEventListener("dragover", function (e) {
    e.preventDefault();
  });

  row.addEventListener("drop", function () {
    if (dragStart === this) return;

    let tbody = this.parentNode;
    let rows = Array.from(tbody.children);

    let fromIndex = rows.indexOf(dragStart);
    let toIndex = rows.indexOf(this);

    swapData(fromIndex, toIndex);
    loadData();
  });

  row.addEventListener("dragend", function () {
    this.classList.remove("dragging");
  });
}

function swapData(from, to) {
  let temp = localStorage.getItem("hotel_" + (from + 1));
  localStorage.setItem("hotel_" + (from + 1),localStorage.getItem("hotel_" + (to + 1)));
  localStorage.setItem("hotel_" + (to + 1), temp);
}

function loadData() {
  let tbody = document.querySelector("#dataTable tbody");
  tbody.innerHTML = "";
  let n = parseInt(localStorage.getItem("num_of_data")) || 0;
  for (let i = 1; i <= n; i++) {
    let hotel = JSON.parse(localStorage.getItem("hotel_" + i));
    if (hotel) {
      addRow(hotel, i);
    }
  }
}

function deleteData(index) {
  let n = parseInt(localStorage.getItem("num_of_data"));

  for (let i = index; i < n; i++) {
    let nextData = localStorage.getItem("hotel_" + (i + 1));
    localStorage.setItem("hotel_" + i, nextData);
  }

  localStorage.removeItem("hotel_" + n);
  n--;
  localStorage.setItem("num_of_data", n);
  document.querySelector("#dataTable tbody").innerHTML = "";
  loadData();
}

function editData(index) {
  let hotel = JSON.parse(localStorage.getItem("hotel_" + index));

  document.getElementById("name").value = hotel.name;
  document.getElementById("adrs").value = hotel.address;

  document.querySelector(
    `input[name="star"][value="${hotel.star}"]`
  ).checked = true;

  document.getElementById("country").value = hotel.country;

  document.querySelectorAll('input[name="accommodation[]"]').forEach((cb) => {
    cb.checked = hotel.accommodation.includes(cb.value);
  });
  editIndex = index;
}
