import { catalog } from "../data/catalog.js";

// Referencias al DOM
const cardsGrid = document.getElementById("cardsGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const chipContainer = document.getElementById("chipContainer");
const emptyState = document.getElementById("emptyState");
const detailModal = document.getElementById("detailModal");
const modalContent = document.getElementById("modalContent");
const closeModal = document.getElementById("closeModal");
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");
const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");

// Referencias para estadísticas (asegúrate que existan en el HTML)
const statProducts = document.getElementById("statProducts");
const statCategories = document.getElementById("statCategories");

// Estado de la aplicación
let activeCategory = "all";
let searchTerm = "";

function init() {
  if (statProducts && statCategories) {
    populateStats();
  }
  renderFilters();
  renderCards(catalog);
  setupEvents();
  
  // Ejecutar animación de contadores si existen elementos
  if (document.querySelector("[data-counter]")) {
    animateCounters();
  }
}

function populateStats() {
  const categories = new Set(catalog.map((item) => item.category));
  statProducts.textContent = catalog.length;
  statCategories.textContent = categories.size;
}

function renderFilters() {
  // Obtenemos todas las categorías únicas del catálogo (automáticamente incluye 'bocaditos')
  const categories = ["all", ...new Set(catalog.map((item) => item.category))];

  // Llenar el <select>
  if (categoryFilter) {
    categoryFilter.innerHTML = categories
      .map((category) => {
        const label = category === "all" ? "Todas las categorías" : capitalize(category);
        return `<option value="${category}">${label}</option>`;
      })
      .join("");
  }

  // Llenar los chips
  if (chipContainer) {
    chipContainer.innerHTML = categories
      .map((category) => {
        const label = category === "all" ? "Todo" : capitalize(category);
        const activeClass = category === "all" ? "active" : "";
        return `<button class="chip ${activeClass}" data-category="${category}">${label}</button>`;
      })
      .join("");
  }
}

function renderCards(items) {
  if (!items.length) {
    cardsGrid.innerHTML = "";
    if (emptyState) {
      emptyState.classList.remove("hidden");
      emptyState.classList.add("visible");
    }
    return;
  }

  if (emptyState) {
    emptyState.classList.add("hidden");
    emptyState.classList.remove("visible");
  }

  cardsGrid.innerHTML = items
    .map(
      (item) => `
        <article class="card" data-id="${item.id}">
          <img class="card__image" src="${item.image}" alt="Imagen de ${item.title}" loading="lazy">
          <div class="card__body">
            <div class="card__meta">
              <span>${capitalize(item.category)}</span>
              <span>${item.location}</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            ${item.price ? `<p style="font-weight:bold; color: var(--primary); margin: 8px 0;">${item.price}</p>` : ''}
            <div class="card__actions">
              <button class="card__button card__button--primary" data-action="details" data-id="${item.id}">Ver detalle</button>
              <button class="card__button card__button--ghost" data-action="highlight" data-id="${item.id}">Destacar</button>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function applyFilters() {
  const filtered = catalog.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch = `${item.title} ${item.category} ${item.location} ${item.description}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  renderCards(filtered);
}

function setupEvents() {
  // Busqueda
  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      searchTerm = event.target.value.trim();
      applyFilters();
    });
  }

  // Filtro por Select
  if (categoryFilter) {
    categoryFilter.addEventListener("change", (event) => {
      activeCategory = event.target.value;
      syncChips();
      applyFilters();
    });
  }

  // Filtro por Chips
  if (chipContainer) {
    chipContainer.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-category]");
      if (!chip) return;

      activeCategory = chip.dataset.category;
      if (categoryFilter) categoryFilter.value = activeCategory;
      syncChips();
      applyFilters();
    });
  }

  // Acciones en las tarjetas (Detalles y Destacar)
  if (cardsGrid) {
    cardsGrid.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-action]");
      if (!button) return;

      const id = Number(button.dataset.id);
      const action = button.dataset.action;
      const selectedItem = catalog.find((item) => item.id === id);

      if (!selectedItem) return;

      if (action === "details") {
        openDetails(selectedItem);
      }

      if (action === "highlight") {
        button.textContent = "Destacado";
        button.disabled = true;
        button.style.opacity = "0.7";
        button.style.cursor = "default";
      }
    });
  }

  // Modal y Navegación
  if (closeModal) {
    closeModal.addEventListener("click", () => detailModal.close());
  }

  // Cerrar modal al hacer click fuera
  if (detailModal) {
    detailModal.addEventListener("click", (event) => {
      if (event.target === detailModal) {
        detailModal.close();
      }
    });
  }

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      mainNav.classList.toggle("open");
    });
  }

  // Formulario
  if (contactForm) {
    contactForm.addEventListener("submit", handleSubmit);
  }
}

