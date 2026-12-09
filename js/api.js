/* 文脉提交通道：仅本机浏览器 localStorage（不上传、无共享后端） */
window.WenmaiAPI = (function () {
  const STORAGE_KEY = "wenmai-submissions-v2";
  const MAX_ITEMS = 40;
  const MAX_BODY = 12000;
  const MAX_NAME = 40;

  function loadLocal() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch (e) {
      return [];
    }
  }

  function saveLocal(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, MAX_ITEMS)));
    } catch (e) {
      /* ignore quota */
    }
  }

  function clip(str, n) {
    return String(str || "")
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
      .slice(0, n);
  }

  function sanitizeAi(ai) {
    if (!ai || typeof ai !== "object") return null;
    const scores = ai.scores && typeof ai.scores === "object" ? ai.scores : {};
    const num = function (v) {
      const n = Number(v);
      return Number.isFinite(n) ? Math.max(0, Math.min(10, Math.round(n))) : 0;
    };
    const list = function (v) {
      if (!Array.isArray(v)) return [];
      return v
        .slice(0, 20)
        .map(function (x) {
          return clip(x, 40);
        })
        .filter(Boolean);
    };
    const total = Number(ai.total);
    return {
      chars: Math.max(0, Math.min(MAX_BODY, Number(ai.chars) || 0)),
      scores: {
        A: num(scores.A),
        B: num(scores.B),
        C: num(scores.C),
        D: num(scores.D)
      },
      total: Number.isFinite(total) ? Math.max(0, Math.min(40, Math.round(total))) : 0,
      max: 40,
      level: clip(ai.level, 20),
      quoteHits: list(ai.quoteHits),
      techHits: list(ai.techHits),
      themeHits: list(ai.themeHits),
      feedback: list(ai.feedback).map(function (x) {
        return clip(x, 200);
      }),
      summary: clip(ai.summary, 200)
    };
  }

  function sanitizeItem(raw) {
    if (!raw || typeof raw !== "object") return null;
    return {
      id: clip(raw.id || "s_local_" + Date.now().toString(36), 40),
      student: clip(raw.student || "匿名同学", MAX_NAME),
      promptId: clip(raw.promptId, 20),
      promptTitle: clip(raw.promptTitle, 40),
      promptQuestion: clip(raw.promptQuestion, 200),
      body: clip(raw.body, MAX_BODY),
      ai: sanitizeAi(raw.ai),
      status: raw.status === "reviewed" ? "reviewed" : "pending_teacher",
      createdAt: clip(raw.createdAt || new Date().toISOString(), 40),
      teacher: raw.teacher
        ? {
            comment: clip(raw.teacher.comment, 2000),
            score:
              raw.teacher.score == null
                ? null
                : Math.max(0, Math.min(40, Number(raw.teacher.score) || 0)),
            reviewedAt: clip(raw.teacher.reviewedAt || "", 40)
          }
        : null
    };
  }

  return {
    storageKey: STORAGE_KEY,

    async health() {
      return true;
    },

    async list(status) {
      let items = loadLocal()
        .map(sanitizeItem)
        .filter(Boolean);
      if (status) {
        items = items.filter(function (x) {
          return x.status === status;
        });
      }
      return items;
    },

    async create(payload) {
      const body = clip(payload && payload.body, MAX_BODY);
      if (body.length < 40) {
        throw new Error("body_too_short");
      }
      const item = sanitizeItem({
        id: "s_local_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6),
        student: (payload && payload.student) || "匿名同学",
        promptId: payload && payload.promptId,
        promptTitle: payload && payload.promptTitle,
        promptQuestion: payload && payload.promptQuestion,
        body: body,
        ai: payload && payload.ai,
        status: "pending_teacher",
        createdAt: new Date().toISOString(),
        teacher: null
      });
      const items = loadLocal();
      items.unshift(item);
      saveLocal(items);
      return item;
    },

    async review(id, comment, score) {
      const items = loadLocal();
      const idx = items.findIndex(function (x) {
        return x.id === id;
      });
      if (idx < 0) throw new Error("not_found");
      items[idx].status = "reviewed";
      items[idx].teacher = {
        comment: clip(comment, 2000),
        score: Math.max(0, Math.min(40, Number(score) || 0)),
        reviewedAt: new Date().toISOString()
      };
      const clean = items.map(sanitizeItem).filter(Boolean);
      saveLocal(clean);
      return clean[idx];
    }
  };
})();
