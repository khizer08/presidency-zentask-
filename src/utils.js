export const HIGH_PRIORITY_KEYWORDS = [
  'exam', 'deadline', 'urgent', 'test', 'asap', 'due', 'overdue', 'critical',
  'immediately', 'emergency', 'final', 'submit', 'presentation', 'meeting', 'interview'
]

export function parseAndPrioritizeTasks(rawText) {
  const lines = rawText
    .split(/[\n,\s]+/)
    .map(t => t.trim())
    .filter(t => t.length > 1)

  const tasks = lines.map((text, idx) => {
    const lower = text.toLowerCase()
    const isHigh = HIGH_PRIORITY_KEYWORDS.some(k => lower.includes(k))
    return {
      id: `task-${Date.now()}-${idx}`,
      text,
      priority: isHigh ? 'high' : 'normal',
      completed: false,
      expanded: false,
      steps: null,
    }
  })

  return [...tasks.filter(t => t.priority === 'high'), ...tasks.filter(t => t.priority === 'normal')]
}

export function generateMicroSteps(taskText) {
  const lower = taskText.toLowerCase()
  if (lower.includes('study') || lower.includes('exam') || lower.includes('test') || lower.includes('revise')) {
    return [
      { id: 1, text: 'Revise just 1 topic — keep it small', done: false },
      { id: 2, text: 'Solve 5 practice questions', done: false },
      { id: 3, text: 'Take a 5 min break, then reassess', done: false },
    ]
  }
  if (lower.includes('project') || lower.includes('code') || lower.includes('build') || lower.includes('develop') || lower.includes('app')) {
    return [
      { id: 1, text: 'Research and gather context for 10 mins', done: false },
      { id: 2, text: 'Plan the structure — write it down', done: false },
      { id: 3, text: 'Write the first small draft or prototype', done: false },
    ]
  }
  if (lower.includes('write') || lower.includes('essay') || lower.includes('report') || lower.includes('draft')) {
    return [
      { id: 1, text: 'Write a rough outline (3 bullet points)', done: false },
      { id: 2, text: 'Set a timer: write for just 10 minutes', done: false },
      { id: 3, text: 'Review and pick the one best sentence', done: false },
    ]
  }
  return [
    { id: 1, text: 'Open all the necessary tools or files', done: false },
    { id: 2, text: 'Work on it for just 5 minutes', done: false },
    { id: 3, text: 'Re-evaluate — is it still scary?', done: false },
  ]
}

export function getMotivationalText(completed, total) {
  if (total === 0) return "Let's get started!"
  const pct = completed / total
  if (pct === 0) return "Every journey starts with the first step 🌱"
  if (pct < 0.3) return "You're moving — keep going! 💫"
  if (pct < 0.6) return "Solid progress. You're doing great 🌊"
  if (pct < 1) return "Almost there! The finish line is close ✨"
  return "You cleared it all. Be proud! 🎉"
}

export function saveToStorage(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)) } catch (_) {}
}

export function loadFromStorage(key, fallback = null) {
  try {
    const v = localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch (_) { return fallback }
}
