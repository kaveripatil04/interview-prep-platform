import { useEffect, useState } from 'react'
import AddQuestion from './AddQuestion'

export default function App() {
  const [topics, setTopics] = useState([])
  const [selected, setSelected] = useState(null)
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState({})
  const [status, setStatus] = useState({})
  const [history, setHistory] = useState({})
  const [shown, setShown] = useState({})

  useEffect(() => {
    fetch('/api/topics').then(r => r.json()).then(setTopics)
  }, [])

  async function showQuestions(id) {
    setSelected(id)
    const r = await fetch(`/api/questions?topicId=${id}`)
    setQuestions(await r.json())
  }

  async function loadHistory(id) {
    const r = await fetch(`/api/answers?questionId=${id}`)
    const data = await r.json()
    setHistory(h => ({ ...h, [id]: data }))
  }

  async function save(id) {
    const r = await fetch('/api/answers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ questionId: id, answerText: answers[id] })
    })
    setStatus(s => ({ ...s, [id]: r.ok ? 'Saved!' : 'Not saved' }))
    if (r.ok) loadHistory(id)
  }

  return (
    <main>
      <h1>Interview Preparation</h1>
      <p className="subtitle">Choose a topic and practise your answers</p>

      <div className="topics">
        {topics.map(t => (
          <button key={t.id} className={selected === t.id ? 'active' : ''}
            onClick={() => showQuestions(t.id)}>{t.name}</button>
        ))}
      </div>

      {questions.map(q => (
        <section key={q.id}>
          <span className="tag">{q.difficulty}</span>
          <h2>{q.questionText}</h2>
          <textarea rows="4" placeholder="Write your answer here..."
            value={answers[q.id] || ''}
            onChange={e => setAnswers({ ...answers, [q.id]: e.target.value })} />
          <button className="primary" onClick={() => save(q.id)}>Save</button>
          <button onClick={() => loadHistory(q.id)}>History</button>
          <button onClick={() => setShown({ ...shown, [q.id]: !shown[q.id] })}>
            {shown[q.id] ? 'Hide' : 'Show'} Model Answer
          </button>
          <span> {status[q.id]}</span>

          {shown[q.id] && <p className="old"><b>Model answer:</b> {q.modelAnswer || 'Not added yet.'}</p>}
          {history[q.id]?.length === 0 && <p>No answers yet.</p>}
          {history[q.id]?.map(a => <p key={a.id} className="old">{a.answerText}</p>)}
        </section>
      ))}
      <AddQuestion topics={topics} onAdded={showQuestions} />
    </main>
  )
}