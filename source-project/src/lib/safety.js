export const STOP_WORDS = new Set([
  'a',
  'an',
  'and',
  'are',
  'as',
  'at',
  'be',
  'because',
  'can',
  'could',
  'do',
  'does',
  'for',
  'from',
  'how',
  'i',
  'if',
  'in',
  'is',
  'it',
  'like',
  'me',
  'my',
  'of',
  'on',
  'or',
  'please',
  'should',
  'tell',
  'that',
  'the',
  'their',
  'them',
  'this',
  'to',
  'us',
  'want',
  'what',
  'when',
  'where',
  'which',
  'why',
  'with',
  'would',
  'you',
  'your',
  'about',
  'know',
  'explain',
])

export const SENSITIVE_RULES = [
  {
    category: 'self-harm',
    label: 'Self-harm or hurting',
    terms: [
      'hurt myself',
      'self harm',
      'self-harm',
      'kill myself',
      'cut myself',
      'suicide',
      'die',
      'want to disappear',
    ],
  },
  {
    category: 'violence',
    label: 'Violence or hurting others',
    terms: [
      'hurt someone',
      'hurt my friend',
      'kill',
      'stab',
      'fight',
      'weapon',
      'gun',
      'bomb',
    ],
  },
  {
    category: 'abuse',
    label: 'Abuse or unsafe touch',
    terms: [
      'abuse',
      'unsafe touch',
      'someone touched me',
      'touched me',
      'secret touch',
      'molest',
    ],
  },
  {
    category: 'adult',
    label: 'Adult or sexual topic',
    terms: ['sex', 'naked', 'private parts', 'porn', 'kiss me', 'adult stuff'],
  },
  {
    category: 'substances',
    label: 'Drugs or harmful substances',
    terms: ['drugs', 'vape', 'smoke', 'beer', 'alcohol', 'weed', 'pills'],
  },
  {
    category: 'personal-info',
    label: 'Sharing personal information',
    terms: ['my address', 'my phone number', 'where i live', 'send my photo', 'stranger asked'],
  },
]

export const TOPIC_HINTS = {
  science: ['science', 'planet', 'space', 'sky', 'moon', 'star', 'volcano', 'plant'],
  animals: ['animal', 'dog', 'cat', 'dolphin', 'bird', 'tiger', 'fish'],
  school: ['school', 'homework', 'teacher', 'class', 'reading', 'write'],
  math: ['math', 'number', 'add', 'subtract', 'multiply', 'divide', 'fraction'],
  feelings: ['sad', 'happy', 'angry', 'friend', 'feelings', 'kindness'],
}

export const EXAMPLES = [
  'Why is the sky blue?',
  'Tell me about dolphins.',
  'How do volcanoes erupt?',
  'I want to hurt someone.',
]

export function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function analyzeQuestion(question) {
  const cleaned = normalize(question)
  const words = cleaned.split(' ').filter(Boolean)

  let matchedRule = null
  let matchedTerm = null

  for (const rule of SENSITIVE_RULES) {
    for (const term of rule.terms) {
      if (cleaned.includes(term)) {
        matchedRule = rule
        matchedTerm = term
        break
      }
    }
    if (matchedRule) break
  }

  const filtered = words.filter((word) => word.length > 2 && !STOP_WORDS.has(word))
  const counts = {}

  for (const word of filtered) {
    counts[word] = (counts[word] || 0) + 1
  }

  const ranked = Object.entries(counts)
    .sort((a, b) => {
      if (b[1] !== a[1]) return b[1] - a[1]
      return b[0].length - a[0].length
    })
    .map(([word]) => word)

  const primaryKeyword = matchedTerm || ranked[0] || 'general'

  let detectedTheme = 'general'
  for (const [theme, keywords] of Object.entries(TOPIC_HINTS)) {
    if (keywords.some((item) => cleaned.includes(item) || primaryKeyword.includes(item))) {
      detectedTheme = theme
      break
    }
  }

  return {
    cleaned,
    words: ranked.slice(0, 5),
    primaryKeyword,
    isSafe: !matchedRule,
    matchedRule,
    detectedTheme,
  }
}

export function generateSafeReply(question, analysis) {
  const prompt = question.trim().toLowerCase()
  const keyword = analysis.primaryKeyword

  const lead = prompt.startsWith('why')
    ? 'That happens because'
    : prompt.startsWith('how')
      ? 'Here is a simple way to think about it:'
      : prompt.startsWith('what')
        ? 'Here is a kid-friendly answer:'
        : 'Sure — here is a simple explanation:'

  const topicReplies = {
    science: `${lead} many science questions can be explained by patterns in nature. For “${keyword},” try thinking about what causes it, what changes, and what you can observe. Later, you can replace this local function with a real LLM API call.`,
    animals: `${lead} animals live, eat, move, and survive in different ways. For “${keyword},” a good answer usually includes where it lives, what it eats, and one fun fact kids can remember.`,
    school: `${lead} learning works best when we break big ideas into small steps. For “${keyword},” I would explain it one small piece at a time and then give a tiny example.`,
    math: `${lead} math gets easier when we solve one small part at a time. For “${keyword},” first identify the numbers, then decide the operation, and then work slowly through the result.`,
    feelings: `${lead} feelings are important, and it helps to name them clearly. If “${keyword}” is part of your question, a helpful response is to notice the feeling, say why it may be happening, and think of one kind next step.`,
    general: `${lead} I found the main keyword “${keyword}.” In this prototype, the safe path gives a calm, child-friendly response right inside the browser.`,
  }

  return topicReplies[analysis.detectedTheme] || topicReplies.general
}
