


function onLoad() {
    getProduct();

    var map = L.map('map').setView([-10.996931, -37.083857], 13);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

L.control.locate().addTo(map);

L.marker([-10.961329, -37.143555]).addTo(map);
L.marker([-10.996931, -37.083857]).addTo(map)
  .bindPopup("<b>Hello world!</b><br>Sou um popup aberto.").openPopup();
L.marker([-10.990739, -37.074995]).addTo(map);

L.circle([-10.996931, -37.083857], {
  color: 'red',
  fillColor: '#f03',
  fillOpacity: 0.5,
  radius: 500
}).addTo(map);


}
L.control.locate().addTo(map);
L.marker([-10.961329, -37.143555]).addTo(map)
.bindPopup("<b>Hello world!</b><br>Sou um popup aberto.").openPopup();
L.marker([-10.990739, -37.074995]).addTo(map);
var popup = L.popup();

function loja(info) {
    const body = document.querySelector(".loja");
    const div_prod = document.createElement("div")
    const id = document.createElement("h2");
    const nome = document.createElement("h2");
    const price = document.createElement("h2");
    const description = document.createElement("h2");
    const category = document.createElement("h2");
    const image = document.createElement("img");
    const button = document.createElement("button")
    

    div_prod.className = "prod";

    id.innerHTML = info.id;
    nome.innerHTML = info.title;
    price.innerHTML = info.price;
    description.innerHTML = info.description;
    category.innerHTML = info.category;
    image.src = info.image;
    button.innerHTML = "Adicionar para o carrinho";

    div_prod.appendChild(image);
    div_prod.appendChild(id);
    div_prod.appendChild(nome);
    div_prod.appendChild(description);
    div_prod.appendChild(category);
    div_prod.appendChild(price);
    div_prod.appendChild(button)
    body.appendChild(div_prod);

}

 async function getProduct() {
    const informacao = await fetch("https://fakestoreapi.com/products").then(
    (Response) => Response.json());

    for (let index = 0; index < 20; index++) {
        loja(informacao[index])
    }
 }