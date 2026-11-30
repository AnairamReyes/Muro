const lista = document.getElementById("lista");

function colorear(li) {
  li.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 80%)`;
}

lista.querySelectorAll("li").forEach(colorear);

document.getElementById("publicar").onclick = function () {
  const nombre = document.getElementById("nombre");
  const mensaje = document.getElementById("mensaje");
  if (!nombre.value.trim() || !mensaje.value.trim()) return alert("Escribe tu nombre y tu recado");

  const li = document.createElement("li");
  const b = document.createElement("b");
  b.textContent = nombre.value.trim() + ":";
  li.append(b, " " + mensaje.value.trim());
  colorear(li);
  lista.append(li);

  nombre.value = "";
  mensaje.value = "";
};