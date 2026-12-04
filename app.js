const DEFAULT_QUESTIONS = [
  { text: "Which keyword defines a function in Python?", category: "Python", difficulty: "Easy", options: { A: "func", B: "def", C: "function", D: "lambda" }, answer: "B", explanation: "In Python, functions are defined using the 'def' keyword." },
  { text: "What does len([1, 2, 3]) return?", category: "Python", difficulty: "Easy", options: { A: "2", B: "3", C: "4", D: "Error" }, answer: "B", explanation: "The len() function returns the number of items in a list (3)." },
  { text: "Which data type is immutable in Python?", category: "Python", difficulty: "Medium", options: { A: "list", B: "dict", C: "tuple", D: "set" }, answer: "C", explanation: "Tuples are immutable sequences in Python." },
  { text: "Which function prints text to the console?", category: "Python", difficulty: "Easy", options: { A: "show()", B: "print()", C: "echo()", D: "write()" }, answer: "B", explanation: "print() outputs text and objects to the console." },
  { text: "Which symbol starts a comment in Python?", category: "Python", difficulty: "Easy", options: { A: "//", B: "/*", C: "#", D: "--" }, answer: "C", explanation: "Python uses the hash sign (#) for comments." },
  { text: "What does range(3) produce?", category: "Python", difficulty: "Medium", options: { A: "1, 2, 3", B: "0, 1, 2", C: "0, 1, 2, 3", D: "1, 2" }, answer: "B", explanation: "range(3) produces 0, 1, and 2." },
  { text: "Which method adds an item to the end of a list?", category: "Python", difficulty: "Easy", options: { A: "add()", B: "append()", C: "insert_end()", D: "push()" }, answer: "B", explanation: "append() adds an item to the end of a list." },
  { text: "What is the result of 10 + 5 * 2?", category: "Python", difficulty: "Easy", options: { A: "30", B: "20", C: "25", D: "15" }, answer: "B", explanation: "Multiplication takes precedence: 5*2=10, 10+10=20." },
  { text: "Which keyword is used to handle errors?", category: "Python", difficulty: "Medium", options: { A: "catch", B: "except", C: "error", D: "handle" }, answer: "B", explanation: "except is used in try/except blocks to catch exceptions." },
  { text: "What does input() always return?", category: "Python", difficulty: "Medium", options: { A: "An int", B: "A float", C: "A string", D: "A list" }, answer: "C", explanation: "input() always returns user input as a string." },
  { text: "What is the capital of Egypt?", category: "General", difficulty: "Easy", options: { A: "Alexandria", B: "Cairo", C: "Giza", D: "Luxor" }, answer: "B", explanation: "Cairo is the capital of Egypt." },
  { text: "How many days are in a leap year?", category: "General", difficulty: "Easy", options: { A: "365", B: "364", C: "366", D: "367" }, answer: "C", explanation: "A leap year has 366 days." },
  { text: "Which company created Windows?", category: "General", difficulty: "Easy", options: { A: "Apple", B: "Google", C: "Microsoft", D: "IBM" }, answer: "C", explanation: "Microsoft created the Windows OS." },
  { text: "What is the largest planet in our solar system?", category: "General", difficulty: "Easy", options: { A: "Earth", B: "Saturn", C: "Jupiter", D: "Neptune" }, answer: "C", explanation: "Jupiter is the largest planet." },
  { text: "What does CPU stand for?", category: "General", difficulty: "Easy", options: { A: "Central Processing Unit", B: "Computer Power Unit", C: "Core Program Utility", D: "Central Program Update" }, answer: "A", explanation: "CPU stands for Central Processing Unit." },
  { text: "Which HTML tag defines an internal style sheet?", category: "Web Dev", difficulty: "Easy", options: { A: "<script>", B: "<css>", C: "<style>", D: "<design>" }, answer: "C", explanation: "The <style> tag defines internal CSS." },
  { text: "What does CSS stand for?", category: "Web Dev", difficulty: "Easy", options: { A: "Computer Style Sheets", B: "Cascading Style Sheets", C: "Creative Styling System", D: "Colorful Style Syntax" }, answer: "B", explanation: "CSS stands for Cascading Style Sheets." },
  { text: "Which element embeds JavaScript in HTML?", category: "Web Dev", difficulty: "Easy", options: { A: "<javascript>", B: "<js>", C: "<script>", D: "<code>" }, answer: "C", explanation: "The <script> tag is used for JavaScript." }
];

