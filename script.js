// JavaScript Todo Basics - Har buggar som du behöver fixa!

// STEG 1: Todo-array (fungerar bra)
let todoArray = [
  { uppgift: "Handla mat", completed: false },
  { uppgift: "Städa rummet", completed: false },
  { uppgift: "Göra läxor", completed: false },
];

function sparaTodos() {
  localStorage.setItem("todos", JSON.stringify(todoArray));
}

// STEG 2: Visa todos-funktion (har problem!)
function visaTodos() {
    const listaElement = document.getElementById('todo-lista');
    let htmlString = '<h3>Mina Todos:</h3>';

    for (let i = 0; i < todoArray.length; i++) {
        htmlString += '<div class="todo-item">';

        // Lägg till "checked" om completed är true
        const checkedAttribute = todoArray[i].completed ? 'checked' : '';

        htmlString += '<input type="checkbox" onchange="toggleTodo(' + i + ')" ' + checkedAttribute + '>';
        htmlString += '<span>' + todoArray[i].uppgift + '</span>';
        htmlString += '<button onclick="taBortTodo(' + i + ')">Ta bort</button>';
        htmlString += '</div>';
    }

    listaElement.innerHTML = htmlString;
}


// STEG 3: Lägg till todo (har flera problem!)

function laggTillTodo() {
  const inputElement = document.getElementById("todo-input");
  const nyTodo = inputElement.value.trim();

  if (nyTodo === "") {
    alert("Du måste skriva något!");
    return; // Avsluta funktionen tidigt
  }

  const Todo = {
    uppgift: nyTodo,
    completed: false,
  };

  // PROBLEM: Vad händer om input är tom?
  todoArray.push(Todo);

  // PROBLEM: Listan uppdateras inte!
  sparaTodos();
  visaTodos();

  // PROBLEM: Input rensas inte!
  inputElement.value = "";

  // PROBLEM: Statistik uppdateras inte!
  uppdateraStats();
  uppdateraDebug();
}

// STEG 4: Ta bort todo (saknas helt!)
// TODO: Skriv denna funktion
function taBortTodo(index) {
  todoArray.splice(index, 1);
  sparaTodos();
  visaTodos();
  uppdateraStats();
  uppdateraDebug();
}

// STEG 5: Statistik-funktion (saknas!)
// TODO: Skriv denna funktion
function uppdateraStats() {
  const totalElement = document.getElementById("total-count");
  totalElement.textContent = todoArray.length;
  //     // Uppdatera total-count
  //     // Kanske fler statistik senare?
}

function rensaAllaTodos() {
  todoArray = [];
  sparaTodos();
  visaTodos();
  uppdateraStats();
  uppdateraDebug();
}

function toggleTodo(index) {
  // Implementera "klar/inte klar" funktionalitet
  // Tips: Lägg till en "completed" property till varje todo
  todoArray[index].completed = !todoArray[index].completed;
  uppdateraDebug();
  sparaTodos();

}

document.getElementById("clear-btn").addEventListener("click", rensaAllaTodos);

// STEG 6: Debug-funktion (fungerar)
function uppdateraDebug() {
  document.getElementById("debug-length").textContent = todoArray.length;
  document.getElementById("debug-last").textContent =
    todoArray[todoArray.length - 1] || "Ingen";
  document.getElementById("debug-array").textContent =
    JSON.stringify(todoArray);
}

// STEG 7: Event listeners (bara en fungerar!)
document.getElementById("add-btn").addEventListener("click", laggTillTodo);

document
  .getElementById("todo-input")
  .addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
      laggTillTodo();
    }
  });
// TODO: Lägg till event listener för Enter-tangent
// TODO: Lägg till event listeners för andra knappar

let sparadeTodos = localStorage.getItem("todos");
if (sparadeTodos) {
  todoArray = JSON.parse(sparadeTodos);
}

// STEG 8: Initiera appen (stora problem!)
// PROBLEM: Inget händer när sidan laddas!
sparaTodos();
visaTodos();
uppdateraStats();
uppdateraDebug();

// TESTOMRÅDE
console.log("Todo app laddad!");
console.log("PROBLEM: Listan visas inte!");
console.log('PROBLEM: "Lägg till" fungerar inte ordentligt!');
console.log("PROBLEM: Inga delete-knappar fungerar!");
console.log("Öppna Console och testa: todoArray");


