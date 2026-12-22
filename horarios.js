(function () {
  var assignments = {
    "Ale / Juli": { people: ["Ale", "Juli"], separators: [" / "] },
    "Juli": { people: ["Juli"], separators: [] },
    "Ale / Fran + Lauti": { people: ["Ale", "Fran", "Lauti"], separators: [" / ", " + "] },
    "Fran + Lauti": { people: ["Fran", "Lauti"], separators: [" + "] },
    "Lauti": { people: ["Lauti"], separators: [] }
  };
  var classes = {
    Ale: "person-ale",
    Juli: "person-juli",
    Fran: "person-fran",
    Lauti: "person-lauti"
  };
  var cells = document.querySelectorAll(".schedule-table tbody td");

  Array.prototype.forEach.call(cells, function (cell) {
    var assignment = assignments[cell.textContent.trim()];
    if (!assignment) {
      return;
    }

    while (cell.firstChild) {
      cell.removeChild(cell.firstChild);
    }

    assignment.people.forEach(function (name, index) {
      if (index > 0) {
        cell.appendChild(document.createTextNode(assignment.separators[index - 1]));
      }

      var label = document.createElement("span");
      label.className = "person-tag " + classes[name];
      label.textContent = name;
      cell.appendChild(label);
    });
  });
}());
