📌 Conexión a una API Pública usando Node.js

Ejercicio: JSONPlaceholder – placeholder.js

Este proyecto muestra cómo realizar una solicitud HTTP a una API pública utilizando Node.js y el método fetch(), para obtener datos y mostrarlos en consola.

---

🔗 API utilizada

Se usa la API gratuita JSONPlaceholder, ideal para practicar:

Endpoint:


https://jsonplaceholder.typicode.com/posts


Esta URL devuelve una lista de publicaciones (posts) en formato JSON.

---

🧠 ¿Qué hace el archivo placeholder.js?

El código realiza los siguientes pasos:

1️⃣ Importar la función `fetch`

Como Node.js no incluye `fetch` por defecto en algunas versiones, usamos:


const fetch = require("node-fetch");


Esto nos permite usar `fetch()` igual que en el navegador.

---

2️⃣ Definir una función que obtiene los posts


async function fetchPosts() {


La función es async para poder usar `await`.

---

3️⃣ Realizar la solicitud a la API

const response = await fetch("https://jsonplaceholder.typicode.com/posts");

Esto envía una petición GET y espera la respuesta del servidor.

---

4️⃣ Verificar si hubo error


if (!response.ok) {
  throw new Error(`Error HTTP: ${response.status}`);
}

Si la respuesta tiene un código distinto de 200, mostramos un error.

---

5️⃣ Convertir la respuesta a JSON

const data = await response.json();

Aquí transformamos el texto recibido en un arreglo de objetos JavaScript.

---

6️⃣ Mostrar los primeros 5 posts en consola

data.slice(0, 5).forEach(post => {
    console.log(`ID: ${post.id}`);
    console.log(`Título: ${post.title}`);
    console.log(`Contenido: ${post.body}`);
    console.log("---");
});

**slice(0,5)** evita mostrar los 100 posts.
Cada post se imprime con su ID, título y contenido.

---
7️⃣ Llamar a la función

fetchPosts();

Ejecuta todo el proceso.

---
▶️ ¿Cómo ejecutar este proyecto?

1. Tener **Node.js** instalado
2. Abrir una terminal en la carpeta del proyecto
3. Ejecutar:

node placeholder.js

---

📤 Resultado esperado

En la consola verás algo similar a:


ID: 1
Título: sunt aut facere repellat provident occaecati ...
Contenido: quia et suscipit ...
---
ID: 2
Título: qui est esse
Contenido: est rerum tempore vitae ...
---

