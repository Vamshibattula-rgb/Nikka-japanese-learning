/* Nikka lesson content. All lesson text here is original.
   Schema: see docs/AUTHORING.md. Lessons 1-2 are complete; 3-23 are outlined (parts: []). */
(function () {
  'use strict';

  // ---- question helpers ----
  const mc = (q, c, a, why, tag, x) => Object.assign({ t: 'mc', q, c, a, why: why || '', tag: tag || '' }, x || {});
  const ty = (q, ans, why, tag, x) => Object.assign({ t: 'type', q, ans, why: why || '', tag: tag || '' }, x || {});
  const od = (q, tokens, why, tag) => ({ t: 'order', q, tokens, ans: tokens.slice(), why: why || '', tag: tag || '' });
  const mt = (q, pairs, tag) => ({ t: 'match', q, pairs, tag: tag || '' });
  const wr = (k, hint) => ({ t: 'write', k, hint: hint || '' });

  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // =====================================================================
  // LESSON 1 - Greetings & self-introduction
  // =====================================================================
  const L1 = [
    { kind: 'vocab', title: 'Greetings',
      learn: { intro: 'Six phrases you will use every single day. Tap 🔊 and say each one out loud.',
        words: [
          { jp: 'おはよう ございます', rd: 'ohayou gozaimasu', en: 'Good morning' },
          { jp: 'こんにちは', rd: 'konnichiwa', en: 'Hello / Good afternoon' },
          { jp: 'こんばんは', rd: 'konbanwa', en: 'Good evening' },
          { jp: 'ありがとう ございます', rd: 'arigatou gozaimasu', en: 'Thank you (polite)' },
          { jp: 'すみません', rd: 'sumimasen', en: 'Excuse me / Sorry' },
          { jp: 'さようなら', rd: 'sayounara', en: 'Goodbye' } ] },
      qs: [
        mc('What does こんにちは mean?', ['Hello / Good afternoon', 'Goodbye', 'Thank you', 'Good evening'], 0, 'こんにちは is the all-purpose daytime hello.', 'greetings'),
        mc('Which phrase is a polite "Thank you"?', ['ありがとう ございます', 'すみません', 'さようなら', 'おはよう ございます'], 0, 'ございます adds politeness to ありがとう.', 'greetings'),
        mt('Match each phrase with its meaning', [['おはよう ございます', 'Good morning'], ['こんばんは', 'Good evening'], ['すみません', 'Excuse me'], ['さようなら', 'Goodbye']], 'greetings'),
        ty('Type in romaji: "Good evening"', ['konbanwa', 'konbanha', 'こんばんは'], 'こんばんは = konbanwa (the は is read "wa" here).', 'greetings') ] },

    { kind: 'listening', title: 'Hear the greetings',
      learn: { intro: 'Listen first, then repeat. Your ear learns faster than your eye.',
        words: [
          { jp: 'おはよう ございます', rd: '', en: 'Good morning' },
          { jp: 'すみません', rd: '', en: 'Excuse me / Sorry' },
          { jp: 'ありがとう ございます', rd: '', en: 'Thank you' },
          { jp: 'さようなら', rd: '', en: 'Goodbye' } ] },
      qs: [
        mc('Listen. What does it mean?', ['Good morning', 'Good evening', 'Goodbye', 'Thank you'], 0, 'おはよう ございます = good morning.', 'listening', { speak: 'おはよう ございます' }),
        mc('Listen. What does it mean?', ['Excuse me', 'Hello', 'Goodbye', 'Good morning'], 0, 'すみません is used to get attention or apologise.', 'listening', { speak: 'すみません' }),
        mc('Listen. What does it mean?', ['Goodbye', 'Thank you', 'Hello', 'Excuse me'], 0, 'さようなら is a fairly final goodbye.', 'listening', { speak: 'さようなら' }),
        mc('Listen. What does it mean?', ['Thank you', 'Good evening', 'Goodbye', 'Good morning'], 0, 'ありがとう ございます = thank you (polite).', 'listening', { speak: 'ありがとう ございます' }) ] },

    { kind: 'grammar', title: 'Xは Yです',
      learn: { intro: 'The most useful sentence pattern in Japanese.',
        notes: [
          '<b>は</b> marks the <b>topic</b>, what the sentence is about. Written は, but read <b>"wa"</b> in this role.',
          '<b>です</b> is the polite "is / am / are". It ends the sentence.',
          'Pattern: <b>[Topic] は [Noun] です</b>. Japanese verbs and です come <b>last</b>.' ],
        examples: [
          { jp: 'わたしは がくせい です。', rd: 'watashi wa gakusei desu', en: 'I am a student.' },
          { jp: 'たなかさんは せんせい です。', rd: 'tanaka-san wa sensei desu', en: 'Mr./Ms. Tanaka is a teacher.' } ] },
      qs: [
        mc('Pick the correct sentence for "I am a student."', ['わたしは がくせい です。', 'わたしを がくせい です。', 'がくせい わたしは です。', 'わたしは です がくせい。'], 0, 'Topic + は, then the noun, then です last.', 'は・です'),
        od('Arrange: "Tanaka is a teacher."', ['たなかさんは', 'せんせい', 'です'], 'Topic first, です always last.', 'は・です'),
        mc('In わたしは がくせい です, which word is the topic?', ['わたし', 'がくせい', 'です', 'は'], 0, 'わたし is the topic. は is just the marker attached to it.', 'は・です'),
        mc('How is は pronounced when it marks the topic?', ['wa', 'ha', 'o', 'e'], 0, 'Particle は is read "wa". Everywhere else it is "ha".', 'は・です') ] },

    { kind: 'reading', title: 'Meeting someone',
      learn: { intro: 'Read the dialogue. Tap any word to see what it means.',
        read: [
          'A：[はじめまして|Nice to meet you]。[わたし|I][は|topic marker (read wa)] [リサ|Lisa] [です|am]。',
          'B：[はじめまして|Nice to meet you]。[たなか|Tanaka] [です|am]。',
          'B：[リサさん|Lisa (さん = Mr./Ms.)][は|topic marker] [がくせい|student] [です|is][か|question marker]。',
          'A：[はい|yes]、[がくせい|student] [です|am]。' ],
        en: ['A: Nice to meet you. I am Lisa.', 'B: Nice to meet you. I am Tanaka.', 'B: Lisa, are you a student?', 'A: Yes, I am a student.'] },
      qs: [
        mc('What is Lisa?', ['A student', 'A teacher', 'An office worker', 'Not stated'], 0, 'She says はい、がくせい です.', 'reading'),
        mc('What does はじめまして mean?', ['Nice to meet you', 'Goodbye', 'Thank you', 'Good morning'], 0, 'You say it when you meet someone for the first time.', 'reading'),
        mc('Complete B\'s question: リサさんは がくせい ＿＿。', ['ですか', 'です', 'じゃないです', 'を'], 0, 'Add か to the end to make a question.', 'reading'),
        mc('How does Lisa answer?', ['はい、がくせい です', 'いいえ、せんせい です', 'さようなら', 'ありがとう'], 0, 'はい means yes.', 'reading') ] },

    { kind: 'vocab', title: 'People & jobs',
      learn: { intro: 'Nouns you can plug straight into the pattern you just learned.',
        words: [
          { jp: 'わたし', rd: 'watashi', en: 'I / me' },
          { jp: 'がくせい', rd: 'gakusei', en: 'student' },
          { jp: 'せんせい', rd: 'sensei', en: 'teacher' },
          { jp: 'ともだち', rd: 'tomodachi', en: 'friend' },
          { jp: 'にほんじん', rd: 'nihonjin', en: 'Japanese person' },
          { jp: 'アメリカじん', rd: 'amerikajin', en: 'American person' },
          { jp: 'かいしゃいん', rd: 'kaishain', en: 'office worker' } ] },
      qs: [
        mc('What does せんせい mean?', ['Teacher', 'Student', 'Friend', 'Office worker'], 0, 'せんせい = teacher.', 'vocab'),
        mt('Match the words', [['がくせい', 'student'], ['ともだち', 'friend'], ['にほんじん', 'Japanese person'], ['かいしゃいん', 'office worker']], 'vocab'),
        mc('Which word is partly written in katakana?', ['アメリカじん', 'ともだち', 'にほんじん', 'がくせい'], 0, 'Foreign place names like アメリカ use katakana. じん is hiragana.', 'vocab'),
        ty('Type in romaji: "friend"', ['tomodachi', 'ともだち'], 'ともだち = tomodachi.', 'vocab') ] },

    { kind: 'grammar', title: 'Questions and "is not"',
      learn: { intro: 'Two small additions that unlock real conversation.',
        notes: [
          'Add <b>か</b> at the end to make a question. The word order does not change.',
          '<b>じゃないです</b> means "is not / am not". Replace です with it.',
          'Answer with <b>はい</b> (yes) or <b>いいえ</b> (no).' ],
        examples: [
          { jp: 'がくせい ですか。', rd: 'gakusei desu ka', en: 'Are you a student?' },
          { jp: 'いいえ、がくせい じゃないです。', rd: 'iie, gakusei janai desu', en: 'No, I am not a student.' } ] },
      qs: [
        mc('Turn into a question: がくせい です。', ['がくせい ですか。', 'がくせい か です。', 'か がくせい です。', 'がくせい です か ない。'], 0, 'Just add か after です.', 'か・じゃない'),
        od('Arrange: "Lisa is not a student."', ['リサさんは', 'がくせい', 'じゃないです'], 'です becomes じゃないです for the negative.', 'か・じゃない'),
        mc('How do you say "No, I am not a student."?', ['いいえ、がくせい じゃないです', 'はい、がくせい です', 'いいえ、がくせい です', 'はい、がくせい じゃないです'], 0, 'いいえ (no) + じゃないです (am not).', 'か・じゃない'),
        ty('Which particle makes a question? (romaji)', ['ka', 'か'], 'か at the end of the sentence.', 'か・じゃない') ] },

    { kind: 'listening', title: 'Hear the introductions',
      learn: { intro: 'Listen to full sentences. Do not worry about every word, catch the meaning.',
        words: [
          { jp: 'はじめまして', rd: 'hajimemashite', en: 'Nice to meet you' },
          { jp: 'がくせい ですか', rd: 'gakusei desu ka', en: 'Are you a student?' },
          { jp: 'わたしは にほんじん です', rd: 'watashi wa nihonjin desu', en: 'I am Japanese' },
          { jp: 'いいえ、せんせい じゃないです', rd: 'iie, sensei janai desu', en: 'No, I am not a teacher' } ] },
      qs: [
        mc('Listen. What does it mean?', ['Are you a student?', 'I am a student.', 'I am not a student.', 'Are you a teacher?'], 0, 'です + か = a question.', 'listening', { speak: 'がくせい ですか' }),
        mc('Listen. What does it mean?', ['No, I am not a teacher.', 'Yes, I am a teacher.', 'No, I am a student.', 'I am a friend.'], 0, 'いいえ = no, じゃないです = am not.', 'listening', { speak: 'いいえ、せんせい じゃないです' }),
        mc('Listen. What does it mean?', ['I am Japanese.', 'I am American.', 'I am a teacher.', 'Are you Japanese?'], 0, 'にほんじん = Japanese person.', 'listening', { speak: 'わたしは にほんじん です' }),
        mc('Listen. What does it mean?', ['Nice to meet you', 'Goodbye', 'Thank you', 'Good evening'], 0, 'You say it on a first meeting.', 'listening', { speak: 'はじめまして' }) ] },

    { kind: 'reading', title: 'About Tanaka',
      learn: { intro: 'A short self-introduction. Tap words you are unsure about.',
        read: [
          '[わたし|I][は|topic marker] [たなか|Tanaka] [です|am]。',
          '[にほんじん|Japanese person] [です|am]。',
          '[せんせい|teacher] [じゃないです|am not]。[がくせい|student] [です|am]。',
          '[ともだち|friend][は|topic marker] [アメリカじん|American] [です|is]。' ],
        en: ['I am Tanaka.', 'I am Japanese.', 'I am not a teacher. I am a student.', 'My friend is American.'] },
      qs: [
        mc('Is Tanaka a teacher?', ['No, a student', 'Yes', 'No, an office worker', 'Not stated'], 0, 'せんせい じゃないです, がくせい です.', 'reading'),
        mc('What is Tanaka\'s nationality?', ['Japanese', 'American', 'Not stated', 'Chinese'], 0, 'にほんじん です.', 'reading'),
        mc('Who is American?', ['Tanaka\'s friend', 'Tanaka', 'The teacher', 'Nobody'], 0, 'ともだちは アメリカじん です.', 'reading'),
        mc('Which sentence means "I am not a teacher"?', ['せんせい じゃないです', 'がくせい です', 'にほんじん です', 'ともだちは アメリカじん です'], 0, 'じゃないです = am not.', 'reading') ] },

    { kind: 'kanji', title: 'Your first kanji',
      learn: { intro: 'Four kanji you will see everywhere. Learn the shape, then trace it.',
        kanji: [
          { k: '日', rd: 'にち・ひ・び', en: 'day, sun', strokes: 4, tip: 'A window with the sun shining through.' },
          { k: '人', rd: 'ひと・じん', en: 'person', strokes: 2, tip: 'A person walking: two legs.' },
          { k: '本', rd: 'ほん', en: 'book, origin', strokes: 5, tip: 'A tree (木) with a mark at its root.' },
          { k: '学', rd: 'がく', en: 'study', strokes: 8, tip: 'A child under a roof, studying.' } ] },
      qs: [
        mc('What does 人 mean?', ['Person', 'Sun', 'Book', 'Study'], 0, '人 shows a person walking. Read ひと or じん.', 'kanji'),
        mc('How is 日本 read?', ['にほん', 'ほんにち', 'じんほん', 'ひほん'], 0, '日 + 本 = Japan, "origin of the sun".', 'kanji'),
        mc('What does 日本人 mean?', ['Japanese person', 'Book person', 'Sun person', 'Student'], 0, 'Japan + person = Japanese person.', 'kanji'),
        wr('本', '5 strokes: top bar, vertical, then the lower pieces.') ] },

    { kind: 'grammar', title: 'Review & さん',
      learn: { intro: 'Putting は, です, か and じゃないです together, plus one politeness rule.',
        notes: [
          '<b>〜さん</b> is added to <b>other people\'s</b> names. Never use it for yourself.',
          'Chain it all: <b>リサさんは がくせい ですか。</b> → <b>はい、がくせい です。</b>',
          'Dropping the topic is normal when it is obvious: <b>がくせい です。</b> still means "(I) am a student."' ],
        examples: [
          { jp: 'わたしは リサ です。', rd: 'watashi wa risa desu', en: 'I am Lisa.' },
          { jp: 'たなかさんは せんせい じゃないです。', rd: 'tanaka-san wa sensei janai desu', en: 'Mr./Ms. Tanaka is not a teacher.' } ] },
      qs: [
        mc('Lisa introduces herself. Which is natural?', ['わたしは リサ です', 'わたしは リサさん です', 'リサさんは わたし です', 'わたしは リサさんか です'], 0, 'No さん on your own name.', 'さん'),
        od('Arrange: "Is Lisa a student?"', ['リサさんは', 'がくせい', 'ですか'], 'さん for Lisa, か ends the question.', 'さん'),
        mc('Which means "Mr. Tanaka is not a teacher."?', ['たなかさんは せんせい じゃないです', 'たなかは せんせい です', 'たなかさんは せんせい です', 'たなかさんは せんせい ですか'], 0, 'じゃないです makes it negative.', 'さん'),
        ty('Type the polite "is/am/are" in romaji', ['desu', 'です'], 'です (desu) ends polite noun sentences.', 'さん') ] },

    { kind: 'boss', title: 'Boss level',
      extra: [
        od('Arrange: "Lisa is not Japanese. She is American."', ['リサさんは', 'にほんじん', 'じゃないです、', 'アメリカじん', 'です'], 'Two sentences joined: negative, then positive.', 'boss'),
        mc('Which sentence is WRONG?', ['わたしは たなかさん です。', 'たなかさんは せんせい です。', 'リサさんは がくせい ですか。', 'わたしは がくせい です。'], 0, 'Never attach さん to yourself.', 'boss') ] }
  ];

  // =====================================================================
  // LESSON 2 - Katakana (generated from tables)
  // =====================================================================
  const K = {
    a: [['ア', 'a'], ['イ', 'i'], ['ウ', 'u'], ['エ', 'e'], ['オ', 'o']],
    ka: [['カ', 'ka'], ['キ', 'ki'], ['ク', 'ku'], ['ケ', 'ke'], ['コ', 'ko']],
    sa: [['サ', 'sa'], ['シ', 'shi'], ['ス', 'su'], ['セ', 'se'], ['ソ', 'so']],
    ta: [['タ', 'ta'], ['チ', 'chi'], ['ツ', 'tsu'], ['テ', 'te'], ['ト', 'to']],
    na: [['ナ', 'na'], ['ニ', 'ni'], ['ヌ', 'nu'], ['ネ', 'ne'], ['ノ', 'no']],
    ha: [['ハ', 'ha'], ['ヒ', 'hi'], ['フ', 'fu'], ['ヘ', 'he'], ['ホ', 'ho']],
    ma: [['マ', 'ma'], ['ミ', 'mi'], ['ム', 'mu'], ['メ', 'me'], ['モ', 'mo']],
    ya: [['ヤ', 'ya'], ['ユ', 'yu'], ['ヨ', 'yo']],
    ra: [['ラ', 'ra'], ['リ', 'ri'], ['ル', 'ru'], ['レ', 're'], ['ロ', 'ro']],
    wa: [['ワ', 'wa'], ['ン', 'n']],
    ga: [['ガ', 'ga'], ['ギ', 'gi'], ['グ', 'gu'], ['ゲ', 'ge'], ['ゴ', 'go']],
    za: [['ザ', 'za'], ['ジ', 'ji'], ['ズ', 'zu'], ['ゼ', 'ze'], ['ゾ', 'zo']],
    da: [['ダ', 'da'], ['デ', 'de'], ['ド', 'do']],
    ba: [['バ', 'ba'], ['ビ', 'bi'], ['ブ', 'bu'], ['ベ', 'be'], ['ボ', 'bo']],
    pa: [['パ', 'pa'], ['ピ', 'pi'], ['プ', 'pu'], ['ペ', 'pe'], ['ポ', 'po']]
  };
  const ALL_KANA = Object.keys(K).flatMap((k) => K[k]);
  const ALT = { shi: ['si'], chi: ['ti'], tsu: ['tu'], fu: ['hu'], ji: ['zi'], n: ['nn'] };

  function kataPart(title, keys, tip) {
    const chars = keys.flatMap((k) => K[k]);
    return {
      kind: 'kana', title,
      learn: { intro: 'Tap each character to hear it. Say the sound out loud.', kana: chars.map(([c, r]) => ({ c, r })), tip: tip || '' },
      qs: function () {
        const pickN = shuffle(chars).slice(0, 4);
        const romajiPool = ALL_KANA.map((x) => x[1]);
        const charPool = ALL_KANA.map((x) => x[0]);
        const wrong = (pool, right, n) => shuffle(pool.filter((x, i, a) => x !== right && a.indexOf(x) === i)).slice(0, n);
        const [c1, r1] = pickN[0], [c2, r2] = pickN[1], [c3, r3] = pickN[2 % pickN.length], [c4, r4] = pickN[3 % pickN.length];
        const out = [
          mc('Which sound is ' + c1 + ' ?', [r1].concat(wrong(romajiPool, r1, 3)), 0, c1 + ' = ' + r1, 'katakana'),
          mc('Which character is "' + r2 + '"?', [c2].concat(wrong(charPool, c2, 3)), 0, r2 + ' = ' + c2, 'katakana'),
          mt('Match each character with its sound', shuffle(chars).slice(0, 4), 'katakana'),
          ty('Type the romaji for ' + c4, [r4].concat(ALT[r4] || []), c4 + ' = ' + r4, 'katakana')
        ];
        return out;
      }
    };
  }

  const L2 = [
    kataPart('ア行 + カ行', ['a', 'ka'], 'シ (shi) and ツ (tsu) look alike. In シ the strokes lean sideways; in ツ they point down.'),
    kataPart('サ行 + タ行', ['sa', 'ta'], 'ソ (so) vs ン (n): ソ\'s short stroke is on top, ン\'s is at the left.'),
    kataPart('ナ行 + ハ行', ['na', 'ha'], 'フ is "fu", not "hu". Lips barely touch.'),
    kataPart('マ行 + ヤ行', ['ma', 'ya'], 'There is no "yi" or "ye" in standard Japanese.'),
    kataPart('ラ行 + ワ・ン', ['ra', 'wa'], 'ラ行 sounds like a light tap of the tongue, between English r and l.'),
    kataPart('ガ行 + ザ行', ['ga', 'za'], 'Two small marks (゛) make a sound voiced: カ → ガ, サ → ザ.'),
    kataPart('ダ・バ・パ行', ['da', 'ba', 'pa'], 'A small circle (゜) turns ハ into パ. Two dots turn ハ into バ.'),

    { kind: 'grammar', title: 'Long vowels, small ッ & combos',
      learn: { intro: 'Three tricks that change how katakana words sound.',
        notes: [
          '<b>ー</b> lengthens the vowel before it: コーヒー = koohii (hold the "oo" and "ii").',
          'Small <b>ッ</b> makes a tiny pause and doubles the next consonant: ベッド = beddo.',
          'Small <b>ャ ュ ョ</b> fuse with the character before: シャ = sha, ジュ = ju, チョ = cho.' ],
        examples: [
          { jp: 'コーヒー', rd: 'koohii', en: 'coffee' },
          { jp: 'ベッド', rd: 'beddo', en: 'bed' },
          { jp: 'ジュース', rd: 'juusu', en: 'juice' },
          { jp: 'シャツ', rd: 'shatsu', en: 'shirt' } ] },
      qs: [
        mc('What does ー do in コーヒー?', ['Lengthens the vowel', 'Doubles the consonant', 'Marks a question', 'Nothing'], 0, 'The dash stretches the previous vowel.', 'katakana'),
        mc('What does small ッ do in ベッド?', ['A short pause before the next consonant', 'Lengthens the vowel', 'Turns it into a question', 'Nothing'], 0, 'It makes a brief stop: be-d-do.', 'katakana'),
        mc('How is ジュース read?', ['juusu', 'jusu', 'jiusu', 'ziusu'], 0, 'ジュ = ju, ー lengthens it: juu-su.', 'katakana'),
        ty('Type the romaji for シャツ', ['shatsu', 'shatu'], 'シャ = sha + ツ = tsu.', 'katakana') ] },

    { kind: 'vocab', title: 'Everyday loanwords',
      learn: { intro: 'Foreign words in Japanese use katakana. Many sound like English, if you listen for it.',
        words: [
          { jp: 'コーヒー', rd: 'koohii', en: 'coffee' },
          { jp: 'テレビ', rd: 'terebi', en: 'TV' },
          { jp: 'タクシー', rd: 'takushii', en: 'taxi' },
          { jp: 'ホテル', rd: 'hoteru', en: 'hotel' },
          { jp: 'ラーメン', rd: 'raamen', en: 'ramen' },
          { jp: 'パン', rd: 'pan', en: 'bread' },
          { jp: 'カメラ', rd: 'kamera', en: 'camera' },
          { jp: 'ミルク', rd: 'miruku', en: 'milk' },
          { jp: 'ノート', rd: 'nooto', en: 'notebook' },
          { jp: 'アイス', rd: 'aisu', en: 'ice cream' } ] },
      qs: [
        mc('What does テレビ mean?', ['TV', 'Telephone', 'Tree', 'Table'], 0, 'テレビ = terebi, from "television".', 'loanwords'),
        mc('Which word means "coffee"?', ['コーヒー', 'ミルク', 'パン', 'アイス'], 0, 'コーヒー = koohii.', 'loanwords'),
        mt('Match the words', [['ホテル', 'hotel'], ['タクシー', 'taxi'], ['カメラ', 'camera'], ['ノート', 'notebook']], 'loanwords'),
        ty('Type the romaji for ラーメン', ['raamen', 'ramen', 'ra-men'], 'ラー = raa (long a), メン = men.', 'loanwords') ] },

    { kind: 'reading', title: 'At the café',
      learn: { intro: 'Read the dialogue, tapping any words you do not know yet.',
        read: [
          'A：[すみません|Excuse me]。[コーヒー|coffee][を|object marker] [おねがいします|please].',
          'B：[はい|yes]。[ミルク|milk][は|topic marker] [いりますか|do you want it?]',
          'A：[いいえ|no]、[いりません|I do not need it]。[ありがとう ございます|thank you].' ],
        en: ['A: Excuse me. A coffee, please.', 'B: Yes. Would you like milk?', 'A: No, I do not need it. Thank you.'] },
      qs: [
        mc('What does the customer order?', ['Coffee', 'Ramen', 'Bread', 'Ice cream'], 0, 'コーヒー = coffee.', 'reading'),
        mc('Does the customer want milk?', ['No', 'Yes', 'Not stated', 'Only sugar'], 0, 'いいえ、いりません = no, I do not need it.', 'reading'),
        mc('Which of these is a katakana word?', ['コーヒー', 'すみません', 'はい', 'いいえ'], 0, 'コーヒー is a loanword.', 'reading'),
        mc('Which phrase does the customer use to say thanks?', ['ありがとう ございます', 'さようなら', 'こんばんは', 'はじめまして'], 0, 'Polite thanks.', 'reading') ] },

    { kind: 'boss', title: 'Boss level',
      extra: [
        mc('Which katakana is "tsu"?', ['ツ', 'シ', 'ソ', 'ン'], 0, 'ツ (tsu) vs シ (shi): ツ strokes point downward.', 'boss'),
        mc('Which katakana is "shi"?', ['シ', 'ツ', 'ソ', 'ン'], 0, 'シ strokes lean sideways.', 'boss') ] }
  ];

  // =====================================================================
  // 23-lesson N5 outline (3-23 are not written yet)
  // =====================================================================
  const OUTLINE = [
    [1, 'Greetings & self-introduction', 'は・です・か・じゃないです'],
    [2, 'Katakana', 'all katakana, ー, ッ, combos'],
    [3, 'This, that & asking questions', 'これ・それ・あれ・だれ・なん'],
    [4, 'Numbers & time', '1-100, 〜じ, 〜ふん'],
    [5, 'Places & directions', 'ここ・そこ・あそこ・どこ'],
    [6, 'Days, dates & schedules', 'weekdays, months, dates'],
    [7, 'Verbs I: ます-form', 'たべます・のみます・いきます'],
    [8, 'Objects & the を particle', 'を・で・と'],
    [9, 'Going & coming', 'に・へ・で for places'],
    [10, 'Past tense', 'ました・ませんでした'],
    [11, 'い-adjectives', 'おおきい・ちいさい・あたらしい'],
    [12, 'な-adjectives', 'きれい・しずか・ゆうめい'],
    [13, 'Adjectives: past & negative', 'かった・くなかった'],
    [14, 'Existence', 'あります・います'],
    [15, 'Counting things', 'つ・まい・ほん・にん'],
    [16, 'Wanting & liking', '〜たい・すき・きらい'],
    [17, 'て-form I', 'making て-form'],
    [18, 'て-form II', '〜てください・〜ています'],
    [19, 'Permission & prohibition', '〜てもいい・〜てはいけない'],
    [20, 'Plain form', 'dictionary form・ない-form'],
    [21, 'Comparisons', 'より・いちばん'],
    [22, 'Reasons & connecting', 'から・が・そして'],
    [23, 'N5 review & mock exam', 'everything, timed']
  ];

  window.LESSONS = OUTLINE.map(function (o) {
    const parts = o[0] === 1 ? L1 : o[0] === 2 ? L2 : [];
    return { id: o[0], level: 'N5', title: o[1], topics: o[2], parts: parts };
  });

  // =====================================================================
  // Daily challenge bank (harder, thinking questions)
  // =====================================================================
  window.QOTD = [
    od('Arrange: "Tanaka is not a teacher; he is a student."', ['たなかさんは', 'せんせい', 'じゃないです、', 'がくせい', 'です'], 'Negative first, then the positive.', 'challenge'),
    mc('Which sentence is WRONG?', ['わたしは たなかさん です。', 'リサさんは がくせい です。', 'たなかさんは にほんじん です。', 'わたしは がくせい です。'], 0, 'さん is never used on your own name.', 'challenge'),
    mc('In ともだちは アメリカじん です, what job does は do?', ['Marks the topic', 'Marks the object', 'Marks a question', 'Marks the past'], 0, 'は sets what the sentence is about: my friend.', 'challenge'),
    mc('Someone asks がくせい ですか。 Which reply says "No, I am a teacher"?', ['いいえ、せんせい です', 'はい、せんせい です', 'いいえ、がくせい です', 'はい、がくせい じゃないです'], 0, 'いいえ answers no; then state the true fact.', 'challenge'),
    mc('Which katakana is "tsu"?', ['ツ', 'シ', 'ソ', 'ン'], 0, 'ツ has three strokes pointing down; シ leans sideways.', 'challenge'),
    mc('How would you write "juice" in katakana?', ['ジュース', 'ジユース', 'シュース', 'ズュース'], 0, 'ジ + small ュ + long vowel ー + ス.', 'challenge')
  ];
})();
