import { useEffect, useState } from 'react'
import AddQuestion from './AddQuestion'
import MockInterview from './MockInterview'

export default function App() {
  const [topics, setTopics] = useState([])
  const [selected, setSelected] = useState(null)
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState({})
  const [status, setStatus] = useState({})
  const [history, setHistory] = useState({})
  const [shown, setShown] = useState({})
  const [editing, setEditing] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetch('/api/topics').then(r => r.json()).then(setTopics)
  }, [])

  async function showQuestions(id) {
    setSelected(id)
    setEditing(null)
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

  async function update() {
    if (!editing.questionText.trim()) return alert('Question is empty')
    const r = await fetch(`/api/questions/${editing.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editing)
    })
    if (r.ok) showQuestions(selected)
    else alert('Not updated')
  }

  async function remove(id) {
    if (!window.confirm('Delete this question and its answers?')) return
    const r = await fetch(`/api/questions/${id}`, { method: 'DELETE' })
    if (r.ok) {
      showQuestions(selected)
      setMessage('Question deleted!')
      setTimeout(() => setMessage(''), 3000)
    } else alert('Not deleted')
  }

  const change = e => setEditing({ ...editing, [e.target.name]: e.target.value })

  return (
    <main>
      <h1>Interview Preparation</h1>
      <p className="subtitle">Choose a topic and practise your answers</p>
	
      <MockInterview topics={topics} />
      <div className="topics">
        {topics.map(t => (
          <button key={t.id} className={selected === t.id ? 'active' : ''}
            onClick={() => showQuestions(t.id)}>{t.name}</button>
        ))}
      </div>
      {message && <p className="old">{message}</p>}
      {questions.map(q => editing?.id === q.id ? (
        <section key={q.id}>
          <h2>Edit Question</h2>
          <select name="difficulty" value={editing.difficulty} onChange={change}>
            <option>EASY</option>
            <option>MEDIUM</option>
            <option>HARD</option>
          </select>
          <p><textarea name="questionText" value={editing.questionText} onChange={change} /></p>
          <textarea name="modelAnswer" value={editing.modelAnswer || ''} onChange={change} />
          <button className="primary" onClick={update}>Update</button>
          <button onClick={() => setEditing(null)}>Cancel</button>
        </section>
      ) : (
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
          <button onClick={() => setEditing(q)}>Edit</button>
          <button onClick={() => remove(q.id)}>Delete</button>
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