const DEFAULT_SCORES = [
  { name: "Ahmed Soliman", score: 14, total: 15, date: "2026-11-28" },
  { name: "Ahmed", score: 4, total: 5, date: "2026-11-28" },
  { name: "Ahmed Soliman 1", score: 2, total: 3, date: "2026-11-28" },
  { name: "erf", score: 1, total: 1, date: "2026-11-28" }
];

class SoundFX {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  _getCtx() {
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  tone(freq, duration = 0.12, type = "sine", gainVal = 0.12, delay = 0) {
    if (!this.enabled) return;
    const ctx = this._getCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
    gain.gain.setValueAtTime(gainVal, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration);
  }

  playCorrect() {
    this.tone(523.25, 0.1, "triangle", 0.14, 0);
    this.tone(659.25, 0.14, "triangle", 0.14, 0.08);
  }

  playWrong() {
    this.tone(220, 0.15, "sawtooth", 0.09, 0);
    this.tone(175, 0.2, "sawtooth", 0.09, 0.1);
  }

  playFinish() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, 0.18, "triangle", 0.13, i * 0.09));
  }

  playTick() {
    this.tone(880, 0.04, "sine", 0.05, 0);
  }
}

class Question {
  constructor({ text, category = "General", difficulty = "Medium", options, answer, explanation = "" }) {
    this.text = text;
    this.category = category;
    this.difficulty = difficulty;
    this.options = { ...options };
    this.correctKey = String(answer).trim().toUpperCase();
    this.explanation = explanation;
    this.shuffled = {};
    this.correctShuffled = null;
    this.shuffleOptions();
  }

  shuffleOptions() {
    const entries = Object.entries(this.options);
    for (let i = entries.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [entries[i], entries[j]] = [entries[j], entries[i]];
    }
    const keys = ["A", "B", "C", "D"];
    this.shuffled = {};
    entries.forEach(([origKey, val], idx) => {
      const newKey = keys[idx];
      this.shuffled[newKey] = val;
      if (origKey.toUpperCase() === this.correctKey) {
        this.correctShuffled = newKey;
      }
    });
  }

  check(ans) {
    return String(ans).trim().toUpperCase() === this.correctShuffled;
  }

  getCorrectText() {
    return this.shuffled[this.correctShuffled] || "";
  }
}

class DataManager {
  constructor() {
    this.Q_KEY = "quiz_master_questions_v1";
    this.S_KEY = "quiz_master_scores_v1";
    this.questions = [];
    this.scores = [];
  }

  async init() {
    const hadLocalQ = !!localStorage.getItem(this.Q_KEY);
    const hadLocalS = !!localStorage.getItem(this.S_KEY);
    this.questions = this._loadLocal(this.Q_KEY, DEFAULT_QUESTIONS);
    this.scores = this._loadLocal(this.S_KEY, DEFAULT_SCORES);

    if (window.location.protocol.startsWith("http") && (!hadLocalQ || !hadLocalS)) {
      try {
        const [qRes, sRes] = await Promise.allSettled([
          fetch("questions.json"),
          fetch("scores.json")
        ]);
        if (!hadLocalQ && qRes.status === "fulfilled" && qRes.value.ok) {
          const data = await qRes.value.json();
          if (Array.isArray(data) && data.length) {
            this.questions = data;
            this._saveLocal(this.Q_KEY, this.questions);
          }
        }
        if (!hadLocalS && sRes.status === "fulfilled" && sRes.value.ok) {
          const data = await sRes.value.json();
          if (Array.isArray(data) && data.length) {
            this.scores = data;
            this._saveLocal(this.S_KEY, this.scores);
          }
        }
      } catch (_) {}
    }
  }

  _loadLocal(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (_) {}
    const copy = JSON.parse(JSON.stringify(fallback));
    this._saveLocal(key, copy);
    return copy;
  }

  _saveLocal(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (_) {}
  }

  getQuestionInstances(category = "All", difficulty = "All") {
    return this.questions
      .filter(q => (category === "All" || q.category === category) && (difficulty === "All" || q.difficulty === difficulty))
      .map(q => new Question(q));
  }

  getCategories() {
    return ["All", ...new Set(this.questions.map(q => q.category || "General")).values()].sort((a, b) =>
      a === "All" ? -1 : b === "All" ? 1 : a.localeCompare(b)
    );
  }

  addQuestion(qObj) {
    this.questions.push(qObj);
    this._saveLocal(this.Q_KEY, this.questions);
  }

  saveScore(entry) {
    this.scores.push(entry);
    this._saveLocal(this.S_KEY, this.scores);
  }

  resetAll() {
    this.questions = JSON.parse(JSON.stringify(DEFAULT_QUESTIONS));
    this.scores = JSON.parse(JSON.stringify(DEFAULT_SCORES));
    this._saveLocal(this.Q_KEY, this.questions);
    this._saveLocal(this.S_KEY, this.scores);
  }

