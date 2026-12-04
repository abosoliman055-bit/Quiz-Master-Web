import json
import random
from datetime import date

QUESTIONS_FILE = "questions.json"
SCORES_FILE = "scores.json"

class Question:
    def __init__(self, text, category, difficulty, options, answer, explanation=""):
        self.text = text
        self.category = category
        self.difficulty = difficulty
        self.options = options
        self.correct_key = answer.upper()
        self.explanation = explanation
        
        items = list(options.items())
        random.shuffle(items)
        self.shuffled = {}
        self.correct_shuffled = None
        for i, (k, v) in enumerate(items):
            nk = ["A", "B", "C", "D"][i]
            self.shuffled[nk] = v
            if k == self.correct_key:
                self.correct_shuffled = nk

    def check(self, ans):
        return ans.strip().upper() == self.correct_shuffled

class LeaderboardManager:
    def __init__(self, filename=SCORES_FILE):
        self.filename = filename

    def load(self):
        try:
            with open(self.filename, "r", encoding="utf-8") as f:
                return json.load(f)
        except:
            return [{"name": "Ahmed Soliman", "score": 14, "total": 15, "date": "2026-11-28"}]

    def save(self, scores):
        with open(self.filename, "w", encoding="utf-8") as f:
            json.dump(scores, f, indent=2)

    def add(self, name, score, total):
        scores = self.load()
        scores.append({"name": name, "score": score, "total": total, "date": str(date.today())})
        self.save(scores)

    def show(self):
        scores = sorted(self.load(), key=lambda s: (s["score"] / s["total"] if s["total"] > 0 else 0, s["score"]), reverse=True)[:5]
        print("\n===== LEADERBOARD (TOP 5) =====")
        for i, s in enumerate(scores, 1):
            pct = round((s["score"] / s["total"]) * 100, 1) if s["total"] > 0 else 0
            print(f"{i}. {s['name']:<15} {s['score']}/{s['total']} ({pct}%)   [{s['date']}]")

class QuizEngine:
    def __init__(self, name, questions):
        self.name = name
        self.questions = questions
        self.score = 0
        self.streak = 0

    def play(self):
        total = len(self.questions)
        for i, q in enumerate(self.questions, 1):
            print(f"\n--- Q{i}/{total} [{q.category} - {q.difficulty}] ---")
            print(q.text)
            if self.streak > 1:
                print(f"🔥 Streak: {self.streak}x!")
            for k in ("A", "B", "C", "D"):
                print(f"  {k}) {q.shuffled[k]}")
            
            while True:
                ans = input("Your answer (A/B/C/D): ").strip().upper()
                if ans in ("A", "B", "C", "D"):
                    break
            
            if q.check(ans):
                self.streak += 1
                bonus = 1 if self.streak >= 3 else 0
                gained = 1 + bonus
                self.score += gained
                print(f"✅ Correct! (+{gained})")
            else:
                self.streak = 0
                print(f"❌ Wrong. Correct: {q.correct_shuffled}) {q.shuffled[q.correct_shuffled]}")
            if q.explanation:
                print(f"💡 {q.explanation}")

        pct = round((self.score / total) * 100, 1) if total > 0 else 0
        print(f"\n=== Finished! {self.name}: {self.score}/{total} ({pct}%) ===")

class QuestionManager:
    def __init__(self, filename=QUESTIONS_FILE):
        self.filename = filename

    def load(self):
        try:
            with open(self.filename, "r", encoding="utf-8") as f:
                return [Question(q["text"], q.get("category", "General"), q.get("difficulty", "Medium"), q["options"], q["answer"], q.get("explanation", "")) for q in json.load(f)]
        except:
            return []

    def add(self):
        print("\n--- Add Question ---")
        text = input("Text: ").strip()
        if not text: return
        cat = input("Category: ").strip() or "General"
        diff = input("Difficulty (Easy/Medium/Hard): ").strip().capitalize() or "Medium"
        opts = {k: input(f"Option {k}: ").strip() for k in ("A", "B", "C", "D")}
        ans = input("Answer (A/B/C/D): ").strip().upper()
        exp = input("Explanation: ").strip()
        try:
            with open(self.filename, "r", encoding="utf-8") as f:
                raw = json.load(f)
        except:
            raw = []
        raw.append({"text": text, "category": cat, "difficulty": diff, "options": opts, "answer": ans, "explanation": exp})
        with open(self.filename, "w", encoding="utf-8") as f:
            json.dump(raw, f, indent=2)
        print("Saved successfully!")

def main():
    qm = QuestionManager()
    lm = LeaderboardManager()
    while True:
        print("\n1) Play Quiz\n2) Add Question\n3) Leaderboard\n4) Exit")
        c = input("Choice: ").strip()
        if c == "1":
            qs = qm.load()
            if not qs:
                print("No questions.")
                continue
            name = input("Player name: ").strip() or "Player"
            cats = sorted(list(set(q.category for q in qs)))
            cat = input(f"Category (All, {', '.join(cats)}): ").strip().capitalize()
            filtered = [q for q in qs if cat == "All" or not cat or q.category.lower() == cat.lower()]
            if not filtered:
                print("No questions in category.")
                continue
            count = int(input(f"Count (1-{len(filtered)}): ") or min(10, len(filtered)))
            engine = QuizEngine(name, random.sample(filtered, min(count, len(filtered))))
            engine.play()
            lm.add(name, engine.score, count)
            lm.show()
        elif c == "2":
            qm.add()
        elif c == "3":
            lm.show()
        elif c == "4":
            break

if __name__ == "__main__":
    main()
