(function () {
  "use strict";

  const MOCK_BOXES = {
    "CX-001": {
      code: "CX-001",
      items: [
        { id: "1", address: "A-12-03", sku: "10", name: "T-shirt ", quantity: 10 },
        { id: "2", address: "B-04-15", sku: "6", name: "Calça jeans", quantity: 5 },
        { id: "3", address: "C-08-21", sku: "8", name: "Blusa de frio", quantity: 8 },
        { id: "4", address: "D-02-07", sku: "8", name: "Shorts de ciclismo", quantity: 3 }
      ]
    },
    "CX-002": {
      code: "CX-002",
      items: [
        { id: "1", address: "A-12-03", sku: "10", name: "T-shirt ", quantity: 10 },
        { id: "2", address: "B-04-15", sku: "20", name: "Calça jeans", quantity: 5 },
        { id: "3", address: "C-08-21", sku: "30", name: "Blusa de frio", quantity: 8 },
        { id: "4", address: "D-02-07", sku: "40", name: "Shorts de ciclismo", quantity: 3 }
      ]
    }
  };
  const RESPONSIBLE_EMAIL = "estoque@empresa.com";

  const state = {
    box: null,
    index: 0,
    picked: 0,
    missing: 0,
    damaged: 0
  };

  const $ = (id) => document.getElementById(id);

  function showScreen(name) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    $("screen-" + name).classList.add("active");
  }

  function toast(msg, type) {
    const t = $("toast");
    t.textContent = msg;
    t.className = "toast show " + (type || "");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { t.className = "toast " + (type || ""); }, 2200);
  }

  function renderItem() {
    const item = state.box.items[state.index];
    $("progress-text").textContent = "Item " + (state.index + 1) + " de " + state.box.items.length;
    $("progress-box").textContent = state.box.code;
    $("item-address").textContent = item.address;
    $("item-sku").textContent = item.sku;
    $("item-name").textContent = item.name;
    $("item-qty").textContent = item.quantity + " un";
  }

  function advance() {
    if (state.index + 1 >= state.box.items.length) {
      renderFinish();
      showScreen("finish");
    } else {
      state.index++;
      renderItem();
    }
  }

  function renderFinish() {
    const total = state.box.items.length;
    const complete = state.picked === total;
    $("finish-icon").textContent = complete ? "✓" : "!";
    $("finish-icon").className = "icon " + (complete ? "ok" : "warn");
    $("finish-title").textContent = complete ? "Caixa Completa" : "Caixa Incompleta";
    $("finish-msg").textContent = complete
      ? "Todos os itens foram bipados. Pode fechar a caixa."
      : "Alguns itens não foram bipados. Verifique antes de fechar.";
    $("sum-box").textContent = state.box.code;
    $("sum-total").textContent = total;
    $("sum-picked").textContent = state.picked;
    $("sum-missing").textContent = state.missing;
    $("sum-damaged").textContent = state.damaged;
  }

  function reset() {
    state.box = null;
    state.index = 0;
    state.picked = 0;
    state.missing = 0;
    state.damaged = 0;
    $("box-input").value = "";
    showScreen("scan");
  }

  // Eventos
  $("btn-scan").addEventListener("click", () => {
    const code = $("box-input").value.trim().toUpperCase();
    if (!code) { toast("Informe o código da caixa", "warning"); return; }
    const box = MOCK_BOXES[code];
    if (!box) { toast("Caixa não encontrada", "error"); return; }
    state.box = box;
    state.index = 0;
    state.picked = 0;
    state.missing = 0;
    state.damaged = 0;
    renderItem();
    showScreen("pick");
  });

  $("box-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") $("btn-scan").click();
  });

  $("btn-bip").addEventListener("click", () => {
    state.picked++;
    toast("Item bipado", "success");
    advance();
  });

  $("btn-out").addEventListener("click", () => {
    state.missing++;
    toast("E-mail enviado para " + RESPONSIBLE_EMAIL, "warning");
    advance();
  });

  $("btn-dmg").addEventListener("click", () => {
    state.damaged++;
    toast("Peça removida (danificada)", "error");
    advance();
  });

  $("btn-close").addEventListener("click", () => {
    toast("Caixa " + state.box.code + " fechada com sucesso", "success");
    setTimeout(reset, 1200);
  });

  $("btn-restart").addEventListener("click", reset);
})();