  exportJSON(filename, data) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }
}
class LeaderboardManager {
  constructor(dataManager) {
    this.dm = dataManager;
  }

  getTop(limit = 5) {
    return [...this.dm.scores]
      .sort((a, b) => {
        const pctA = a.total > 0 ? a.score / a.total : 0;
        const pctB = b.total > 0 ? b.score / b.total : 0;
        return pctB - pctA || b.score - a.score;
      })
      .slice(0, limit);
  }

  record(name, score, total) {
    const today = new Date().toISOString().slice(0, 10);
    this.dm.saveScore({ name: name || "Player", score, total, date: today });
  }
}

class QuizEngine {
  constructor(playerName, questions, timePerQuestion = 20) {
    this.playerName = playerName || "Player";
    this.questions = this._shuffleArray(questions);
    this.timePerQuestion = timePerQuestion;
    this.index = 0;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.history = [];
    this.answered = false;
  }

  _shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  get total() {
    return this.questions.length;
  }

  get currentQuestion() {
    return this.questions[this.index] || null;
  }

  submitAnswer(selectedKey) {
    if (this.answered) return null;
    this.answered = true;
    const q = this.currentQuestion;
    const isTimeout = selectedKey === null;
    const isCorrect = !isTimeout && q.check(selectedKey);

    let gained = 0;
    if (isCorrect) {
      this.streak += 1;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      const bonus = this.streak >= 3 ? 1 : 0;
      gained = 1 + bonus;
      this.score += gained;
    } else {
      this.streak = 0;
    }

    const record = {
      question: q.text,
      category: q.category,
      difficulty: q.difficulty,
      selectedKey,
      selectedText: selectedKey ? q.shuffled[selectedKey] : "Timed Out",
      correctKey: q.correctShuffled,
      correctText: q.getCorrectText(),
      isCorrect,
      isTimeout,
      gained,
      explanation: q.explanation
    };
    this.history.push(record);
    return record;
  }

  next() {
    this.index += 1;
    this.answered = false;
    return this.index < this.total;
  }

  getSummary() {
    const pct = this.total > 0 ? Math.round((this.score / this.total) * 1000) / 10 : 0;
    return {
      playerName: this.playerName,
      score: this.score,
      total: this.total,
      percent: pct,
      bestStreak: this.bestStreak,
      history: this.history
    };
  }
}
class UIController {
  constructor() {
    this.dm = new DataManager();
    this.lb = new LeaderboardManager(this.dm);
    this.sfx = new SoundFX();
    this.engine = null;
    this.timerId = null;
    this.timeLeft = 20;
    this.$ = id => document.getElementById(id);
  }

  async init() {
    await this.dm.init();
    this._bindEvents();
    this.refreshFilters();
    this.renderLeaderboards();
  }

  _bindEvents() {
    this.$("start-btn").onclick = () => this.startQuiz();
    this.$("next-btn").onclick = () => this.advanceQuiz();
    this.$("retry-btn").onclick = () => this.startQuiz();
    this.$("home-btn").onclick = () => this.showScreen("home");
    this.$("brand-btn").onclick = () => { this._clearTimer(); this.showScreen("home"); };
    this.$("filter-category").onchange = () => this.updateAvailableCount();
    this.$("filter-difficulty").onchange = () => this.updateAvailableCount();
    this.$("sound-toggle").onclick = () => this.toggleSound();
    this.$("export-btn").onclick = () => this.dm.exportJSON("questions.json", this.dm.questions);
    this.$("export-scores-btn").onclick = () => this.dm.exportJSON("scores.json", this.dm.scores);
    this.$("reset-data-btn").onclick = () => { this.dm.resetAll(); this.refreshFilters(); this.renderLeaderboards(); };
    this.$("open-add-btn").onclick = () => this.$("add-modal").classList.remove("hidden");
    this.$("close-add-btn").onclick = () => this.$("add-modal").classList.add("hidden");
    this.$("open-lb-btn").onclick = () => { this.renderLeaderboards(); this.$("lb-modal").classList.remove("hidden"); };
    this.$("close-lb-btn").onclick = () => this.$("lb-modal").classList.add("hidden");
    this.$("add-form").onsubmit = e => this.handleAddQuestion(e);

    document.addEventListener("keydown", e => {
      if (this.$("quiz-screen").classList.contains("hidden")) return;
      const keyMap = { a: "A", b: "B", c: "C", d: "D", "1": "A", "2": "B", "3": "C", "4": "D" };
      const mapped = keyMap[e.key.toLowerCase()];
      if (mapped && !this.engine?.answered) this.handleAnswer(mapped);
      else if (e.key === "Enter" && this.engine?.answered) this.advanceQuiz();
    });
  }

