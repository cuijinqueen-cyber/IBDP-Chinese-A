(() => {
  const DATA = window.GATSBY_DATA;
  const STORAGE_KEY = "gatsby-close-reading-tracker-v1";

  const CAT_LABEL = {
    symbol: "象征",
    narrative: "叙事",
    imagery: "意象",
    contrast: "对比",
    irony: "反讽",
    motif: "母题",
    setting: "场景",
    dialogue: "对话",
  };

  const BEAT_LABEL = {
    exposition: "铺垫",
    setting: "场景",
    conflict: "冲突",
    hook: "悬念",
    symbol: "象征",
    "climax-mini": "小高潮",
    spectacle: "场面",
    mystery: "神秘",
    meeting: "相遇",
    foil: "映衬",
    catalogue: "群像",
    performance: "表演",
    backstory: "回叙",
    "plot-engine": "推动",
    rising: "上升",
    turning: "转折",
    peak: "高点",
    "symbol-shift": "象征变奏",
    revelation: "揭示",
    theme: "点题",
    foreshadow: "预示",
    pressure: "加压",
    climax: "高潮",
    catastrophe: "灾变",
    reversal: "逆转",
    suspense: "悬置",
    "false-sight": "误读",
    death: "死亡",
    aftermath: "余波",
    judgment: "评判",
    coda: "尾声",
    close: "收束",
  };

  const DEFAULT_CHECKS = [
    { id: "plot", label: "已梳理本章情节节拍与结构位置" },
    { id: "character", label: "已完成至少两个人物的形象抓手分析" },
    { id: "technique", label: "已标注 2+ 种文学手法及文本证据" },
    { id: "effect", label: "已写出手法对主题/人物/读者的作用" },
  ];

  /** @type {{ chapters: Record<string, { checks: Record<string, boolean>, notes: string, promptNotes: string }> }} */
  let state = loadState();
  let currentChapter = 1;

  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {
      /* ignore */
    }
    return { chapters: {} };
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    renderProgressWidgets();
  }

  function chapterState(id) {
    const key = String(id);
    if (!state.chapters[key]) {
      state.chapters[key] = { checks: {}, notes: "", promptNotes: "" };
    }
    return state.chapters[key];
  }

  function chapterProgress(id) {
    const st = chapterState(id);
    const total = DEFAULT_CHECKS.length;
    const done = DEFAULT_CHECKS.filter((c) => st.checks[c.id]).length;
    return { done, total, ratio: done / total };
  }

  function overallProgress() {
    const ratios = DATA.chapters.map((c) => chapterProgress(c.id).ratio);
    const sum = ratios.reduce((a, b) => a + b, 0);
    return sum / ratios.length;
  }

  function charName(id) {
    return DATA.characters.find((c) => c.id === id)?.name || id;
  }

  function showView(name) {
    $$(".view").forEach((v) => v.classList.toggle("active", v.dataset.view === name));
    $$(".nav-tabs button").forEach((b) =>
      b.classList.toggle("active", b.dataset.view === name)
    );
    if (name === "chapter") renderChapter(currentChapter);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderOverview() {
    const root = $("#view-overview");
    root.innerHTML = `
      <section class="hero" aria-label="作品导语">
        <div class="hero-wave" aria-hidden="true"></div>
        <div class="hero-content">
          <p class="hero-kicker">${DATA.meta.subtitle}</p>
          <h2>${DATA.meta.title}</h2>
          <p>以章节为轴，同步追踪情节推进、人物塑造、文学手法与作用分析——把精读落成可勾选、可批注的训练路径。</p>
          <div class="hero-cta">
            <button type="button" class="btn btn-primary" data-go="chapter">开始第一章精读</button>
            <button type="button" class="btn btn-ghost" data-go="characters">查看人物图谱</button>
          </div>
        </div>
      </section>

      <div class="section-head">
        <div>
          <h3>四大精读维度</h3>
          <p>每一章都按同一框架展开，便于比较与应试迁移。</p>
        </div>
        <div class="progress-summary">总进度 <span id="overall-pct">0%</span></div>
      </div>
      <div class="progress-bar-wrap"><div class="progress-bar" id="overall-bar"></div></div>

      <div class="lens-grid" style="margin-top:1.25rem">
        ${DATA.meta.lenses
          .map(
            (l) => `
          <div class="lens-item">
            <strong>${l.label}</strong>
            <span>${l.desc}</span>
          </div>`
          )
          .join("")}
      </div>

      <div class="section-head">
        <div>
          <h3>情节张力弧线</h3>
          <p>点击节点进入对应章节。柱高表示冲突张力（示意）。</p>
        </div>
      </div>
      <div class="arc-wrap">
        <div class="arc-track" id="arc-track"></div>
      </div>

      <div class="section-head">
        <div>
          <h3>章节目录</h3>
          <p>圆点表示精读勾选完成度。</p>
        </div>
      </div>
      <div class="chapter-list" id="chapter-list"></div>

      <p class="footer-note">作品：${DATA.meta.authorZh}（${DATA.meta.author}）· ${DATA.meta.year}　｜　笔记保存在本机浏览器</p>
    `;

    const track = $("#arc-track", root);
    track.innerHTML = DATA.plotArc
      .map((n) => {
        const h = 28 + n.tension * 12;
        return `
        <button type="button" class="arc-node" data-ch="${n.ch}" title="第${n.ch}章">
          <div class="arc-bar" style="height:${h}px"></div>
          <div class="arc-label"><b>Ch.${n.ch}</b>${n.label}<br><span class="phase-tag">${n.phase}</span></div>
        </button>`;
      })
      .join("");

    const list = $("#chapter-list", root);
    list.innerHTML = DATA.chapters
      .map((ch) => {
        const { ratio } = chapterProgress(ch.id);
        const pip =
          ratio === 1 ? "done" : ratio > 0 ? "partial" : "";
        return `
        <button type="button" class="chapter-row" data-ch="${ch.id}">
          <span class="chapter-num">${String(ch.id).padStart(2, "0")}</span>
          <span>
            <h4>${ch.title}　${ch.subtitle}</h4>
            <p><span class="phase-tag">${ch.phase}</span>　${ch.plot.summary.slice(0, 42)}…</p>
          </span>
          <span class="progress-pip ${pip}" title="完成度 ${Math.round(ratio * 100)}%"></span>
        </button>`;
      })
      .join("");

    root.querySelectorAll("[data-go]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.go === "chapter") {
          currentChapter = 1;
          showView("chapter");
        } else {
          showView(btn.dataset.go);
        }
      });
    });

    root.querySelectorAll("[data-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentChapter = Number(btn.dataset.ch);
        showView("chapter");
      });
    });

    renderProgressWidgets();
  }

  function renderCharacters() {
    const root = $("#view-characters");
    root.innerHTML = `
      <div class="section-head">
        <div>
          <h3>人物形象图谱</h3>
          <p>抓住性格关键词、命运弧线与作者的塑造手法，再回章节找证据。</p>
        </div>
      </div>
      <div class="char-grid">
        ${DATA.characters
          .map(
            (c) => `
          <article class="char-card" style="--accent:${c.color}">
            <h4>${c.name}</h4>
            <div class="en">${c.nameEn}</div>
            <div class="role">${c.role}</div>
            <ul class="trait-list">${c.traits.map((t) => `<li>${t}</li>`).join("")}</ul>
            <span class="label">形象弧线</span>
            <p class="arc">${c.arc}</p>
            <span class="label">塑造手法</span>
            <p class="methods">${c.methods}</p>
            ${
              c.quotes.length
                ? `<span class="label">抓手句</span>${c.quotes
                    .map((q) => `<p class="methods">「${q}」</p>`)
                    .join("")}`
                : ""
            }
          </article>`
          )
          .join("")}
      </div>
    `;
  }

  function renderTechniques() {
    const root = $("#view-techniques");
    root.innerHTML = `
      <div class="section-head">
        <div>
          <h3>文学手法索引</h3>
          <p>先辨认手法类型，再在章节精读中落到「文本 → 分析 → 作用」三段式。</p>
        </div>
      </div>
      <div class="tech-grid">
        ${DATA.techniqueIndex
          .map(
            (t) => `
          <div class="tech-item">
            <h4>${t.name}</h4>
            <ul>${t.examples.map((e) => `<li>${e}</li>`).join("")}</ul>
          </div>`
          )
          .join("")}
      </div>
      <div class="section-head">
        <div>
          <h3>作用分析提醒</h3>
          <p>写「作用」时，尽量回答：对人物形象？对情节节奏？对主题？对读者情感？</p>
        </div>
      </div>
      <div class="panel">
        <div class="effect-row">
          <div class="effect-box">
            <span class="lbl">忌</span>
            <p>只点名手法，或空说「突出主题」「增强感染力」。</p>
          </div>
          <div class="effect-box">
            <span class="lbl">宜</span>
            <p>说明该细节如何改变我们对某人/某事的理解，并链到美国梦、阶级、时间等母题。</p>
          </div>
        </div>
      </div>
    `;
  }

  function renderChapter(id) {
    const ch = DATA.chapters.find((c) => c.id === id) || DATA.chapters[0];
    currentChapter = ch.id;
    const st = chapterState(ch.id);
    const root = $("#view-chapter");

    root.innerHTML = `
      <div class="chapter-nav">
        ${DATA.chapters
          .map(
            (c) =>
              `<button type="button" class="chip ${c.id === ch.id ? "active" : ""}" data-ch="${c.id}">第${c.id}章</button>`
          )
          .join("")}
      </div>

      <header class="detail-hero">
        <div class="meta-row">
          <span class="phase-tag">${ch.phase}</span>
          <span class="progress-summary" id="ch-progress-label"></span>
        </div>
        <h2>${ch.title}</h2>
        <p class="sub">${ch.subtitle}</p>
      </header>

      <div class="panel-grid">
        <section class="panel" id="panel-plot">
          <h3><span class="dot"></span>情节发展</h3>
          <p class="lead">${ch.plot.summary}</p>
          <ul class="beat-list">
            ${ch.plot.beats
              .map(
                (b) => `
              <li>
                <span class="beat-type">${BEAT_LABEL[b.type] || b.type}</span>
                <span>${b.text}</span>
              </li>`
              )
              .join("")}
          </ul>
          <p class="structure-note"><strong>结构提示：</strong>${ch.plot.structureNote}</p>
        </section>

        <section class="panel" id="panel-character">
          <h3><span class="dot"></span>人物形象分析</h3>
          <div class="char-focus">
            ${ch.characters
              .map(
                (cf) => `
              <div class="char-focus-item">
                <strong>${charName(cf.id)}</strong>
                <div>${cf.focus}</div>
                <p class="evidence">${cf.evidence}</p>
              </div>`
              )
              .join("")}
          </div>
        </section>

        <section class="panel" id="panel-technique">
          <h3><span class="dot"></span>文学手法 × 作用分析</h3>
          <div class="tech-stack">
            ${ch.techniques
              .map(
                (t) => `
              <article class="tech-card">
                <header>
                  <h4>${t.name}</h4>
                  <span class="cat-badge">${CAT_LABEL[t.category] || t.category}</span>
                </header>
                <blockquote class="quote">「${t.quote}」</blockquote>
                <div class="effect-row">
                  <div class="effect-box">
                    <span class="lbl">手法分析</span>
                    <p>${t.analysis}</p>
                  </div>
                  <div class="effect-box">
                    <span class="lbl">作用</span>
                    <p>${t.effect}</p>
                  </div>
                </div>
              </article>`
              )
              .join("")}
          </div>
        </section>

        <section class="panel" id="panel-tracker">
          <h3><span class="dot"></span>我的精读追踪</h3>
          <p class="lead">勾选完成项并写下你的批注；数据仅保存在本机。</p>
          <div class="tracker-box">
            <ul class="checklist" id="check-list">
              ${DEFAULT_CHECKS.map(
                (c) => `
                <li>
                  <input type="checkbox" id="chk-${c.id}" data-check="${c.id}" ${
                  st.checks[c.id] ? "checked" : ""
                } />
                  <label for="chk-${c.id}">${c.label}</label>
                </li>`
              ).join("")}
            </ul>
            <label for="notes-field">章节批注</label>
            <textarea class="notes" id="notes-field" placeholder="写下你的疑问、反驳尼克的地方、可考的比较点……">${escapeHtml(
              st.notes
            )}</textarea>
            <label>思考题</label>
            <ol class="prompt-list">
              ${ch.prompts.map((p) => `<li>${p}</li>`).join("")}
            </ol>
            <label for="prompt-notes">思考题札记</label>
            <textarea class="notes" id="prompt-notes" placeholder="任选一题作答……">${escapeHtml(
              st.promptNotes
            )}</textarea>
          </div>
          <div class="detail-actions">
            <button type="button" class="btn btn-teal btn-small" id="btn-prev" ${
              ch.id <= 1 ? "disabled" : ""
            }>上一章</button>
            <button type="button" class="btn btn-primary btn-small" id="btn-next" ${
              ch.id >= 9 ? "disabled" : ""
            }>下一章</button>
            <button type="button" class="btn btn-small" id="btn-export" style="border:1px solid var(--line);background:transparent">导出本章笔记</button>
          </div>
        </section>
      </div>
    `;

    root.querySelectorAll(".chip[data-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentChapter = Number(btn.dataset.ch);
        renderChapter(currentChapter);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    $$("#check-list input", root).forEach((input) => {
      input.addEventListener("change", () => {
        chapterState(ch.id).checks[input.dataset.check] = input.checked;
        saveState();
        updateChapterProgressLabel(ch.id);
      });
    });

    $("#notes-field", root).addEventListener("input", (e) => {
      chapterState(ch.id).notes = e.target.value;
      saveState();
    });
    $("#prompt-notes", root).addEventListener("input", (e) => {
      chapterState(ch.id).promptNotes = e.target.value;
      saveState();
    });

    $("#btn-prev", root)?.addEventListener("click", () => {
      if (ch.id > 1) {
        currentChapter = ch.id - 1;
        renderChapter(currentChapter);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
    $("#btn-next", root)?.addEventListener("click", () => {
      if (ch.id < 9) {
        currentChapter = ch.id + 1;
        renderChapter(currentChapter);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
    $("#btn-export", root)?.addEventListener("click", () => exportChapterNotes(ch));

    updateChapterProgressLabel(ch.id);
    $$(".arc-node").forEach((n) =>
      n.classList.toggle("active", Number(n.dataset.ch) === ch.id)
    );
  }

  function updateChapterProgressLabel(id) {
    const { done, total, ratio } = chapterProgress(id);
    const el = $("#ch-progress-label");
    if (el) el.textContent = `精读勾选 ${done}/${total}（${Math.round(ratio * 100)}%）`;
    renderProgressWidgets();
  }

  function renderProgressWidgets() {
    const pct = Math.round(overallProgress() * 100);
    const bar = $("#overall-bar");
    const label = $("#overall-pct");
    if (bar) bar.style.width = `${pct}%`;
    if (label) label.textContent = `${pct}%`;

    // refresh chapter list pips if overview is mounted
    const list = $("#chapter-list");
    if (list) {
      DATA.chapters.forEach((ch) => {
        const row = list.querySelector(`[data-ch="${ch.id}"] .progress-pip`);
        if (!row) return;
        const { ratio } = chapterProgress(ch.id);
        row.className =
          "progress-pip " + (ratio === 1 ? "done" : ratio > 0 ? "partial" : "");
        row.title = `完成度 ${Math.round(ratio * 100)}%`;
      });
    }
  }

  function exportChapterNotes(ch) {
    const st = chapterState(ch.id);
    const checks = DEFAULT_CHECKS.map(
      (c) => `- [${st.checks[c.id] ? "x" : " "}] ${c.label}`
    ).join("\n");
    const text = `# ${ch.title} ${ch.subtitle}\n\n## 勾选\n${checks}\n\n## 批注\n${
      st.notes || "（空）"
    }\n\n## 思考题札记\n${st.promptNotes || "（空）"}\n`;
    const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `盖茨比-第${ch.id}章-精读笔记.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function initNav() {
    $$(".nav-tabs button").forEach((btn) => {
      btn.addEventListener("click", () => showView(btn.dataset.view));
    });
  }

  function init() {
    initNav();
    renderOverview();
    renderCharacters();
    renderTechniques();
    showView("overview");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
