let data = JSON.parse(localStorage.getItem("tracker")) || {
  work: [],
  life: [],
  money: []
};

function save() {
  localStorage.setItem("tracker", JSON.stringify(data));
}

function addTask() {
  const input = document.getElementById("taskInput");
  const section = document.getElementById("section").value;

  if (!input.value) return;

  data[section].push({
    text: input.value,
    done: false
  });

  input.value = "";
  save();
  render();
}

function toggle(section, index) {
  data[section][index].done = !data[section][index].done;
  save();
  render();
}

function render() {
  ["work", "life", "money"].forEach(section => {
    const container = document.getElementById(section);
    container.innerHTML = "";

    data[section].forEach((task, i) => {
      const div = document.createElement("div");
      div.className = "task";

      div.innerHTML = `
        <input type="checkbox" ${task.done ? "checked" : ""} onclick="toggle('${section}', ${i})">
        <span style="text-decoration:${task.done ? "line-through" : "none"}">${task.text}</span>
      `;

      container.appendChild(div);
    });
  });
}

render();