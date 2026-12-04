# Writing lessons

Lessons live in `web/data/lessons.js`. The `OUTLINE` list defines all 23 N5 lessons; a lesson is playable once its `parts` array is filled.
Right now only lessons 1 and 2 have parts (`L1`, `L2`). To add one, create an array like `L3` and map it in the `window.LESSONS = OUTLINE.map(...)` block.

## Rules of the structure

- **At least 11 parts** per lesson. Heavy grammar lessons can run 13–15.
- Order suggestion: vocab → listening → grammar → reading → vocab → grammar → listening → reading → kanji → grammar → **boss**.
- The **last part is always `{ kind: 'boss', title: 'Boss level', extra: [...] }`**. The app builds it automatically from one random question per earlier part, plus your `extra` questions (aim for 2 hard ones). Pass mark is 70%.
- Each part: a `learn` block (shown first) and 4 questions in `qs`.
- Write all text yourself. Do not copy textbook text.

## Part shape

```js
{ kind: 'vocab' | 'grammar' | 'reading' | 'listening' | 'kanji' | 'kana',
  title: 'Greetings',
  learn: {
    intro: 'One friendly sentence.',
    words:    [{ jp, rd, en }],                 // vocab / listening (also feeds spaced repetition)
    notes:    ['<b>は</b> marks the topic.'],   // grammar bullets (HTML allowed)
    examples: [{ jp, rd, en }],
    read:     ['A：[はじめまして|Nice to meet you]。'],  // reading, [word|gloss] = tap-to-parse
    en:       ['A: Nice to meet you.'],         // optional translation
    kanji:    [{ k, rd, en, strokes, tip }],    // kanji parts
    kana:     [{ c, r }]                        // kana parts
  },
  qs: [ ...questions ]                          // or a function returning questions
}
```

## Question helpers (defined at the top of lessons.js)

```js
mc(question, [choices], correctIndex, whyText, tag, { speak: 'text to play' })   // multiple choice (choices are shuffled)
ty(question, ['accepted', 'answers'], whyText, tag)                             // type-in
od(question, ['tokens', 'in', 'correct', 'order'], whyText, tag)                // arrange the sentence
mt(question, [[jp, en], [jp, en], [jp, en], [jp, en]], tag)                     // matching, 4 pairs
wr('本', 'stroke tip')                                                          // kanji tracing, not scored
```

`tag` names the skill (for example `'は・です'`). Wrong answers add to that tag's count in the Profile's Weak points, so use consistent tags.

## Checklist before committing

- Every `mc` has its correct answer at the index you pass, and 3–4 choices.
- Listening questions use `speak:`. Keep sentences short.
- Run the app locally and play the part once.