  toggleSound() {
    this.sfx.enabled = !this.sfx.enabled;
    this.$("sound-icon").textContent = this.sfx.enabled ? "🔊" : "🔇";
    this.$("sound-label").textContent = this.sfx.enabled ? "Sound On" : "Muted";
  }

  showScreen(name) {
    ["home", "quiz", "result"].forEach(s => this.$(`${s}-screen`).classList.toggle("hidden", s !== name));
  }

  refreshFilters() {
    const sel = this.$("filter-category");
    const prev = sel.value || "All";
    sel.innerHTML = this.dm.getCategories().map(c => `<option value="${this._esc(c)}">${c === "All" ? "All Categories" : this._esc(c)}</option>`).join("");
    if ([...sel.options].some(o => o.value === prev)) sel.value = prev;
    this.updateAvailableCount();
  }

  updateAvailableCount() {
    const pool = this.dm.getQuestionInstances(this.$("filter-category").value, this.$("filter-difficulty").value);
    this.$("available-count").textContent = `${pool.length} question${pool.length === 1 ? "" : "s"} match current filters`;
    this.$("start-btn").disabled = pool.length === 0;
    this.$("start-btn").classList.toggle("opacity-50", pool.length === 0);
  }

  startQuiz() {
    const pool = this.dm.getQuestionInstances(this.$("filter-category").value, this.$("filter-difficulty").value);
    if (!pool.length) return;
    const count = parseInt(this.$("question-count").value, 10) || 10;
    const name = this.$("player-name").value.trim() || "Player";
    this.engine = new QuizEngine(name, pool.sort(() => Math.random() - 0.5).slice(0, count));
    this.showScreen("quiz");
    this.renderQuestion();
  }

  renderQuestion() {
    this._clearTimer();
    const q = this.engine.currentQuestion;
    this.$("q-progress").textContent = `Q ${this.engine.index + 1}/${this.engine.total}`;
    this.$("q-category").textContent = q.category;
    this.$("q-difficulty").textContent = q.difficulty;
    this.$("q-score").textContent = `Score: ${this.engine.score}`;
    this.$("q-streak").classList.toggle("hidden", this.engine.streak < 2);
    this.$("q-streak").textContent = `🔥 ${this.engine.streak}x`;
    this.$("question-text").textContent = q.text;
    this.$("feedback-box").classList.add("hidden");
    this.$("next-btn").classList.add("hidden");
    this.$("options-container").innerHTML = ["A", "B", "C", "D"].map(k =>
      `<button type="button" data-key="${k}" class="option-btn rounded-2xl p-4 text-left flex items-start gap-3">
        <span class="w-7 h-7 shrink-0 rounded-lg bg-white/10 font-mono text-xs font-bold flex items-center justify-center">${k}</span>
        <span class="text-sm leading-snug pt-0.5">${this._esc(q.shuffled[k])}</span>
      </button>`).join("");
    this.$("options-container").querySelectorAll("button").forEach(btn => {
      btn.onclick = () => this.handleAnswer(btn.dataset.key);
    });
    this._startTimer();
  }

  _startTimer() {
    this.timeLeft = this.engine.timePerQuestion;
    this._updateTimerUI();
    this.timerId = setInterval(() => {
      this.timeLeft -= 1;
      this._updateTimerUI();
      if (this.timeLeft <= 5 && this.timeLeft > 0) this.sfx.playTick();
      if (this.timeLeft <= 0) this.handleAnswer(null);
    }, 1000);
  }

  _updateTimerUI() {
    const pct = Math.max(0, (this.timeLeft / this.engine.timePerQuestion) * 100);
    const bar = this.$("timer-bar");
    this.$("timer-text").textContent = `${this.timeLeft}s`;
    bar.style.width = `${pct}%`;
    bar.className = `h-full rounded-full transition-all duration-300 ${
      pct > 50 ? "bg-gradient-to-r from-emerald-400 to-cyan-400" : pct > 25 ? "bg-amber-400" : "bg-rose-500"
    }`;
  }

