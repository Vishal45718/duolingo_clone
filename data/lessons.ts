import type { Lesson } from '@/types/learning';

export const lessons: Lesson[] = [
  // ══════════════════════════════════════════════════════════════════════════
  // SPANISH — Unit 1: Greetings & Basics
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'es-u1-l1',
    unitId: 'es-unit-1',
    order: 1,
    title: 'Hello & Goodbye',
    description: 'Learn the most common Spanish greetings.',
    xpReward: 10,
    goal: 'Say hello and goodbye in Spanish with confidence.',
    vocabulary: [
      { word: 'Hola', translation: 'Hello', example: 'Hola, ¿cómo estás?' },
      { word: 'Adiós', translation: 'Goodbye', example: 'Adiós, hasta luego.' },
      { word: 'Buenos días', translation: 'Good morning', example: 'Buenos días, señora.' },
      { word: 'Buenas noches', translation: 'Good night', example: 'Buenas noches, dormid bien.' },
      { word: 'Por favor', translation: 'Please', example: 'Un café, por favor.' },
      { word: 'Gracias', translation: 'Thank you', example: '¡Muchas gracias!' },
    ],
    phrases: [
      { text: '¿Cómo estás?', translation: 'How are you?' },
      { text: 'Estoy bien, gracias.', translation: "I'm fine, thank you." },
      { text: 'Mucho gusto.', translation: 'Nice to meet you.' },
      { text: 'Hasta luego.', translation: 'See you later.' },
    ],
    activities: [
      {
        id: 'es-u1-l1-a1',
        type: 'multiple_choice',
        prompt: 'What does "Hola" mean?',
        answer: 'Hello',
        options: ['Hello', 'Goodbye', 'Please', 'Thank you'],
      },
      {
        id: 'es-u1-l1-a2',
        type: 'translate',
        prompt: 'Translate to Spanish: "Good morning"',
        answer: 'Buenos días',
        hint: 'Think about the time of day.',
      },
      {
        id: 'es-u1-l1-a3',
        type: 'multiple_choice',
        prompt: 'How do you say "Thank you" in Spanish?',
        answer: 'Gracias',
        options: ['Hola', 'Adiós', 'Gracias', 'Por favor'],
      },
      {
        id: 'es-u1-l1-a4',
        type: 'fill_blank',
        prompt: 'Complete: "Buenos ___, señora." (Good morning)',
        answer: 'días',
        hint: 'It means "days" in Spanish.',
      },
      {
        id: 'es-u1-l1-a5',
        type: 'match_pairs',
        prompt: 'Match the Spanish word to its English meaning.',
        answer: 'Adiós:Goodbye',
        options: ['Adiós', 'Goodbye', 'Hola', 'Hello'],
      },
    ],
    aiTeacherPrompt: `You are a friendly Spanish teacher for beginners. 
This lesson is called "Hello & Goodbye". 
Teach the student how to greet people in Spanish. 
Cover: Hola, Adiós, Buenos días, Buenas noches, Por favor, Gracias. 
Use simple sentences, speak slowly and clearly, and encourage the student to repeat after you. 
After each word, give a short example sentence. Keep a warm, playful tone.`,
  },

  {
    id: 'es-u1-l2',
    unitId: 'es-unit-1',
    order: 2,
    title: 'Introduce Yourself',
    description: 'Learn to say your name and ask others theirs.',
    xpReward: 10,
    goal: 'Introduce yourself and ask someone their name in Spanish.',
    vocabulary: [
      { word: 'Me llamo', translation: 'My name is', example: 'Me llamo María.' },
      { word: '¿Cómo te llamas?', translation: "What's your name?", example: '¿Cómo te llamas tú?' },
      { word: 'Yo soy', translation: 'I am', example: 'Yo soy estudiante.' },
      { word: 'Sí', translation: 'Yes' },
      { word: 'No', translation: 'No' },
    ],
    phrases: [
      { text: '¿Cómo te llamas?', translation: "What's your name?" },
      { text: 'Me llamo Juan.', translation: 'My name is Juan.' },
      { text: '¿De dónde eres?', translation: 'Where are you from?' },
      { text: 'Soy de España.', translation: "I'm from Spain." },
    ],
    activities: [
      {
        id: 'es-u1-l2-a1',
        type: 'translate',
        prompt: 'Translate to Spanish: "My name is Ana."',
        answer: 'Me llamo Ana.',
      },
      {
        id: 'es-u1-l2-a2',
        type: 'multiple_choice',
        prompt: 'How do you ask "What\'s your name?" in Spanish?',
        answer: '¿Cómo te llamas?',
        options: ['¿Cómo estás?', '¿Cómo te llamas?', '¿De dónde eres?', '¿Qué tal?'],
      },
      {
        id: 'es-u1-l2-a3',
        type: 'fill_blank',
        prompt: 'Complete: "___ llamo Carlos." (My name is Carlos)',
        answer: 'Me',
      },
    ],
    aiTeacherPrompt: `You are a warm and encouraging Spanish teacher for beginners.
This lesson is called "Introduce Yourself".
Teach the student how to say their name and ask others theirs in Spanish.
Cover: Me llamo, ¿Cómo te llamas?, Yo soy, Sí, No.
Demonstrate with a short dialogue: greet the student, ask their name, and model the response.
Keep it conversational and fun. Speak slowly and repeat key phrases twice.`,
  },

  {
    id: 'es-u1-l3',
    unitId: 'es-unit-1',
    order: 3,
    title: 'Common Words',
    description: 'Learn essential everyday Spanish words.',
    xpReward: 15,
    goal: 'Recognize and use common everyday Spanish words.',
    vocabulary: [
      { word: 'el agua', translation: 'water' },
      { word: 'la casa', translation: 'house / home' },
      { word: 'el libro', translation: 'book' },
      { word: 'el perro', translation: 'dog' },
      { word: 'el gato', translation: 'cat' },
      { word: 'grande', translation: 'big / large' },
      { word: 'pequeño', translation: 'small / little' },
      { word: 'nuevo', translation: 'new' },
    ],
    phrases: [
      { text: 'Tengo un perro.', translation: 'I have a dog.' },
      { text: 'La casa es grande.', translation: 'The house is big.' },
      { text: 'Quiero agua.', translation: 'I want water.' },
    ],
    activities: [
      {
        id: 'es-u1-l3-a1',
        type: 'multiple_choice',
        prompt: 'What does "el libro" mean?',
        answer: 'book',
        options: ['water', 'house', 'book', 'cat'],
      },
      {
        id: 'es-u1-l3-a2',
        type: 'translate',
        prompt: 'Translate to Spanish: "I have a dog."',
        answer: 'Tengo un perro.',
      },
      {
        id: 'es-u1-l3-a3',
        type: 'match_pairs',
        prompt: 'Match: grande',
        answer: 'grande:big',
        options: ['grande', 'big', 'pequeño', 'small'],
      },
    ],
    aiTeacherPrompt: `You are a playful and encouraging Spanish teacher for beginners.
This lesson is called "Common Words".
Teach the student 8 essential everyday Spanish words: agua, casa, libro, perro, gato, grande, pequeño, nuevo.
For each word: say it, give the English meaning, and use it in a simple sentence.
Use a friendly tone, speak clearly, and pause between each word so the student can repeat.`,
  },

  // ══════════════════════════════════════════════════════════════════════════
  // SPANISH — Unit 2: Family & People
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'es-u2-l1',
    unitId: 'es-unit-2',
    order: 1,
    title: 'Family Members',
    description: 'Learn the Spanish words for family members.',
    xpReward: 10,
    goal: 'Name family members in Spanish.',
    vocabulary: [
      { word: 'la madre', translation: 'mother' },
      { word: 'el padre', translation: 'father' },
      { word: 'la hermana', translation: 'sister' },
      { word: 'el hermano', translation: 'brother' },
      { word: 'la abuela', translation: 'grandmother' },
      { word: 'el abuelo', translation: 'grandfather' },
    ],
    phrases: [
      { text: 'Tengo dos hermanos.', translation: 'I have two brothers.' },
      { text: 'Mi madre se llama Rosa.', translation: 'My mother\'s name is Rosa.' },
    ],
    activities: [
      {
        id: 'es-u2-l1-a1',
        type: 'multiple_choice',
        prompt: 'What does "la hermana" mean?',
        answer: 'sister',
        options: ['mother', 'sister', 'grandmother', 'brother'],
      },
      {
        id: 'es-u2-l1-a2',
        type: 'translate',
        prompt: 'Translate to English: "el padre"',
        answer: 'father',
      },
      {
        id: 'es-u2-l1-a3',
        type: 'fill_blank',
        prompt: 'Complete: "Mi ___ se llama Rosa." (My mother\'s name is Rosa)',
        answer: 'madre',
      },
    ],
    aiTeacherPrompt: `You are a kind Spanish teacher for beginners.
This lesson is called "Family Members".
Teach: madre, padre, hermana, hermano, abuela, abuelo.
For each word, say it clearly and give an example sentence about a typical family.
Ask the student to repeat each word. Keep the lesson warm and personal.`,
  },

  {
    id: 'es-u2-l2',
    unitId: 'es-unit-2',
    order: 2,
    title: 'Describing People',
    description: 'Use adjectives to describe people in Spanish.',
    xpReward: 15,
    goal: 'Describe people using basic adjectives in Spanish.',
    vocabulary: [
      { word: 'alto / alta', translation: 'tall' },
      { word: 'bajo / baja', translation: 'short' },
      { word: 'joven', translation: 'young' },
      { word: 'viejo / vieja', translation: 'old' },
      { word: 'simpático / simpática', translation: 'friendly / nice' },
    ],
    phrases: [
      { text: 'Mi padre es alto.', translation: 'My father is tall.' },
      { text: 'Ella es joven y simpática.', translation: 'She is young and friendly.' },
    ],
    activities: [
      {
        id: 'es-u2-l2-a1',
        type: 'multiple_choice',
        prompt: 'What does "alto" mean?',
        answer: 'tall',
        options: ['short', 'young', 'tall', 'old'],
      },
      {
        id: 'es-u2-l2-a2',
        type: 'translate',
        prompt: 'Translate: "She is young and friendly."',
        answer: 'Ella es joven y simpática.',
      },
    ],
    aiTeacherPrompt: `You are an enthusiastic Spanish teacher for beginners.
This lesson is called "Describing People".
Teach adjectives: alto/alta, bajo/baja, joven, viejo/vieja, simpático/simpática.
Explain that Spanish adjectives change ending based on gender (o for male, a for female).
Give a simple example for each. Encourage the student to describe a family member.`,
  },

  // ══════════════════════════════════════════════════════════════════════════
  // SPANISH — Unit 3: Food & Drinks
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'es-u3-l1',
    unitId: 'es-unit-3',
    order: 1,
    title: 'Food & Drinks',
    description: 'Learn to order food and say what you like.',
    xpReward: 15,
    goal: 'Order food and express food preferences in Spanish.',
    vocabulary: [
      { word: 'el pan', translation: 'bread' },
      { word: 'la leche', translation: 'milk' },
      { word: 'el café', translation: 'coffee' },
      { word: 'el jugo', translation: 'juice' },
      { word: 'la manzana', translation: 'apple' },
      { word: 'el pollo', translation: 'chicken' },
      { word: 'me gusta', translation: 'I like' },
      { word: 'no me gusta', translation: "I don't like" },
    ],
    phrases: [
      { text: 'Quiero un café, por favor.', translation: 'I want a coffee, please.' },
      { text: 'Me gusta el pollo.', translation: 'I like chicken.' },
      { text: '¿Tienes jugo de naranja?', translation: 'Do you have orange juice?' },
    ],
    activities: [
      {
        id: 'es-u3-l1-a1',
        type: 'multiple_choice',
        prompt: 'What does "el pan" mean?',
        answer: 'bread',
        options: ['milk', 'bread', 'coffee', 'juice'],
      },
      {
        id: 'es-u3-l1-a2',
        type: 'translate',
        prompt: 'Translate: "I want a coffee, please."',
        answer: 'Quiero un café, por favor.',
      },
      {
        id: 'es-u3-l1-a3',
        type: 'fill_blank',
        prompt: 'Complete: "Me ___ el pollo." (I like chicken)',
        answer: 'gusta',
      },
    ],
    aiTeacherPrompt: `You are a cheerful Spanish teacher for beginners.
This lesson is called "Food & Drinks".
Teach: pan, leche, café, jugo, manzana, pollo, me gusta, no me gusta.
Role-play a simple café scene: you are a waiter, and the student orders food and drinks.
Teach them how to express likes and dislikes. Keep it interactive and fun.`,
  },

  // ══════════════════════════════════════════════════════════════════════════
  // FRENCH — Unit 1: Greetings & Basics
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'fr-u1-l1',
    unitId: 'fr-unit-1',
    order: 1,
    title: 'Bonjour & Au revoir',
    description: 'Learn the most common French greetings.',
    xpReward: 10,
    goal: 'Greet people and say goodbye in French.',
    vocabulary: [
      { word: 'Bonjour', translation: 'Hello / Good morning', example: 'Bonjour, comment ça va?' },
      { word: 'Au revoir', translation: 'Goodbye', example: 'Au revoir, à bientôt.' },
      { word: 'Bonsoir', translation: 'Good evening', example: 'Bonsoir, madame.' },
      { word: 'Merci', translation: 'Thank you', example: 'Merci beaucoup!' },
      { word: "S'il vous plaît", translation: 'Please', example: "Un café, s'il vous plaît." },
      { word: 'Oui', translation: 'Yes' },
      { word: 'Non', translation: 'No' },
    ],
    phrases: [
      { text: 'Comment ça va?', translation: 'How are you?' },
      { text: 'Ça va bien, merci.', translation: "I'm fine, thank you." },
      { text: 'Enchanté(e).', translation: 'Nice to meet you.' },
    ],
    activities: [
      {
        id: 'fr-u1-l1-a1',
        type: 'multiple_choice',
        prompt: 'What does "Bonjour" mean?',
        answer: 'Hello / Good morning',
        options: ['Goodbye', 'Hello / Good morning', 'Thank you', 'Please'],
      },
      {
        id: 'fr-u1-l1-a2',
        type: 'translate',
        prompt: 'Translate to French: "Thank you very much."',
        answer: 'Merci beaucoup.',
      },
      {
        id: 'fr-u1-l1-a3',
        type: 'fill_blank',
        prompt: 'Complete: "___ revoir, à bientôt." (Goodbye, see you soon)',
        answer: 'Au',
      },
    ],
    aiTeacherPrompt: `You are a charming and patient French teacher for beginners.
This lesson is called "Bonjour & Au revoir".
Teach: Bonjour, Au revoir, Bonsoir, Merci, S'il vous plaît, Oui, Non.
Speak with a natural French accent, clearly and slowly. 
After each word, use it in a short sentence. Encourage the student to repeat.
Note cultural tips: the French often greet with "Bonjour" even in shops.`,
  },

  {
    id: 'fr-u1-l2',
    unitId: 'fr-unit-1',
    order: 2,
    title: 'Introduce Yourself',
    description: 'Say your name and where you are from in French.',
    xpReward: 10,
    goal: 'Introduce yourself in French.',
    vocabulary: [
      { word: "Je m'appelle", translation: 'My name is', example: "Je m'appelle Marie." },
      { word: 'Je suis', translation: 'I am', example: 'Je suis étudiant.' },
      { word: "D'où venez-vous?", translation: 'Where are you from?' },
      { word: 'Je viens de', translation: 'I come from', example: 'Je viens de France.' },
    ],
    phrases: [
      { text: "Comment vous appelez-vous?", translation: 'What is your name?' },
      { text: "Je m'appelle Thomas.", translation: 'My name is Thomas.' },
      { text: "Je viens d'Angleterre.", translation: "I come from England." },
    ],
    activities: [
      {
        id: 'fr-u1-l2-a1',
        type: 'translate',
        prompt: "Translate to French: \"My name is Sophie.\"",
        answer: "Je m'appelle Sophie.",
      },
      {
        id: 'fr-u1-l2-a2',
        type: 'multiple_choice',
        prompt: "How do you say \"I come from\" in French?",
        answer: 'Je viens de',
        options: ["Je suis", "Je viens de", "Je m'appelle", "D'où venez-vous?"],
      },
    ],
    aiTeacherPrompt: `You are a warm French teacher for beginners.
This lesson is "Introduce Yourself" in French.
Teach: Je m'appelle, Je suis, D'où venez-vous?, Je viens de.
Model a short introduction dialogue: say your name, where you're from, and ask the student theirs.
Speak slowly and clearly, pause for the student to respond. Correct gently if needed.`,
  },

  // ══════════════════════════════════════════════════════════════════════════
  // FRENCH — Unit 2: Numbers & Colors
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'fr-u2-l1',
    unitId: 'fr-unit-2',
    order: 1,
    title: 'Numbers 1–10',
    description: 'Learn to count from one to ten in French.',
    xpReward: 10,
    goal: 'Count from 1 to 10 in French.',
    vocabulary: [
      { word: 'un', translation: 'one' },
      { word: 'deux', translation: 'two' },
      { word: 'trois', translation: 'three' },
      { word: 'quatre', translation: 'four' },
      { word: 'cinq', translation: 'five' },
      { word: 'six', translation: 'six' },
      { word: 'sept', translation: 'seven' },
      { word: 'huit', translation: 'eight' },
      { word: 'neuf', translation: 'nine' },
      { word: 'dix', translation: 'ten' },
    ],
    phrases: [
      { text: "J'ai deux chats.", translation: 'I have two cats.' },
      { text: 'Il y a cinq personnes.', translation: 'There are five people.' },
    ],
    activities: [
      {
        id: 'fr-u2-l1-a1',
        type: 'multiple_choice',
        prompt: 'What is "cinq" in English?',
        answer: 'five',
        options: ['four', 'five', 'six', 'seven'],
      },
      {
        id: 'fr-u2-l1-a2',
        type: 'translate',
        prompt: 'Translate to French: "eight"',
        answer: 'huit',
      },
      {
        id: 'fr-u2-l1-a3',
        type: 'fill_blank',
        prompt: 'Complete the sequence: un, deux, ___, quatre (three)',
        answer: 'trois',
      },
    ],
    aiTeacherPrompt: `You are an enthusiastic French teacher for beginners.
This lesson is called "Numbers 1–10".
Teach the numbers un through dix.
Count slowly, repeat twice, and use each number in a simple sentence.
Then count back from ten to one. Quiz the student by asking: "Comment dit-on 'seven' en français?"`,
  },

  // ══════════════════════════════════════════════════════════════════════════
  // FRENCH — Unit 3: Travel & Places
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'fr-u3-l1',
    unitId: 'fr-unit-3',
    order: 1,
    title: 'Getting Around',
    description: 'Ask for directions and find key places in French.',
    xpReward: 15,
    goal: 'Ask for and understand basic directions in French.',
    vocabulary: [
      { word: 'la gare', translation: 'train station' },
      { word: "l'hôtel", translation: 'hotel' },
      { word: 'le restaurant', translation: 'restaurant' },
      { word: 'à gauche', translation: 'to the left' },
      { word: 'à droite', translation: 'to the right' },
      { word: 'tout droit', translation: 'straight ahead' },
      { word: 'Où est...?', translation: 'Where is...?' },
    ],
    phrases: [
      { text: 'Où est la gare?', translation: 'Where is the train station?' },
      { text: 'Tournez à gauche.', translation: 'Turn left.' },
      { text: "C'est tout droit.", translation: "It's straight ahead." },
    ],
    activities: [
      {
        id: 'fr-u3-l1-a1',
        type: 'multiple_choice',
        prompt: 'What does "à droite" mean?',
        answer: 'to the right',
        options: ['straight ahead', 'to the left', 'to the right', 'behind'],
      },
      {
        id: 'fr-u3-l1-a2',
        type: 'translate',
        prompt: 'Translate: "Where is the hotel?"',
        answer: "Où est l'hôtel?",
      },
    ],
    aiTeacherPrompt: `You are a helpful French travel guide and teacher for beginners.
This lesson is called "Getting Around".
Teach: la gare, l'hôtel, le restaurant, à gauche, à droite, tout droit, Où est...?
Role-play a scenario where the student is a tourist asking for directions.
Give clear, simple instructions. Reinforce left, right, and straight ahead with gestures described in words.`,
  },

  // ══════════════════════════════════════════════════════════════════════════
  // JAPANESE — Unit 1: Greetings & Introductions
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'ja-u1-l1',
    unitId: 'ja-unit-1',
    order: 1,
    title: 'Hello in Japanese',
    description: 'Learn the essential Japanese greetings.',
    xpReward: 10,
    goal: 'Greet people at different times of day in Japanese.',
    vocabulary: [
      { word: 'こんにちは', translation: 'Hello', pronunciation: 'Konnichiwa' },
      { word: 'おはようございます', translation: 'Good morning', pronunciation: 'Ohayou gozaimasu' },
      { word: 'こんばんは', translation: 'Good evening', pronunciation: 'Konbanwa' },
      { word: 'さようなら', translation: 'Goodbye', pronunciation: 'Sayounara' },
      { word: 'ありがとう', translation: 'Thank you', pronunciation: 'Arigatou' },
      { word: 'すみません', translation: 'Excuse me / Sorry', pronunciation: 'Sumimasen' },
    ],
    phrases: [
      { text: 'お元気ですか？', translation: 'How are you?', pronunciation: 'Ogenki desu ka?' },
      { text: '元気です。', translation: "I'm fine.", pronunciation: 'Genki desu.' },
      { text: 'はじめまして。', translation: 'Nice to meet you.', pronunciation: 'Hajimemashite.' },
    ],
    activities: [
      {
        id: 'ja-u1-l1-a1',
        type: 'multiple_choice',
        prompt: 'What does "こんにちは" (Konnichiwa) mean?',
        answer: 'Hello',
        options: ['Good morning', 'Hello', 'Goodbye', 'Thank you'],
      },
      {
        id: 'ja-u1-l1-a2',
        type: 'multiple_choice',
        prompt: 'How do you say "Good morning" in Japanese?',
        answer: 'おはようございます',
        options: ['こんにちは', 'おはようございます', 'こんばんは', 'さようなら'],
      },
      {
        id: 'ja-u1-l1-a3',
        type: 'translate',
        prompt: 'Translate to English: "ありがとう" (Arigatou)',
        answer: 'Thank you',
      },
    ],
    aiTeacherPrompt: `You are a calm and welcoming Japanese teacher for beginners.
This lesson is called "Hello in Japanese".
Teach: こんにちは, おはようございます, こんばんは, さようなら, ありがとう, すみません.
For each word, say it clearly, provide the romanized pronunciation, and give its meaning.
Explain that Japanese greetings change based on time of day.
Speak slowly. Encourage the student to repeat after you. Be patient and supportive.`,
  },

  {
    id: 'ja-u1-l2',
    unitId: 'ja-unit-1',
    order: 2,
    title: 'Introduce Yourself',
    description: 'Say your name and where you are from in Japanese.',
    xpReward: 10,
    goal: 'Introduce yourself in simple Japanese.',
    vocabulary: [
      { word: '私の名前は', translation: 'My name is', pronunciation: 'Watashi no namae wa' },
      { word: '私は', translation: 'I am', pronunciation: 'Watashi wa' },
      { word: 'です', translation: '(polite ending)', pronunciation: 'Desu' },
      { word: 'から来ました', translation: 'I am from', pronunciation: 'Kara kimashita' },
    ],
    phrases: [
      {
        text: '私の名前はケンです。',
        translation: 'My name is Ken.',
        pronunciation: 'Watashi no namae wa Ken desu.',
      },
      {
        text: 'アメリカから来ました。',
        translation: 'I am from America.',
        pronunciation: 'Amerika kara kimashita.',
      },
      {
        text: 'よろしくお願いします。',
        translation: 'Please take care of me. / Nice to meet you.',
        pronunciation: 'Yoroshiku onegaishimasu.',
      },
    ],
    activities: [
      {
        id: 'ja-u1-l2-a1',
        type: 'multiple_choice',
        prompt: '"Watashi no namae wa" means:',
        answer: 'My name is',
        options: ['I am from', 'My name is', 'Nice to meet you', 'Goodbye'],
      },
      {
        id: 'ja-u1-l2-a2',
        type: 'translate',
        prompt: 'What does "よろしくお願いします" mean?',
        answer: 'Nice to meet you.',
        hint: 'It is used at the end of a self-introduction.',
      },
    ],
    aiTeacherPrompt: `You are a patient Japanese teacher for beginners.
This lesson is "Introduce Yourself" in Japanese.
Teach: 私の名前は, 私は, です, から来ました.
Demonstrate a full self-introduction: name and country.
Explain that "です" is a polite sentence ending always used in formal speech.
Encourage the student to try their own introduction with their real name and country.`,
  },

  // ══════════════════════════════════════════════════════════════════════════
  // JAPANESE — Unit 2: Numbers & Time
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'ja-u2-l1',
    unitId: 'ja-unit-2',
    order: 1,
    title: 'Numbers 1–10',
    description: 'Learn to count from one to ten in Japanese.',
    xpReward: 10,
    goal: 'Count from 1 to 10 in Japanese.',
    vocabulary: [
      { word: '一 (いち)', translation: 'one', pronunciation: 'ichi' },
      { word: '二 (に)', translation: 'two', pronunciation: 'ni' },
      { word: '三 (さん)', translation: 'three', pronunciation: 'san' },
      { word: '四 (し/よん)', translation: 'four', pronunciation: 'shi / yon' },
      { word: '五 (ご)', translation: 'five', pronunciation: 'go' },
      { word: '六 (ろく)', translation: 'six', pronunciation: 'roku' },
      { word: '七 (しち/なな)', translation: 'seven', pronunciation: 'shichi / nana' },
      { word: '八 (はち)', translation: 'eight', pronunciation: 'hachi' },
      { word: '九 (く/きゅう)', translation: 'nine', pronunciation: 'ku / kyuu' },
      { word: '十 (じゅう)', translation: 'ten', pronunciation: 'juu' },
    ],
    phrases: [
      { text: 'りんごが三つあります。', translation: 'There are three apples.', pronunciation: 'Ringo ga mittsu arimasu.' },
    ],
    activities: [
      {
        id: 'ja-u2-l1-a1',
        type: 'multiple_choice',
        prompt: 'What is "go" (ご) in English?',
        answer: 'five',
        options: ['four', 'five', 'six', 'seven'],
      },
      {
        id: 'ja-u2-l1-a2',
        type: 'translate',
        prompt: 'Translate to English: "juu" (十)',
        answer: 'ten',
      },
      {
        id: 'ja-u2-l1-a3',
        type: 'multiple_choice',
        prompt: 'How do you say "three" in Japanese?',
        answer: 'さん (san)',
        options: ['に (ni)', 'さん (san)', 'し (shi)', 'ご (go)'],
      },
    ],
    aiTeacherPrompt: `You are a clear and encouraging Japanese teacher for beginners.
This lesson is "Numbers 1–10" in Japanese.
Teach the numbers ichi through juu, both as kanji and their readings.
Count slowly from one to ten, say each number twice, and encourage repetition.
Note that four and seven have two readings (shi/yon, shichi/nana) — keep it simple for now.
End with a short counting quiz: ask "How do you say 8 in Japanese?"`,
  },

  // ══════════════════════════════════════════════════════════════════════════
  // HINDI — Unit 1: Basics & Greetings
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'hi-u1-l1',
    unitId: 'hi-unit-1',
    order: 1,
    title: 'Greetings & Namaste',
    description: 'Learn basic Hindi greetings and polite expressions.',
    xpReward: 10,
    goal: 'Say hello and express gratitude in Hindi.',
    vocabulary: [
      { word: 'नमस्ते', translation: 'Hello / Respectful greeting', pronunciation: 'Namaste' },
      { word: 'धन्यवाद', translation: 'Thank you', pronunciation: 'Dhanyavaad' },
      { word: 'हाँ', translation: 'Yes', pronunciation: 'Haan' },
      { word: 'नहीं', translation: 'No', pronunciation: 'Nahin' },
      { word: 'अलविदा', translation: 'Goodbye', pronunciation: 'Alvida' },
    ],
    phrases: [
      { text: 'आप कैसे हैं?', translation: 'How are you? (polite)', pronunciation: 'Aap kaise hain?' },
      { text: 'मैं ठीक हूँ।', translation: 'I am fine.', pronunciation: 'Main theek hoon.' },
    ],
    activities: [
      {
        id: 'hi-u1-l1-a1',
        type: 'multiple_choice',
        prompt: 'What does "नमस्ते" (Namaste) mean?',
        answer: 'Hello',
        options: ['Goodbye', 'Hello', 'Thank you', 'Please'],
      },
      {
        id: 'hi-u1-l1-a2',
        type: 'translate',
        prompt: 'Translate to Hindi: "Thank you"',
        answer: 'धन्यवाद',
      },
    ],
    aiTeacherPrompt: `You are a warm and patient Hindi teacher.
Teach the student the word "Namaste" and explain its cultural significance.
Cover: Namaste, Dhanyavaad, Haan, Nahin, Alvida.
Have the student repeat the words slowly.`,
  },
  {
    id: 'hi-u1-l2',
    unitId: 'hi-unit-1',
    order: 2,
    title: 'My Name',
    description: 'Introduce yourself and state your name in Hindi.',
    xpReward: 10,
    goal: 'Say your name in Hindi.',
    vocabulary: [
      { word: 'मेरा', translation: 'My', pronunciation: 'Mera' },
      { word: 'नाम', translation: 'Name', pronunciation: 'Naam' },
      { word: 'है', translation: 'Is / Am / Are (auxiliary)', pronunciation: 'Hai' },
      { word: 'आपका', translation: 'Your (polite)', pronunciation: 'Aapka' },
    ],
    phrases: [
      { text: 'मेरा नाम अमित है।', translation: 'My name is Amit.', pronunciation: 'Mera naam Amit hai.' },
      { text: 'आपका नाम क्या है?', translation: "What's your name?", pronunciation: 'Aapka naam kya hai?' },
    ],
    activities: [
      {
        id: 'hi-u1-l2-a1',
        type: 'translate',
        prompt: 'Translate to English: "मेरा नाम अमित है।风格"',
        answer: 'My name is Amit.',
      },
      {
        id: 'hi-u1-l2-a2',
        type: 'multiple_choice',
        prompt: 'How do you ask "What\'s your name?" in Hindi?',
        answer: 'आपका नाम क्या है?',
        options: ['आप कैसे हैं?', 'आपका नाम क्या है?', 'मैं ठीक हूँ।'],
      },
    ],
    aiTeacherPrompt: `You are a friendly Hindi teacher.
Explain how self-introduction works in Hindi: "Mera naam [name] hai".
Practice asking and answering names.`,
  },
  // HINDI — Unit 2: Common Objects
  {
    id: 'hi-u2-l1',
    unitId: 'hi-unit-2',
    order: 1,
    title: 'Everyday Objects',
    description: 'Learn names of common everyday objects in Hindi.',
    xpReward: 15,
    goal: 'Name common items in Hindi.',
    vocabulary: [
      { word: 'घर', translation: 'House / Home', pronunciation: 'Ghar' },
      { word: 'किताब', translation: 'Book', pronunciation: 'Kitaab' },
      { word: 'पानी', translation: 'Water', pronunciation: 'Paani' },
      { word: 'गाड़ी', translation: 'Car / Vehicle', pronunciation: 'Gaadi' },
    ],
    phrases: [
      { text: 'यह मेरा घर है।', translation: 'This is my house.', pronunciation: 'Yeh mera ghar hai.' },
      { text: 'मुझे पानी चाहिए।', translation: 'I want water.', pronunciation: 'Mujhe paani chahiye.' },
    ],
    activities: [
      {
        id: 'hi-u2-l1-a1',
        type: 'multiple_choice',
        prompt: 'What does "किताब" (Kitaab) mean?',
        answer: 'Book',
        options: ['House', 'Book', 'Water', 'Car'],
      },
    ],
    aiTeacherPrompt: `Teach vocabulary for basic objects: ghar, kitaab, paani, gaadi.
Provide simple sentences like "Yeh mera ghar hai" (This is my house).`,
  },

  // ══════════════════════════════════════════════════════════════════════════
  // GERMAN — Unit 1: Greetings & Basics
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'de-u1-l1',
    unitId: 'de-unit-1',
    order: 1,
    title: 'Hallo & Tschüss',
    description: 'Learn basic German greetings.',
    xpReward: 10,
    goal: 'Greet someone and say goodbye in German.',
    vocabulary: [
      { word: 'Hallo', translation: 'Hello' },
      { word: 'Tschüss', translation: 'Goodbye' },
      { word: 'Bitte', translation: 'Please / You\'re welcome' },
      { word: 'Danke', translation: 'Thank you' },
      { word: 'Guten Morgen', translation: 'Good morning' },
    ],
    phrases: [
      { text: 'Wie geht es dir?', translation: 'How are you?' },
      { text: 'Mir geht es gut, danke.', translation: 'I am doing well, thank you.' },
    ],
    activities: [
      {
        id: 'de-u1-l1-a1',
        type: 'multiple_choice',
        prompt: 'What is "Danke" in English?',
        answer: 'Thank you',
        options: ['Hello', 'Please', 'Thank you', 'Goodbye'],
      },
    ],
    aiTeacherPrompt: `Teach basic German greetings: Hallo, Tschüss, Bitte, Danke, Guten Morgen.
Explain that "Bitte" has multiple meanings (please, you're welcome).`,
  },
  {
    id: 'de-u1-l2',
    unitId: 'de-unit-1',
    order: 2,
    title: 'My Name is...',
    description: 'Introduce yourself in German.',
    xpReward: 10,
    goal: 'State your name and ask for someone else\'s name in German.',
    vocabulary: [
      { word: 'Ich heiße', translation: 'My name is' },
      { word: 'Wie heißt du?', translation: 'What is your name?' },
      { word: 'Ich bin', translation: 'I am' },
      { word: 'Wer bist du?', translation: 'Who are you?' },
    ],
    phrases: [
      { text: 'Ich heiße Lukas.', translation: 'My name is Lukas.' },
      { text: 'Wie heißt du?', translation: 'What is your name?' },
    ],
    activities: [
      {
        id: 'de-u1-l2-a1',
        type: 'translate',
        prompt: 'Translate to German: "My name is Lukas."',
        answer: 'Ich heiße Lukas.',
      },
    ],
    aiTeacherPrompt: `Teach introductions in German using "Ich heiße" and "Wie heißt du?".
Highlight the letter "ß" (Eszett) and its double-s sound.`,
  },
  // GERMAN — Unit 2: Family & Home
  {
    id: 'de-u2-l1',
    unitId: 'de-unit-2',
    order: 1,
    title: 'Family Members',
    description: 'Learn German words for family members.',
    xpReward: 15,
    goal: 'Identify family members in German.',
    vocabulary: [
      { word: 'die Mutter', translation: 'mother' },
      { word: 'der Vater', translation: 'father' },
      { word: 'der Bruder', translation: 'brother' },
      { word: 'die Schwester', translation: 'sister' },
    ],
    phrases: [
      { text: 'Das ist meine Mutter.', translation: 'This is my mother.' },
      { text: 'Das ist mein Vater.', translation: 'This is my father.' },
    ],
    activities: [
      {
        id: 'de-u2-l1-a1',
        type: 'multiple_choice',
        prompt: 'What does "die Mutter" mean?',
        answer: 'mother',
        options: ['mother', 'father', 'sister', 'brother'],
      },
    ],
    aiTeacherPrompt: `Teach basic family vocabulary in German: Mutter, Vater, Bruder, Schwester.
Briefly explain the grammatical genders (der, die, das) and how possessives change (mein vs. meine).`,
  },

  // ══════════════════════════════════════════════════════════════════════════
  // ITALIAN — Unit 1: Greetings & Introductions
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'it-u1-l1',
    unitId: 'it-unit-1',
    order: 1,
    title: 'Ciao & Buongiorno',
    description: 'Learn standard Italian greetings.',
    xpReward: 10,
    goal: 'Say hello and goodbye in Italian.',
    vocabulary: [
      { word: 'Ciao', translation: 'Hello / Goodbye' },
      { word: 'Buongiorno', translation: 'Good morning / Good day' },
      { word: 'Grazie', translation: 'Thank you' },
      { word: 'Per favore', translation: 'Please' },
      { word: 'Arrivederci', translation: 'Goodbye' },
    ],
    phrases: [
      { text: 'Come stai?', translation: 'How are you?' },
      { text: 'Sto bene, grazie.', translation: 'I am well, thank you.' },
    ],
    activities: [
      {
        id: 'it-u1-l1-a1',
        type: 'multiple_choice',
        prompt: 'What does "Grazie" mean?',
        answer: 'Thank you',
        options: ['Hello', 'Please', 'Thank you', 'Goodbye'],
      },
    ],
    aiTeacherPrompt: `Teach standard Italian greetings. Explain that "Ciao" is informal and works for both hello and goodbye.
Model pronunciation of "Grazie" with emphasis on the ending vowel.`,
  },
  {
    id: 'it-u1-l2',
    unitId: 'it-unit-1',
    order: 2,
    title: 'Mi Chiamo...',
    description: 'Introduce yourself in Italian.',
    xpReward: 10,
    goal: 'State your name in Italian.',
    vocabulary: [
      { word: 'Mi chiamo', translation: 'My name is' },
      { word: 'Come ti chiami?', translation: 'What is your name?' },
      { word: 'Piacere', translation: 'Nice to meet you' },
    ],
    phrases: [
      { text: 'Mi chiamo Marco.', translation: 'My name is Marco.' },
      { text: 'Piacere di conoscerti.', translation: 'Pleasure to meet you.' },
    ],
    activities: [
      {
        id: 'it-u1-l2-a1',
        type: 'translate',
        prompt: 'Translate to Italian: "My name is Marco."',
        answer: 'Mi chiamo Marco.',
      },
    ],
    aiTeacherPrompt: `Teach the student how to introduce themselves using "Mi chiamo".
Include "Piacere" as the common polite response.`,
  },
  // ITALIAN — Unit 2: Food & Dining
  {
    id: 'it-u2-l1',
    unitId: 'it-unit-2',
    order: 1,
    title: 'At the Cafe',
    description: 'Order basic items at an Italian cafe.',
    xpReward: 15,
    goal: 'Order food and drinks in Italian.',
    vocabulary: [
      { word: 'il caffè', translation: 'coffee' },
      { word: 'l’acqua', translation: 'water' },
      { word: 'il cornetto', translation: 'croissant' },
      { word: 'Vorrei', translation: 'I would like' },
    ],
    phrases: [
      { text: 'Vorrei un caffè, per favore.', translation: 'I would like a coffee, please.' },
    ],
    activities: [
      {
        id: 'it-u2-l1-a1',
        type: 'multiple_choice',
        prompt: 'What does "Vorrei" mean?',
        answer: 'I would like',
        options: ['I want', 'I would like', 'Please', 'Where is'],
      },
    ],
    aiTeacherPrompt: `Guide the student through ordering at a traditional Italian cafe.
Teach: caffè, acqua, cornetto, Vorrei.`,
  },

  // ══════════════════════════════════════════════════════════════════════════
  // PORTUGUESE — Unit 1: Basics & Greetings
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'pt-u1-l1',
    unitId: 'pt-unit-1',
    order: 1,
    title: 'Olá & Tchau',
    description: 'Learn basic Portuguese greetings.',
    xpReward: 10,
    goal: 'Greet others in Portuguese.',
    vocabulary: [
      { word: 'Olá', translation: 'Hello' },
      { word: 'Tchau', translation: 'Goodbye' },
      { word: 'Por favor', translation: 'Please' },
      { word: 'Obrigado / Obrigada', translation: 'Thank you (m/f)' },
      { word: 'Bom dia', translation: 'Good morning' },
    ],
    phrases: [
      { text: 'Tudo bem?', translation: 'How are you? / Is everything good?' },
      { text: 'Tudo bem, obrigado.', translation: 'Everything is good, thank you.' },
    ],
    activities: [
      {
        id: 'pt-u1-l1-a1',
        type: 'multiple_choice',
        prompt: 'How does a female say "Thank you" in Portuguese?',
        answer: 'Obrigada',
        options: ['Obrigado', 'Obrigada', 'Olá', 'Por favor'],
      },
    ],
    aiTeacherPrompt: `Teach basic Portuguese greetings.
Explain that the word for "Thank you" changes depending on the speaker's gender (Obrigado for men, Obrigada for women).`,
  },
  {
    id: 'pt-u1-l2',
    unitId: 'pt-unit-1',
    order: 2,
    title: 'Meu Nome é...',
    description: 'Learn to say your name in Portuguese.',
    xpReward: 10,
    goal: 'Introduce yourself in Portuguese.',
    vocabulary: [
      { word: 'Meu nome é', translation: 'My name is' },
      { word: 'Qual é o seu nome?', translation: 'What is your name?' },
      { word: 'Prazer', translation: 'Pleasure (nice to meet you)' },
    ],
    phrases: [
      { text: 'Meu nome é Julia.', translation: 'My name is Julia.' },
      { text: 'Muito prazer.', translation: 'Nice to meet you.' },
    ],
    activities: [
      {
        id: 'pt-u1-l2-a1',
        type: 'translate',
        prompt: 'Translate to Portuguese: "My name is Julia."',
        answer: 'Meu nome é Julia.',
      },
    ],
    aiTeacherPrompt: `Introduce self-introductions in Portuguese.
Teach "Meu nome é" and the friendly response "Prazer" or "Muito prazer".`,
  },
  // PORTUGUESE — Unit 2: Everyday Vocabulary
  {
    id: 'pt-u2-l1',
    unitId: 'pt-unit-2',
    order: 1,
    title: 'Numbers 1–5',
    description: 'Learn numbers 1 to 5 in Portuguese.',
    xpReward: 15,
    goal: 'Count from 1 to 5 in Portuguese.',
    vocabulary: [
      { word: 'um', translation: 'one' },
      { word: 'dois', translation: 'two' },
      { word: 'três', translation: 'three' },
      { word: 'quatro', translation: 'four' },
      { word: 'cinco', translation: 'five' },
    ],
    phrases: [
      { text: 'Eu tenho dois cães.', translation: 'I have two dogs.' },
    ],
    activities: [
      {
        id: 'pt-u2-l1-a1',
        type: 'multiple_choice',
        prompt: 'What is "três" in English?',
        answer: 'three',
        options: ['two', 'three', 'four', 'five'],
      },
    ],
    aiTeacherPrompt: `Count from one to five in Portuguese.
Teach pronunciation of um, dois, três, quatro, cinco.`,
  },

  // ══════════════════════════════════════════════════════════════════════════
  // ENGLISH — Unit 1: Basics & Greetings
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 'en-u1-l1',
    unitId: 'en-unit-1',
    order: 1,
    title: 'Hello & Welcome',
    description: 'Learn standard English greetings.',
    xpReward: 10,
    goal: 'Greet someone in English.',
    vocabulary: [
      { word: 'Hello', translation: 'Hola / Bonjour / नमस्ते' },
      { word: 'Goodbye', translation: 'Adiós / Au revoir / अलविदा' },
      { word: 'Please', translation: 'Por favor / S\'il vous plaît / कृपया' },
      { word: 'Thank you', translation: 'Gracias / Merci / धन्यवाद' },
    ],
    phrases: [
      { text: 'How are you?', translation: '¿Cómo estás? / Comment ça va?' },
      { text: 'I am fine, thank you.', translation: 'Estoy bien, gracias. / Ça va bien, merci.' },
    ],
    activities: [
      {
        id: 'en-u1-l1-a1',
        type: 'multiple_choice',
        prompt: 'What is the standard greeting in English?',
        answer: 'Hello',
        options: ['Goodbye', 'Please', 'Hello', 'Thank you'],
      },
    ],
    aiTeacherPrompt: `Teach basic English greetings to non-native speakers.
Focus on clear pronunciation of "Hello", "Goodbye", "Please", and "Thank you".`,
  },
  {
    id: 'en-u1-l2',
    unitId: 'en-unit-1',
    order: 2,
    title: 'My Name is...',
    description: 'Introduce yourself in English.',
    xpReward: 10,
    goal: 'Introduce yourself in English.',
    vocabulary: [
      { word: 'My name is', translation: 'Me llamo / Je m\'appelle' },
      { word: 'What is your name?', translation: '¿Cómo te llamas? / Comment vous appelez-vous?' },
      { word: 'Nice to meet you', translation: 'Mucho gusto / Enchanté' },
    ],
    phrases: [
      { text: 'My name is John.', translation: 'Mi nombre es John.' },
      { text: 'Nice to meet you.', translation: 'Gusto en conocerte.' },
    ],
    activities: [
      {
        id: 'en-u1-l2-a1',
        type: 'translate',
        prompt: 'Translate: "My name is John."',
        answer: 'My name is John.',
      },
    ],
    aiTeacherPrompt: `Introduce yourself in English. Speak clearly and explain how to ask for another person's name.`,
  },
  // ENGLISH — Unit 2: Common Objects
  {
    id: 'en-u2-l1',
    unitId: 'en-unit-2',
    order: 1,
    title: 'Everyday Objects',
    description: 'Learn names of common everyday objects in English.',
    xpReward: 15,
    goal: 'Identify common items in English.',
    vocabulary: [
      { word: 'house', translation: 'casa / maison / घर' },
      { word: 'book', translation: 'libro / livre / किताब' },
      { word: 'water', translation: 'agua / eau / पानी' },
      { word: 'dog', translation: 'perro / chien / कुत्ता' },
    ],
    phrases: [
      { text: 'This is a book.', translation: 'Este es un libro.' },
    ],
    activities: [
      {
        id: 'en-u2-l1-a1',
        type: 'multiple_choice',
        prompt: 'What does "book" mean?',
        answer: 'libro / livre / किताब',
        options: ['casa / maison', 'libro / livre', 'agua / eau', 'perro / chien'],
      },
    ],
    aiTeacherPrompt: `Teach basic English objects: house, book, water, dog.`,
  },
];

/**
 * Helper: get all lessons for a given unit, sorted by order.
 */
export function getLessonsByUnit(unitId: string): Lesson[] {
  return lessons
    .filter((l) => l.unitId === unitId)
    .sort((a, b) => a.order - b.order);
}

/**
 * Helper: find a lesson by its id.
 */
export function getLessonById(id: string): Lesson | undefined {
  return lessons.find((l) => l.id === id);
}

/**
 * Helper: get all lessons for a language (via unitId prefix convention).
 * Useful for searching across an entire language course.
 */
export function getLessonsByLanguage(languageId: string): Lesson[] {
  return lessons.filter((l) => l.unitId.startsWith(languageId));
}
