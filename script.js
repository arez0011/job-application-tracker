let applications = JSON.parse(localStorage.getItem("applications")) || [];

const form = document.getElementById("app-form");
const list = document.getElementById("app-list");
const filterSelect = document.getElementById("filter");
const emptyMessage = document.getElementById("empty-message");
const statuses = ["Applied", "Interview", "Rejected", "Offer"];

function save() {
  localStorage.setItem("applications", JSON.stringify(applications));
}

function render() {
  list.innerHTML = "";
  let shown = 0;

  applications.forEach((app, index) => {
    // Skip applications that don't match the chosen filter
    if (filterSelect.value !== "All" && app.status !== filterSelect.value) {
      return;
    }
    shown++;

    const li = document.createElement("li");
    li.className = "status-" + app.status.toLowerCase();

    const text = document.createElement("span");
    text.textContent = app.company + " - " + app.role + " (" + app.date + ")";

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
      render();
    });

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.className = "delete";
    del.addEventListener("click", () => {
      applications.splice(index, 1);
      save();
      render();
    });

    li.append(text, select, del);
    list.appendChild(li);
  });

  emptyMessage.hidden = shown > 0;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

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

filterSelect.addEventListener("change", render);

render();
