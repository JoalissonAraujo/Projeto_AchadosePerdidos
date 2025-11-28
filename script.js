// API base: backend expõe /api/items
const API_BASE = "http://localhost:3000/api";

/* ---------- POST e GET ---------- */
async function postItem(formData) {
  const res = await fetch(`${API_BASE}/items`, {
    method: "POST",
    body: formData
  });
  return res;
}

async function getItems() {
  const res = await fetch(`${API_BASE}/items`);
  return res.ok ? await res.json() : [];
}

/* ---------- form submit ---------- */
document.getElementById("formItem").addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);

  try {
    const resp = await postItem(fd);
    if (!resp.ok) {
      const txt = await resp.text();
      alert("Erro ao salvar: " + txt);
      return;
    }
    alert("Item cadastrado com sucesso!");
    e.target.reset();

    // Atualiza filtros e itens
    await carregarAnos();
    popularDias();
    carregarItens();

  } catch (err) {
    console.error(err);
    alert("Erro de conexão. Verifique o backend no console do servidor.");
  }
});

/* ---------- carregar e renderizar com filtros ---------- */
async function carregarItens() {
  const listaEl = document.getElementById("listaItens");
  listaEl.innerHTML = "Carregando...";

  try {
    let itens = await getItems();

    // filtros selecionados
    const tipo = document.getElementById("filterType").value;
    const ano = document.getElementById("filterYear").value;
    const mes = document.getElementById("filterMonth").value;
    const dia = document.getElementById("filterDay").value;

    itens = itens.filter(i => {
      const d = new Date(i.foundAt);
      const itemAno = d.getFullYear();
      const itemMes = d.getMonth() + 1;
      const itemDia = d.getDate();

      if (tipo && i.itemType !== tipo) return false;
      if (ano && itemAno != ano) return false;
      if (mes && itemMes != mes) return false;
      if (dia && itemDia != dia) return false;

      return true;
    });

    renderizar(itens);

  } catch (err) {
    console.error(err);
    listaEl.innerHTML = "<p>Erro ao carregar itens</p>";
  }
}

/* ---------- RENDERIZAR ITENS (CORRIGIDA) ---------- */
function renderizar(itens) {
  const div = document.getElementById("listaItens");

  if (!itens || itens.length === 0) {
    div.innerHTML = "<p>Nenhum item encontrado.</p>";
    return;
  }

  const templateSrc = document.getElementById("item-template").innerHTML;
  const template = Handlebars.compile(templateSrc);

  const html = itens.map(item => {
    const data = new Date(item.foundAt).toLocaleString("pt-BR");

    return template({
      ...item,
      foundAt: data
    });
  }).join("");

  div.innerHTML = html;
}

/* ---------- Preencher ANOS dinamicamente ---------- */
async function carregarAnos() {
  try {
    const itens = await getItems();
    const anos = [...new Set(itens.map(i => new Date(i.foundAt).getFullYear()))].sort();
    const sel = document.getElementById("filterYear");

    const current = sel.value || "";

    sel.innerHTML = `<option value="">Todos</option>`;
    anos.forEach(a => sel.innerHTML += `<option value="${a}">${a}</option>`);

    if (current) sel.value = current;

  } catch (err) {
    console.error(err);
  }
}

/* ---------- Popular DIAS dinamicamente ---------- */
function daysInMonth(year, month) {
  return new Date(year, month, 0).getDate();
}

function popularDias() {
  const selDay = document.getElementById("filterDay");
  const selMonth = document.getElementById("filterMonth");
  const selYear = document.getElementById("filterYear");

  const month = parseInt(selMonth.value, 10);
  let year = parseInt(selYear.value, 10);

  if (!year) year = new Date().getFullYear();

  const currentDay = selDay.value || "";

  selDay.innerHTML = `<option value="">Todos</option>`;

  if (!month) return;

  const total = daysInMonth(year, month);

  for (let d = 1; d <= total; d++) {
    selDay.innerHTML += `<option value="${d}">${d}</option>`;
  }

  if (currentDay) {
    const parsed = parseInt(currentDay, 10);
    if (parsed >= 1 && parsed <= total) selDay.value = parsed;
  }
}

/* ---------- Eventos para repopular dias ---------- */
document.getElementById("filterMonth").addEventListener("change", () => {
  popularDias();
});

document.getElementById("filterYear").addEventListener("change", () => {
  popularDias();
});

/* ---------- Botão LISTAR ---------- */
document.getElementById("btnListar").addEventListener("click", (e) => {
  e.preventDefault();
  carregarItens();
});

/* ---------- modal para ampliar imagem ---------- */
if (!document.getElementById("imageModal")) {
  const modal = document.createElement("div");
  modal.id = "imageModal";
  modal.style.display = "none";
  modal.style.position = "fixed";
  modal.style.top = 0;
  modal.style.left = 0;
  modal.style.width = "100%";
  modal.style.height = "100%";
  modal.style.background = "rgba(0,0,0,0.8)";
  modal.style.justifyContent = "center";
  modal.style.alignItems = "center";
  modal.style.zIndex = 1000;
  modal.innerHTML = `<img id="modalImage" style="max-width:95%;max-height:95%;border-radius:10px;">`;
  document.body.appendChild(modal);

  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("img-click")) {
      document.getElementById("modalImage").src = e.target.src;
      modal.style.display = "flex";
    }
  });

  modal.addEventListener("click", () => {
    modal.style.display = "none";
  });
}

/* ---------- inicial ---------- */
carregarAnos().then(() => {
  popularDias();
  carregarItens();
});
