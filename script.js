// Load saved applications from the browser (or start with an empty list)
let applications = JSON.parse(localStorage.getItem("applications")) || [];

const form = document.getElementById("app-form");
const list = document.getElementById("app-list");
const statuses = ["Applied", "Interview", "Rejected", "Offer"];

function save() {
  localStorage.setItem("applications", JSON.stringify(applications));
}

function render() {
  list.innerHTML = "";

  applications.forEach((app, index) => {
    const li = document.createElement("li");
    li.textContent = app.company + " - " + app.role + " (" + app.date + ") ";

    // Dropdown to change the status
    const select = document.createElement("select");
    statuses.forEach((s) => {
      const option = document.createElement("option");
      option.textContent = s;
      option.selected = s === app.status;
      select.appendChild(option);
    });
    select.addEventListener("change", () => {
      applications[index].status = select.value;
      save();
    });

    // Button to delete the application
    const del = document.createElement("button");
    del.textContent = "Delete";
    del.addEventListener("click", () => {
      applications.splice(index, 1);
      save();
      render();
    });

    li.append(select, del);
    list.appendChild(li);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading

  applications.push({
    company: document.getElementById("company").value,
    role: document.getElementById("role").value,
    date: document.getElementById("date").value,
    status: document.getElementById("status").value,
  });

  save();
  render();
  form.reset();
});

render(); // show saved applications when the page opens