  _clearTimer() {
    if (this.timerId) { clearInterval(this.timerId); this.timerId = null; }
  }
  handleAnswer(key) {
    this._clearTimer();
    const res = this.engine.submitAnswer(key);
    if (!res) return;

    this.$("options-container").querySelectorAll("button").forEach(btn => {
      btn.disabled = true;
      if (btn.dataset.key === res.correctKey) btn.classList.add("correct");
      else if (btn.dataset.key === key && !res.isCorrect) btn.classList.add("wrong");
    });

    res.isCorrect ? this.sfx.playCorrect() : this.sfx.playWrong();
    this.$("q-score").textContent = `Score: ${this.engine.score}`;
    this.$("q-streak").classList.toggle("hidden", this.engine.streak < 2);
    this.$("q-streak").textContent = `🔥 ${this.engine.streak}x`;

    const box = this.$("feedback-box");
    box.className = `rounded-2xl p-4 border text-sm space-y-1 ${
      res.isCorrect ? "bg-emerald-500/10 border-emerald-400/30 text-emerald-200" : "bg-rose-500/10 border-rose-400/30 text-rose-200"
    }`;
    this.$("feedback-status").textContent = res.isCorrect
      ? `✅ Correct! (+${res.gained}${res.gained > 1 ? " Streak Bonus!" : ""})`
      : `${res.isTimeout ? "⏱ Time's up!" : "❌ Incorrect."} Answer: ${res.correctKey}) ${res.correctText}`;
    this.$("feedback-exp").textContent = res.explanation || "";
    this.$("next-btn").textContent = this.engine.index + 1 < this.engine.total ? "Next Question →" : "See Results →";
    this.$("next-btn").classList.remove("hidden");
  }

  advanceQuiz() {
    if (this.engine.next()) this.renderQuestion();
    else this.finishQuiz();
  }

  finishQuiz() {
    this.sfx.playFinish();
    const s = this.engine.getSummary();
    this.lb.record(s.playerName, s.score, s.total);
    this.renderLeaderboards();
    this.$("result-title").textContent = `Great effort, ${s.playerName}!`;
    this.$("result-score").textContent = `${s.score}/${s.total}`;
    this.$("result-percent").textContent = `(${s.percent}%)`;
    this.$("result-badge").textContent = s.percent >= 80 ? "🏆 MASTER TIER" : s.percent >= 50 ? "⚡ SOLID RUN" : "📚 KEEP PRACTICING";
    this.$("review-list").innerHTML = s.history.map((h, i) => `
      <div class="rounded-2xl p-4 border ${h.isCorrect ? "border-emerald-500/25 bg-emerald-500/5" : "border-rose-500/25 bg-rose-500/5"} text-xs space-y-1">
        <div class="flex justify-between font-bold">
          <span>${i + 1}. ${this._esc(h.question)}</span>
          <span>${h.isCorrect ? "✅" : "❌"}</span>
        </div>
        <p class="text-slate-400">Your answer: <span class="${h.isCorrect ? "text-emerald-300" : "text-rose-300"}">${this._esc(h.selectedText)}</span>${!h.isCorrect ? ` • Correct: <span class="text-emerald-300">${this._esc(h.correctText)}</span>` : ""}</p>
        ${h.explanation ? `<p class="text-slate-400 italic">💡 ${this._esc(h.explanation)}</p>` : ""}
      </div>`).join("");
    this.showScreen("result");
  }

  handleAddQuestion(e) {
    e.preventDefault();
    this.dm.addQuestion({
      text: this.$("new-text").value.trim(),
      category: this.$("new-cat").value.trim() || "General",
      difficulty: this.$("new-diff").value,
      options: {
        A: this.$("new-opt-a").value.trim(),
        B: this.$("new-opt-b").value.trim(),
        C: this.$("new-opt-c").value.trim(),
        D: this.$("new-opt-d").value.trim()
      },
      answer: this.$("new-ans").value,
      explanation: this.$("new-exp").value.trim()
    });
    e.target.reset();
    this.$("add-modal").classList.add("hidden");
    this.refreshFilters();
  }

  renderLeaderboards() {
    const buildHTML = items => items.map((s, idx) => {
      const pct = s.total > 0 ? Math.round((s.score / s.total) * 1000) / 10 : 0;
      const medal = idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `#${idx + 1}`;
      return `<div class="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 border border-white/5 text-xs">
        <div class="flex items-center gap-2 truncate"><span>${medal}</span><span class="font-semibold truncate">${this._esc(s.name)}</span></div>
        <div class="font-mono text-cyan-300 shrink-0">${s.score}/${s.total} <span class="text-slate-400">(${pct}%)</span></div>
      </div>`;
    }).join("") || `<p class="text-xs text-slate-400">No scores recorded yet.</p>`;

    this.$("home-leaderboard").innerHTML = buildHTML(this.lb.getTop(5));
    this.$("modal-leaderboard").innerHTML = buildHTML(this.lb.getTop(15));
  }

  _esc(str) {
    return String(str).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }
}

document.addEventListener("DOMContentLoaded", () => new UIController().init());