function syncChips() {
  if (!chipContainer) return;
  document.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.category === activeCategory);
  });
}

function openDetails(item) {
  // Validar que existan los tags antes de mapear
  const tagsHtml = (item.tags && Array.isArray(item.tags)) 
    ? item.tags.map((tag) => `<span class="chip">#${tag}</span>`).join("") 
    : "";

  modalContent.innerHTML = `
    <img src="${item.image}" alt="Imagen de ${item.title}">
    <span class="eyebrow">${capitalize(item.category)} · ${item.location}</span>
    <h2>${item.title}</h2>
    <p>${item.description}</p>
    ${item.price ? `<p style="font-size: 1.5rem; color: var(--primary); font-weight: bold; margin: 10px 0;">${item.price}</p>` : ''}
    <div class="modal__tags">
      ${tagsHtml}
    </div>
    <p>
      Esta ventana modal muestra los detalles completos del producto, incluyendo ingredientes, 
      origen de los insumos y sugerencias de maridaje.
    </p>
    <button class="btn btn--primary" style="width:100%; margin-top:15px;" onclick="document.getElementById('detailModal').close()">Entendido</button>
  `;

  detailModal.showModal();
}

function handleSubmit(event) {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const payload = Object.fromEntries(formData.entries());
  const errors = validateForm(payload);

  clearErrors();

  if (Object.keys(errors).length > 0) {
    renderErrors(errors);
    if (formSuccess) formSuccess.classList.add("hidden");
    return;
  }

  if (formSuccess) {
    formSuccess.classList.remove("hidden");
    formSuccess.textContent = "¡Gracias! Tu mensaje ha sido enviado correctamente.";
  }
  
  console.log("Datos del formulario enviados:", payload);
  contactForm.reset();

  // Ocultar mensaje de éxito después de 5 segundos
  setTimeout(() => {
    if (formSuccess) formSuccess.classList.add("hidden");
  }, 5000);
}

function validateForm(data) {
  const errors = {};

  if (!data.name || data.name.trim().length < 3) {
    errors.name = "Escribe un nombre válido (mínimo 3 caracteres).";
  }

  if (!data.email || !/^\S+@\S+\.\S+$/.test(data.email)) {
    errors.email = "Ingresa un correo electrónico válido.";
  }

  // Permitir teléfonos de 10 o 11 dígitos
  if (!data.phone || !/^[\d\s\-\+]{10,15}$/.test(data.phone.trim())) {
    errors.phone = "Ingresa un número de teléfono válido (mínimo 10 dígitos).";
  }

  if (!data.interest) {
    errors.interest = "Selecciona una categoría de interés.";
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.message = "El mensaje debe tener al menos 10 caracteres.";
  }

  return errors;
}

function clearErrors() {
  // Busca elementos por ID: errorName, errorEmail, errorPhone, etc.
  const fields = ["Name", "Email", "Phone", "Interest", "Message"];
  fields.forEach((field) => {
    const targetId = `error${field}`; // Ej: errorName
    const target = document.getElementById(targetId);
    if (target) target.textContent = "";
  });
}

function renderErrors(errors) {
  Object.entries(errors).forEach(([field, message]) => {
    const targetId = `error${capitalize(field)}`;
    const target = document.getElementById(targetId);
    if (target) target.textContent = message;
  });
}

function animateCounters() {
  const counters = document.querySelectorAll("[data-counter]");

  counters.forEach((counter) => {
    const target = Number(counter.dataset.counter);
    let current = 0;
    const increment = Math.max(1, Math.ceil(target / 50));

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.textContent = target;
        clearInterval(timer);
        return;
      }
      counter.textContent = current;
    }, 20);
  });
}

function capitalize(value) {
  if (!value) return "";
  return value.charAt(0).toUpperCase() + value.slice(1);
}

// Iniciar la aplicación
document.addEventListener("DOMContentLoaded", init);