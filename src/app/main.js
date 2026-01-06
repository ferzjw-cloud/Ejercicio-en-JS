//Detectar que voy a necesitar y giardarlo en variables

const $nameInput = document.getElementById("name")
const $emailInput = document.getElementById("email")
const $form = document.querySelector("form")
const $contactList = document.querySelector("tbody")

let contacts = []
let contactToLocalStorage = localStorage.getItem("contacts")
console.log(contacts, "lista de contactos")


//parsear -> comnvertor un string (json) a un array de js
contacts=contactToLocalStorage =JSON.parse(localStorage.getItem("contacts"))

if (contactToLocalStorage !== null) {
    contacts = contactToLocalStorage
    } else {
        contacts = []
    }


const renderContacts = () => {
    $contactList = ""
    for (let i = 0; i < contacts.length; i++) {
// 1. crear en js fila de tabla
const row = document.createElement("tr")
// 2. Añadirle contenido a html
row.innerHTML = `
<td>${contacts[i].name}</td>
<td>${contacts[i].email}</td>
<td>
    <button>Actualizar</button>
    <button>Borrar</button>
</td>`
// 3. Agregar la fila a la tabla
$contactList.appendChild(row)
    }
}

//Evento = todo lo que hace el usuario en el navegador
// decidir que es lo que sucede ante un evento

// Evento submit
// Escuchar el evento significa: "cuando esto suceda, haré tal accion"
// CALLBACK es una funcion que se ejecuta despues de q pasa algo
//pc aprende a usar un formulario

const sendForm = (event) => {
    event.preventDefault()
    console.log ("el valor de de nombre es", $nameInput.value)
    console.log ("el valor de de email es", $emailInput.value)

    const newContact = {
        name: $nameInput.value,
        email: $emailInput.value
    }

    contacts.push(newContact)
    // pc guardá en tu memoria mi lista de contactos actualizada

    //setter -> funcion que actualiza
    const contactToJson = JSON.stringify(contacts)
    localStorage.setItem("contact", contacts)

    console.log (contacts)
    $form.reset()
    renderContacts()
}

$form.addEventListener("submit",sendForm)

