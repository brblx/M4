const initialData = [
    { title: "Unity", desc: "El motor estándar para desarrollo de juegos indie y 3D.", img: "https://picsum.photos/seed/unity/400/300" },
    { title: "Visual Studio Code", desc: "El editor de código más ligero y potente.", img: "https://picsum.photos/seed/vscode/400/300" },
    { title: "JavaScript", desc: "El lenguaje que mueve toda la web moderna.", img: "https://picsum.photos/seed/js/400/300" },
    { title: "C#", desc: "Potente, tipado y esencial para trabajar en Unity.", img: "https://picsum.photos/seed/csharp/400/300" },
    { title: "Hollow Knight", desc: "Un metroidvania con un arte y diseño de niveles increíble.", img: "https://picsum.photos/seed/hollow/400/300" },
    { title: "Flexbox Froggy", desc: "Genial para practicar layouts de CSS jugando.", img: "https://picsum.photos/seed/frog/400/300" },
    { title: "Elden Ring", desc: "Una obra maestra de diseño de mundo abierto.", img: "https://picsum.photos/seed/elden/400/300" },
    { title: "HTML5", desc: "La base de cualquier sitio web profesional.", img: "https://picsum.photos/seed/html/400/300" },
    { title: "CSS Grid", desc: "La mejor forma de crear estructuras bidimensionales.", img: "https://picsum.photos/seed/grid/400/300" },
    { title: "GitHub", desc: "Indispensable para guardar tus proyectos y colaborar.", img: "https://picsum.photos/seed/github/400/300" }
];

const grid = document.getElementById('recommendationsGrid');
const modal = document.getElementById('modal');
const form = document.getElementById('recommendationForm');

// Función para crear una tarjeta
function createCard(item) {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
        <img src="${item.img}" alt="${item.title}">
        <div class="card-body">
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
        </div>
    `;
    grid.appendChild(card);
}

// Cargar datos iniciales
initialData.forEach(createCard);

// Lógica del Modal
document.getElementById('openModalBtn').onclick = () => modal.style.display = 'flex';
document.getElementById('closeModalBtn').onclick = () => modal.style.display = 'none';

// Manejar el formulario
form.onsubmit = (e) => {
    e.preventDefault();
    const newRec = {
        title: document.getElementById('title').value,
        desc: document.getElementById('description').value,
        img: document.getElementById('imageUrl').value
    };
    
    createCard(newRec);
    form.reset();
    modal.style.display = 'none';
};