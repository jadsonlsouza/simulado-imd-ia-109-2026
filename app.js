(() => {
  "use strict";

  const STORAGE_KEYS = {
    PROGRESS: "imd_109_2026_progress_v1",
    CUSTOM_QUESTIONS: "imd_109_2026_custom_questions_v1",
    THEME: "imd_109_2026_theme_v1"
  };

  const LETTERS = ["A", "B", "C", "D", "E"];

  const EDITAL_PONTOS = [
    { ponto: 1, titulo: "Inteligência Artificial aplicada à inovação tecnológica", ipp: 93, prioridade: "Crítica" },
    { ponto: 2, titulo: "Desenvolvimento de produtos e serviços baseados em Inteligência Artificial", ipp: 91, prioridade: "Crítica" },
    { ponto: 3, titulo: "Transformação digital e aplicações da Inteligência Artificial", ipp: 89, prioridade: "Crítica" },
    { ponto: 4, titulo: "Concepção, arquitetura e desenvolvimento de soluções baseadas em Inteligência Artificial", ipp: 95, prioridade: "Crítica" },
    { ponto: 5, titulo: "Gestão da inovação e ecossistemas de inovação", ipp: 67, prioridade: "Média-Alta" },
    { ponto: 6, titulo: "Metodologias ágeis para desenvolvimento de projetos de inovação", ipp: 82, prioridade: "Altíssima" },
    { ponto: 7, titulo: "Empreendedorismo tecnológico, propriedade intelectual e transferência de tecnologia", ipp: 63, prioridade: "Média-Alta" },
    { ponto: 8, titulo: "Ética e aspectos regulatórios relacionados à Inteligência Artificial", ipp: 74, prioridade: "Alta" },
    { ponto: 9, titulo: "Educação a Distância: planejamento de componentes curriculares, produção de materiais didáticos digitais, gravação de videoaulas e utilização de Ambientes Virtuais de Aprendizagem", ipp: 80, prioridade: "Altíssima" },
    { ponto: 10, titulo: "Projetos integradores em Inteligência Artificial", ipp: 94, prioridade: "Crítica" }
  ];

  const AGENT_PROMPT_SNIPPET = `Adicione N novas questões inéditas para o Simulado IMD/UFRN (Edital 109/2026-PROGESP) no arquivo data/questoes.json do projeto simulado-imd-ia-109-2026, seguindo rigorosamente data/schema.json, docs/01_matriz_assuntos_probabilidade.md e docs/02_base_conhecimento_referencias.md, com auditoria adversarial completa e execução de python3 scripts/validar_questoes.py data/questoes.json.`;

  const state = {
    baseMeta: null,
    baseQuestions: [],
    customQuestions: [],
    allQuestions: [],
    filteredQuestions: [],
    currentId: null,
    view: "pratica", // pratica | prova | ancoras | matriz
    filters: {
      search: "",
      ponto: "all",
      prioridade: "all",
      status: "all",
      lote: "all"
    },
    progress: {
      answers: {},    // { [id]: { chosen: "A", confirmed: bool } }
      bookmarks: {},  // { [id]: true }
      strikes: {}     // { [id]: { A: true } }
    },
    exam: {
      active: false,
      submitted: false,
      draftAnswers: {}, // { [id]: "A" }
      seconds: 0,
      timerHandle: null
    }
  };

  const els = {};

  function cacheElements() {
    const ids = [
      "stat-total", "stat-answered", "stat-accuracy", "stat-bookmarks",
      "exam-timer-pill", "exam-timer-display", "exam-controls", "btn-finish-exam", "btn-reset-exam",
      "btn-open-import", "btn-toggle-theme", "theme-icon", "btn-export-all", "btn-clear-progress",
      "view-workspace", "view-ancoras", "view-matriz",
      "filter-search", "filter-ponto", "filter-prioridade", "filter-status", "filter-lote", "btn-clear-filters",
      "nav-count", "question-grid", "loading-banner", "empty-state", "btn-empty-reset", "exam-summary-banner",
      "question-card", "q-id", "q-priority", "q-ponto", "q-diff", "q-lote", "btn-bookmark",
      "q-ponto-title", "q-subassuntos", "q-enunciado", "options-list",
      "btn-prev", "btn-next", "btn-confirm",
      "explanation-panel", "exp-status-bar", "exp-gabarito-tag", "exp-correta-text",
      "exp-incorretas-list", "exp-fato-ancora", "exp-fontes-list",
      "ancora-filter-ponto", "ancoras-list", "matriz-tbody",
      "import-modal", "btn-close-import", "btn-cancel-import", "btn-confirm-import",
      "import-file-input", "import-json-text", "import-feedback", "btn-copy-prompt", "btn-clear-custom", "custom-count"
    ];
    for (const id of ids) {
      els[id] = document.getElementById(id);
    }
  }

  function loadStorage() {
    try {
      const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
      if (savedTheme === "dark" || savedTheme === "light") {
        applyTheme(savedTheme);
      }

      const rawProg = localStorage.getItem(STORAGE_KEYS.PROGRESS);
      if (rawProg) {
        const parsed = JSON.parse(rawProg);
        state.progress.answers = parsed.answers || {};
        state.progress.bookmarks = parsed.bookmarks || {};
        state.progress.strikes = parsed.strikes || {};
      }

      const rawCustom = localStorage.getItem(STORAGE_KEYS.CUSTOM_QUESTIONS);
      if (rawCustom) {
        const parsedCustom = JSON.parse(rawCustom);
        if (Array.isArray(parsedCustom)) {
          state.customQuestions = parsedCustom;
        }
      }
    } catch (err) {
      console.warn("Falha ao ler localStorage:", err);
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(state.progress));
    } catch (err) {
      console.warn("Falha ao salvar progresso:", err);
    }
  }

  function saveCustomQuestions() {
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_QUESTIONS, JSON.stringify(state.customQuestions));
    } catch (err) {
      console.warn("Falha ao salvar questões locais:", err);
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    if (els["theme-icon"]) {
      els["theme-icon"].textContent = theme === "dark" ? "☀" : "◐";
    }
  }

  function validateQuestionObject(q, idxLabel) {
    if (!q || typeof q !== "object") {
      return `${idxLabel}: questão deve ser um objeto JSON.`;
    }
    const req = [
      "id", "numero", "lote", "ponto", "ponto_titulo", "subassuntos",
      "prioridade", "ipp", "dificuldade", "bloom", "formato",
      "fontes_ancora", "enunciado", "alternativas", "gabarito", "comentario", "fato_ancora"
    ];
    for (const key of req) {
      if (!(key in q)) {
        return `${idxLabel}: campo obrigatório ausente "${key}".`;
      }
    }
    if (typeof q.id !== "string" || !/^Q\d{3,}$/.test(q.id)) {
      return `${idxLabel}: id "${q.id}" deve seguir padrão ^Q\\d{3,}$ (ex: Q011).`;
    }
    if (!Number.isInteger(q.ponto) || q.ponto < 1 || q.ponto > 10) {
      return `${idxLabel} (${q.id}): ponto deve ser inteiro entre 1 e 10.`;
    }
    if (!LETTERS.includes(q.gabarito)) {
      return `${idxLabel} (${q.id}): gabarito deve ser A, B, C, D ou E.`;
    }
    if (!q.alternativas || typeof q.alternativas !== "object") {
      return `${idxLabel} (${q.id}): alternativas inválidas.`;
    }
    for (const l of LETTERS) {
      if (typeof q.alternativas[l] !== "string" || !q.alternativas[l].trim()) {
        return `${idxLabel} (${q.id}): alternativa "${l}" ausente ou vazia.`;
      }
    }
    if (!q.comentario || typeof q.comentario.correta !== "string" || !q.comentario.incorretas) {
      return `${idxLabel} (${q.id}): comentário incompleto (correta + incorretas).`;
    }
    for (const l of LETTERS) {
      if (l === q.gabarito) continue;
      const item = q.comentario.incorretas[l];
      if (!item || typeof item.tipo_erro !== "string" || typeof item.explicacao !== "string") {
        return `${idxLabel} (${q.id}): explicação da incorreta "${l}" deve conter tipo_erro e explicacao.`;
      }
    }
    return null;
  }

  function rebuildQuestionBank() {
    const map = new Map();
    for (const q of state.baseQuestions) {
      map.set(q.id, { ...q, _source: "repo" });
    }
    for (const q of state.customQuestions) {
      map.set(q.id, { ...q, _source: "local" });
    }
    state.allQuestions = Array.from(map.values()).sort((a, b) => a.numero - b.numero);
    populateDynamicFilters();
    applyFilters();
    updateStats();
    renderAncorasView();
    renderMatrizView();
    els["custom-count"].textContent = String(state.customQuestions.length);
  }

  function populateDynamicFilters() {
    const pontoSel = els["filter-ponto"];
    const ancoraSel = els["ancora-filter-ponto"];
    const currentPonto = state.filters.ponto;

    pontoSel.innerHTML = `<option value="all">Todos os pontos (1–10)</option>`;
    ancoraSel.innerHTML = `<option value="all">Todos os pontos</option>`;

    for (const item of EDITAL_PONTOS) {
      const count = state.allQuestions.filter((q) => q.ponto === item.ponto).length;
      const label = `Ponto ${item.ponto} (${count}) · ${item.ipp}%`;
      const opt1 = document.createElement("option");
      opt1.value = String(item.ponto);
      opt1.textContent = label;
      pontoSel.appendChild(opt1);

      const opt2 = document.createElement("option");
      opt2.value = String(item.ponto);
      opt2.textContent = label;
      ancoraSel.appendChild(opt2);
    }
    pontoSel.value = currentPonto;

    const loteSel = els["filter-lote"];
    const currentLote = state.filters.lote;
    const lotes = Array.from(new Set(state.allQuestions.map((q) => q.lote))).sort();
    loteSel.innerHTML = `<option value="all">Todos os lotes</option>`;
    for (const lote of lotes) {
      const opt = document.createElement("option");
      opt.value = lote;
      opt.textContent = lote;
      loteSel.appendChild(opt);
    }
    if (lotes.includes(currentLote)) {
      loteSel.value = currentLote;
    } else {
      state.filters.lote = "all";
    }
  }

  function getQuestionOutcome(q) {
    if (state.view === "prova") {
      const draft = state.exam.draftAnswers[q.id];
      if (!state.exam.submitted) {
        return draft ? "selected" : "unanswered";
      }
      if (!draft) return "unanswered";
      return draft === q.gabarito ? "correct" : "wrong";
    }
    const ans = state.progress.answers[q.id];
    if (!ans || !ans.confirmed) return "unanswered";
    return ans.chosen === q.gabarito ? "correct" : "wrong";
  }

  function applyFilters() {
    const { search, ponto, prioridade, status, lote } = state.filters;
    const qText = search.trim().toLowerCase();

    state.filteredQuestions = state.allQuestions.filter((q) => {
      if (ponto !== "all" && q.ponto !== Number(ponto)) return false;
      if (prioridade !== "all" && q.prioridade !== prioridade) return false;
      if (lote !== "all" && q.lote !== lote) return false;

      if (status !== "all") {
        const outcome = getQuestionOutcome(q);
        if (status === "bookmarked") {
          if (!state.progress.bookmarks[q.id]) return false;
        } else if (outcome !== status) {
          return false;
        }
      }

      if (qText) {
        const hay = [
          q.id,
          q.enunciado,
          q.ponto_titulo,
          q.fato_ancora,
          ...(q.subassuntos || []),
          ...(q.fontes_ancora || [])
        ].join(" ").toLowerCase();
        if (!hay.includes(qText)) return false;
      }
      return true;
    });

    if (!state.filteredQuestions.some((q) => q.id === state.currentId)) {
      state.currentId = state.filteredQuestions.length ? state.filteredQuestions[0].id : null;
    }

    renderQuestionNavigator();
    renderCurrentQuestion();
  }

  function renderQuestionNavigator() {
    const grid = els["question-grid"];
    grid.innerHTML = "";
    els["nav-count"].textContent = String(state.filteredQuestions.length);

    for (const q of state.filteredQuestions) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-item";
      btn.textContent = q.id.replace(/^Q/, "");
      btn.setAttribute("role", "listitem");
      btn.title = `${q.id} · Ponto ${q.ponto} (${q.prioridade})`;

      if (q.id === state.currentId) btn.classList.add("active");
      const outcome = getQuestionOutcome(q);
      if (outcome === "correct") btn.classList.add("is-correct");
      if (outcome === "wrong") btn.classList.add("is-wrong");
      if (outcome === "selected") btn.classList.add("is-selected");
      if (state.progress.bookmarks[q.id]) btn.classList.add("is-bookmarked");

      btn.addEventListener("click", () => {
        state.currentId = q.id;
        renderQuestionNavigator();
        renderCurrentQuestion();
      });

      grid.appendChild(btn);
    }
  }

  function renderCurrentQuestion() {
    els["loading-banner"].classList.add("hidden");

    const q = state.filteredQuestions.find((item) => item.id === state.currentId);
    if (!q) {
      els["question-card"].classList.add("hidden");
      els["empty-state"].classList.remove("hidden");
      return;
    }

    els["empty-state"].classList.add("hidden");
    els["question-card"].classList.remove("hidden");

    els["q-id"].textContent = q.id;
    els["q-priority"].textContent = `${q.prioridade} · IPP ${q.ipp}%`;
    els["q-priority"].setAttribute("data-priority", q.prioridade);
    els["q-ponto"].textContent = `Ponto ${q.ponto}`;
    els["q-diff"].textContent = `${q.dificuldade} · ${q.bloom}`;
    els["q-lote"].textContent = q._source === "local" ? `${q.lote} (local)` : q.lote;

    const bookmarked = Boolean(state.progress.bookmarks[q.id]);
    els["btn-bookmark"].setAttribute("aria-pressed", String(bookmarked));
    els["btn-bookmark"].textContent = bookmarked ? "★ Marcada" : "☆ Marcar";

    els["q-ponto-title"].textContent = `Ponto ${q.ponto} — ${q.ponto_titulo}`;
    const tagsEl = els["q-subassuntos"];
    tagsEl.innerHTML = "";
    for (const sub of q.subassuntos || []) {
      const span = document.createElement("span");
      span.className = "tag-chip";
      span.textContent = sub;
      tagsEl.appendChild(span);
    }
    if (q.transversal) {
      const tSpan = document.createElement("span");
      tSpan.className = "tag-chip";
      tSpan.textContent = `Transversal: ${q.transversal}`;
      tagsEl.appendChild(tSpan);
    }

    const stemEl = els["q-enunciado"];
    stemEl.innerHTML = "";
    const paragraphs = String(q.enunciado).split(/\n\n+/);
    for (const para of paragraphs) {
      const p = document.createElement("p");
      p.textContent = para.trim();
      stemEl.appendChild(p);
    }

    const isExamMode = state.view === "prova";
    const ansObj = state.progress.answers[q.id] || { chosen: null, confirmed: false };
    const selectedLetter = isExamMode ? (state.exam.draftAnswers[q.id] || null) : ansObj.chosen;
    const isRevealed = isExamMode ? state.exam.submitted : Boolean(ansObj.confirmed);
    const strikes = state.progress.strikes[q.id] || {};

    const listEl = els["options-list"];
    listEl.innerHTML = "";

    for (const letter of LETTERS) {
      const row = document.createElement("div");
      row.className = "option-row";
      row.setAttribute("role", "radio");
      row.setAttribute("tabindex", "0");
      row.setAttribute("aria-checked", String(selectedLetter === letter));

      if (isRevealed) row.classList.add("is-locked");
      if (selectedLetter === letter) row.classList.add("is-selected");
      if (strikes[letter]) row.classList.add("is-struck");

      if (isRevealed) {
        if (letter === q.gabarito) {
          row.classList.add("is-correct");
        } else if (selectedLetter === letter) {
          row.classList.add("is-wrong");
        }
      }

      const letterBadge = document.createElement("span");
      letterBadge.className = "option-letter";
      letterBadge.textContent = letter;

      const textSpan = document.createElement("span");
      textSpan.className = "option-text";
      textSpan.textContent = q.alternativas[letter];

      const strikeBtn = document.createElement("button");
      strikeBtn.type = "button";
      strikeBtn.className = "strike-btn";
      strikeBtn.title = "Riscar/desriscar alternativa";
      strikeBtn.textContent = strikes[letter] ? "Desfazer" : "Riscar";
      strikeBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        toggleStrike(q.id, letter);
      });

      const choose = () => {
        if (isRevealed) return;
        selectOption(q.id, letter);
      };

      row.addEventListener("click", choose);
      row.addEventListener("keydown", (ev) => {
        if (ev.key === " " || ev.key === "Enter") {
          ev.preventDefault();
          choose();
        }
      });

      row.appendChild(letterBadge);
      row.appendChild(textSpan);
      row.appendChild(strikeBtn);
      listEl.appendChild(row);
    }

    const idx = state.filteredQuestions.findIndex((item) => item.id === q.id);
    els["btn-prev"].disabled = idx <= 0;
    els["btn-next"].disabled = idx >= state.filteredQuestions.length - 1;

    if (isExamMode) {
      els["btn-confirm"].classList.add("hidden");
    } else {
      els["btn-confirm"].classList.remove("hidden");
      els["btn-confirm"].disabled = !selectedLetter || isRevealed;
      els["btn-confirm"].textContent = isRevealed ? "Respondida" : "Confirmar Resposta";
    }

    renderExplanation(q, selectedLetter, isRevealed);
  }

  function renderExplanation(q, selectedLetter, isRevealed) {
    const exp = els["explanation-panel"];
    if (!isRevealed) {
      exp.classList.add("hidden");
      return;
    }

    exp.classList.remove("hidden");
    const statusBar = els["exp-status-bar"];
    statusBar.className = "exp-status-bar";

    if (selectedLetter === q.gabarito) {
      statusBar.classList.add("is-correct");
      statusBar.textContent = `✓ Acertou — alternativa ${q.gabarito} confirmada.`;
    } else if (!selectedLetter) {
      statusBar.classList.add("is-wrong");
      statusBar.textContent = `• Em branco — gabarito oficial: alternativa ${q.gabarito}.`;
    } else {
      statusBar.classList.add("is-wrong");
      statusBar.textContent = `✕ Você marcou ${selectedLetter} — gabarito oficial: alternativa ${q.gabarito}.`;
    }

    els["exp-gabarito-tag"].textContent = `Gabarito: ${q.gabarito}`;
    els["exp-correta-text"].textContent = q.comentario.correta;

    const wrongList = els["exp-incorretas-list"];
    wrongList.innerHTML = "";
    for (const letter of LETTERS) {
      if (letter === q.gabarito) continue;
      const item = q.comentario.incorretas[letter];
      if (!item) continue;

      const card = document.createElement("div");
      card.className = "wrong-item";

      const head = document.createElement("div");
      head.className = "wrong-item-head";

      const lSpan = document.createElement("span");
      lSpan.className = "wrong-letter";
      lSpan.textContent = `Alternativa ${letter}`;

      const tSpan = document.createElement("span");
      tSpan.className = "wrong-type";
      tSpan.textContent = item.tipo_erro;

      const p = document.createElement("p");
      p.textContent = item.explicacao;

      head.appendChild(lSpan);
      head.appendChild(tSpan);
      card.appendChild(head);
      card.appendChild(p);
      wrongList.appendChild(card);
    }

    els["exp-fato-ancora"].textContent = q.fato_ancora;

    const sourcesUl = els["exp-fontes-list"];
    sourcesUl.innerHTML = "";
    for (const src of q.fontes_ancora || []) {
      const li = document.createElement("li");
      li.textContent = src;
      sourcesUl.appendChild(li);
    }
  }

  function selectOption(qId, letter) {
    if (state.view === "prova") {
      state.exam.draftAnswers[qId] = letter;
    } else {
      const prev = state.progress.answers[qId] || { chosen: null, confirmed: false };
      if (prev.confirmed) return;
      state.progress.answers[qId] = { chosen: letter, confirmed: false };
      saveProgress();
    }
    renderQuestionNavigator();
    renderCurrentQuestion();
  }

  function confirmPracticeAnswer() {
    if (state.view !== "pratica" || !state.currentId) return;
    const ans = state.progress.answers[state.currentId];
    if (!ans || !ans.chosen || ans.confirmed) return;
    ans.confirmed = true;
    saveProgress();
    updateStats();
    renderQuestionNavigator();
    renderCurrentQuestion();
    renderMatrizView();
  }

  function toggleStrike(qId, letter) {
    if (!state.progress.strikes[qId]) state.progress.strikes[qId] = {};
    state.progress.strikes[qId][letter] = !state.progress.strikes[qId][letter];
    saveProgress();
    renderCurrentQuestion();
  }

  function toggleBookmark(qId) {
    if (state.progress.bookmarks[qId]) {
      delete state.progress.bookmarks[qId];
    } else {
      state.progress.bookmarks[qId] = true;
    }
    saveProgress();
    updateStats();
    renderQuestionNavigator();
    renderCurrentQuestion();
  }

  function stepQuestion(delta) {
    if (!state.filteredQuestions.length) return;
    const idx = state.filteredQuestions.findIndex((q) => q.id === state.currentId);
    const nextIdx = Math.max(0, Math.min(state.filteredQuestions.length - 1, idx + delta));
    state.currentId = state.filteredQuestions[nextIdx].id;
    renderQuestionNavigator();
    renderCurrentQuestion();
  }

  function updateStats() {
    els["stat-total"].textContent = String(state.allQuestions.length);
    const bookmarkCount = Object.keys(state.progress.bookmarks).length;
    els["stat-bookmarks"].textContent = String(bookmarkCount);

    let answered = 0;
    let correct = 0;
    for (const q of state.allQuestions) {
      const ans = state.progress.answers[q.id];
      if (ans && ans.confirmed) {
        answered++;
        if (ans.chosen === q.gabarito) correct++;
      }
    }
    els["stat-answered"].textContent = `${answered}/${state.allQuestions.length}`;
    els["stat-accuracy"].textContent = answered > 0 ? `${Math.round((correct / answered) * 100)}%` : "—";
  }

  function formatDuration(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function startExamTimer() {
    stopExamTimer();
    state.exam.timerHandle = setInterval(() => {
      state.exam.seconds += 1;
      els["exam-timer-display"].textContent = formatDuration(state.exam.seconds);
    }, 1000);
  }

  function stopExamTimer() {
    if (state.exam.timerHandle) {
      clearInterval(state.exam.timerHandle);
      state.exam.timerHandle = null;
    }
  }

  function switchView(nextView) {
    state.view = nextView;
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const active = btn.dataset.view === nextView;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const isWorkspace = nextView === "pratica" || nextView === "prova";
    els["view-workspace"].classList.toggle("hidden", !isWorkspace);
    els["view-ancoras"].classList.toggle("hidden", nextView !== "ancoras");
    els["view-matriz"].classList.toggle("hidden", nextView !== "matriz");

    const isExam = nextView === "prova";
    els["exam-timer-pill"].classList.toggle("hidden", !isExam);
    els["exam-controls"].classList.toggle("hidden", !isExam);

    if (isExam && !state.exam.submitted && !state.exam.timerHandle) {
      startExamTimer();
    } else if (!isExam) {
      stopExamTimer();
      els["exam-summary-banner"].classList.add("hidden");
    } else if (isExam && state.exam.submitted) {
      renderExamSummary();
    }

    renderQuestionNavigator();
    renderCurrentQuestion();
  }

  function finishExam() {
    state.exam.submitted = true;
    stopExamTimer();
    renderExamSummary();
    renderQuestionNavigator();
    renderCurrentQuestion();
  }

  function resetExam() {
    state.exam.submitted = false;
    state.exam.draftAnswers = {};
    state.exam.seconds = 0;
    els["exam-timer-display"].textContent = "00:00";
    els["exam-summary-banner"].classList.add("hidden");
    if (state.view === "prova") startExamTimer();
    renderQuestionNavigator();
    renderCurrentQuestion();
  }

  function renderExamSummary() {
    const banner = els["exam-summary-banner"];
    const qs = state.filteredQuestions.length ? state.filteredQuestions : state.allQuestions;
    let acertos = 0;
    let respondidas = 0;
    for (const q of qs) {
      const chosen = state.exam.draftAnswers[q.id];
      if (chosen) {
        respondidas++;
        if (chosen === q.gabarito) acertos++;
      }
    }
    const pct = qs.length ? Math.round((acertos / qs.length) * 100) : 0;
    banner.innerHTML = `<strong>Resultado do Simulado:</strong> ${acertos} de ${qs.length} questões corretas (${pct}%) · ${respondidas} respondidas · Tempo: ${formatDuration(state.exam.seconds)}. Clique em qualquer questão para revisar o Raio-X de Banca.`;
    banner.classList.remove("hidden");
  }

  function renderAncorasView() {
    const filterVal = els["ancora-filter-ponto"].value || "all";
    const list = els["ancoras-list"];
    list.innerHTML = "";

    const items = state.allQuestions.filter((q) => filterVal === "all" || q.ponto === Number(filterVal));
    for (const q of items) {
      const card = document.createElement("article");
      card.className = "ancora-card";

      const head = document.createElement("div");
      head.className = "ancora-card-head";
      head.innerHTML = `<span class="badge badge-id mono">${q.id}</span><span class="badge badge-ponto">Ponto ${q.ponto} · ${q.prioridade}</span>`;

      const p = document.createElement("p");
      p.textContent = q.fato_ancora;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "link-btn";
      btn.textContent = "Abrir questão completa →";
      btn.addEventListener("click", () => {
        state.filters.ponto = "all";
        state.filters.status = "all";
        state.filters.search = "";
        els["filter-ponto"].value = "all";
        els["filter-status"].value = "all";
        els["filter-search"].value = "";
        state.currentId = q.id;
        switchView("pratica");
        applyFilters();
      });

      card.appendChild(head);
      card.appendChild(p);
      card.appendChild(btn);
      list.appendChild(card);
    }
  }

  function renderMatrizView() {
    const tbody = els["matriz-tbody"];
    tbody.innerHTML = "";

    for (const item of EDITAL_PONTOS) {
      const qs = state.allQuestions.filter((q) => q.ponto === item.ponto);
      let answered = 0;
      let correct = 0;
      for (const q of qs) {
        const ans = state.progress.answers[q.id];
        if (ans && ans.confirmed) {
          answered++;
          if (ans.chosen === q.gabarito) correct++;
        }
      }
      const perf = answered > 0 ? `${correct}/${answered} (${Math.round((correct / answered) * 100)}%)` : "—";

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td class="mono"><strong>P${item.ponto}</strong></td>
        <td>${item.titulo}</td>
        <td class="mono">${item.ipp}%</td>
        <td><span class="badge badge-priority" data-priority="${item.prioridade}">${item.prioridade}</span></td>
        <td class="mono">${qs.length}</td>
        <td class="mono">${perf}</td>
        <td></td>
      `;
      const actionBtn = document.createElement("button");
      actionBtn.type = "button";
      actionBtn.className = "link-btn";
      actionBtn.textContent = qs.length ? "Filtrar" : "Vazio";
      actionBtn.disabled = qs.length === 0;
      actionBtn.addEventListener("click", () => {
        state.filters.ponto = String(item.ponto);
        els["filter-ponto"].value = String(item.ponto);
        switchView("pratica");
        applyFilters();
      });
      tr.lastElementChild.appendChild(actionBtn);
      tbody.appendChild(tr);
    }
  }

  function openImportModal() {
    els["import-feedback"].classList.add("hidden");
    els["import-modal"].classList.remove("hidden");
  }

  function closeImportModal() {
    els["import-modal"].classList.add("hidden");
  }

  function showImportFeedback(msg, isError) {
    const fb = els["import-feedback"];
    fb.textContent = msg;
    fb.className = `import-feedback ${isError ? "is-error" : "is-ok"}`;
    fb.classList.remove("hidden");
  }

  function handleImportJSON() {
    const raw = els["import-json-text"].value.trim();
    if (!raw) {
      showImportFeedback("Cole um JSON ou selecione um arquivo .json antes de validar.", true);
      return;
    }

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      showImportFeedback(`JSON inválido: ${err.message}`, true);
      return;
    }

    const incoming = Array.isArray(parsed) ? parsed : parsed.questoes;
    if (!Array.isArray(incoming) || incoming.length === 0) {
      showImportFeedback("O JSON deve ser um array de questões ou conter a chave não vazia \"questoes\".", true);
      return;
    }

    for (let i = 0; i < incoming.length; i++) {
      const errMsg = validateQuestionObject(incoming[i], `Item ${i + 1}`);
      if (errMsg) {
        showImportFeedback(errMsg, true);
        return;
      }
    }

    const customMap = new Map(state.customQuestions.map((q) => [q.id, q]));
    for (const q of incoming) {
      customMap.set(q.id, q);
    }
    state.customQuestions = Array.from(customMap.values());
    saveCustomQuestions();
    rebuildQuestionBank();
    showImportFeedback(`${incoming.length} questão(ões) validada(s) e incorporada(s) ao simulado.`, false);
    els["import-json-text"].value = "";
  }

  function exportAllQuestionsJSON() {
    const clean = state.allQuestions.map(({ _source, ...rest }) => rest);
    const payload = {
      meta: {
        titulo: state.baseMeta?.titulo || "Simulado IMD/UFRN — Edital 109/2026-PROGESP",
        carreira: state.baseMeta?.carreira || "EBTT — Inovação Tecnológica em Inteligência Artificial",
        versao: state.baseMeta?.versao || "1.0",
        ultima_atualizacao: new Date().toISOString().slice(0, 10)
      },
      questoes: clean
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "questoes-imd-109-2026.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function bindEvents() {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    els["btn-toggle-theme"].addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });

    els["filter-search"].addEventListener("input", (e) => {
      state.filters.search = e.target.value;
      applyFilters();
    });
    els["filter-ponto"].addEventListener("change", (e) => {
      state.filters.ponto = e.target.value;
      applyFilters();
    });
    els["filter-prioridade"].addEventListener("change", (e) => {
      state.filters.prioridade = e.target.value;
      applyFilters();
    });
    els["filter-status"].addEventListener("change", (e) => {
      state.filters.status = e.target.value;
      applyFilters();
    });
    els["filter-lote"].addEventListener("change", (e) => {
      state.filters.lote = e.target.value;
      applyFilters();
    });

    const resetFilters = () => {
      state.filters = { search: "", ponto: "all", prioridade: "all", status: "all", lote: "all" };
      els["filter-search"].value = "";
      els["filter-ponto"].value = "all";
      els["filter-prioridade"].value = "all";
      els["filter-status"].value = "all";
      els["filter-lote"].value = "all";
      applyFilters();
    };
    els["btn-clear-filters"].addEventListener("click", resetFilters);
    els["btn-empty-reset"].addEventListener("click", resetFilters);

    els["btn-prev"].addEventListener("click", () => stepQuestion(-1));
    els["btn-next"].addEventListener("click", () => stepQuestion(1));
    els["btn-confirm"].addEventListener("click", confirmPracticeAnswer);
    els["btn-bookmark"].addEventListener("click", () => {
      if (state.currentId) toggleBookmark(state.currentId);
    });

    els["btn-finish-exam"].addEventListener("click", finishExam);
    els["btn-reset-exam"].addEventListener("click", resetExam);

    els["btn-export-all"].addEventListener("click", exportAllQuestionsJSON);
    els["btn-clear-progress"].addEventListener("click", () => {
      if (!confirm("Deseja apagar todas as respostas e marcações salvas localmente neste navegador?")) return;
      state.progress = { answers: {}, bookmarks: {}, strikes: {} };
      saveProgress();
      updateStats();
      renderQuestionNavigator();
      renderCurrentQuestion();
      renderMatrizView();
    });

    els["ancora-filter-ponto"].addEventListener("change", renderAncorasView);

    els["btn-open-import"].addEventListener("click", openImportModal);
    els["btn-close-import"].addEventListener("click", closeImportModal);
    els["btn-cancel-import"].addEventListener("click", closeImportModal);
    els["import-modal"].addEventListener("click", (e) => {
      if (e.target === els["import-modal"]) closeImportModal();
    });
    els["btn-confirm-import"].addEventListener("click", handleImportJSON);

    els["import-file-input"].addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        els["import-json-text"].value = String(reader.result || "");
      };
      reader.readAsText(file, "utf-8");
    });

    els["btn-copy-prompt"].addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(AGENT_PROMPT_SNIPPET);
        showImportFeedback("Prompt copiado para a área de transferência! Cole no chat para pedir novas questões.", false);
      } catch {
        els["import-json-text"].value = AGENT_PROMPT_SNIPPET;
        showImportFeedback("Copie o texto acima e cole no chat.", false);
      }
    });

    els["btn-clear-custom"].addEventListener("click", () => {
      if (!state.customQuestions.length) return;
      if (!confirm("Remover todas as questões importadas localmente (o banco oficial do repositório será mantido)?")) return;
      state.customQuestions = [];
      saveCustomQuestions();
      rebuildQuestionBank();
      showImportFeedback("Lotes locais removidos.", false);
    });

    document.addEventListener("keydown", (ev) => {
      if (!els["import-modal"].classList.contains("hidden")) {
        if (ev.key === "Escape") closeImportModal();
        return;
      }
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (state.view !== "pratica" && state.view !== "prova") return;
      if (!state.currentId) return;

      const key = ev.key.toUpperCase();
      if (LETTERS.includes(key)) {
        selectOption(state.currentId, key);
      } else if (["1", "2", "3", "4", "5"].includes(ev.key)) {
        selectOption(state.currentId, LETTERS[Number(ev.key) - 1]);
      } else if (ev.key === "Enter" && state.view === "pratica") {
        confirmPracticeAnswer();
      } else if (ev.key === "ArrowLeft") {
        stepQuestion(-1);
      } else if (ev.key === "ArrowRight") {
        stepQuestion(1);
      }
    });
  }

  async function init() {
    cacheElements();
    loadStorage();
    bindEvents();

    try {
      const resp = await fetch("./data/questoes.json", { cache: "no-store" });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      state.baseMeta = data.meta || null;
      state.baseQuestions = Array.isArray(data.questoes) ? data.questoes : [];
      rebuildQuestionBank();
    } catch (err) {
      els["loading-banner"].innerHTML = `
        <strong>Não foi possível carregar <code>./data/questoes.json</code></strong> (${err.message}).<br />
        Se você abriu o arquivo diretamente via <code>file://</code>, use um servidor local (<code>python3 -m http.server</code>) ou importe um JSON pelo botão <strong>+ Carregar JSON</strong>.
      `;
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
