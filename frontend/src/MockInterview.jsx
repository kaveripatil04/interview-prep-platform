import { useEffect, useState } from 'react'

export default function MockInterview({ topics }) {
  const [topicId, setTopicId] = useState('')
  const [question, setQuestion] = useState(null)
  const [answer, setAnswer] = useState('')
  const [left, setLeft] = useState(0)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (left <= 0) return
    const timer = setTimeout(() => setLeft(left - 1), 1000)
    return () => clearTimeout(timer)
  }, [left])

  async function next() {
    if (!topicId) return setMessage('Choose a topic')
    const r = await fetch(`/api/questions?topicId=${topicId}`)
    let list = await r.json()
    if (list.length > 1) list = list.filter(q => q.id !== question?.id)
    if (list.length === 0) {
      setQuestion(null)
      setLeft(0)
      return setMessage('No questions in this topic')
    }
    setQuestion(list[Math.floor(Math.random() * list.length)])
    setAnswer('')
    setMessage('')
    setLeft(120)
  }

  async function save() {
    const r = await fetch('/api/answers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ questionId: question.id, answerText: answer })
    })
    setMessage(r.ok ? 'Saved!' : 'Not saved')
    if (r.ok) setLeft(0)
  }

  return (
    <section>
      <h2>Mock Interview</h2>
      <select value={topicId} onChange={e => {
        setTopicId(e.target.value)
        setQuestion(null)
        setLeft(0)
        setMessage('')
      }}>
        <option value="">Choose topic</option>
        {topics.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
      </select>
      <button className="primary" onClick={next}>Random Question</button>

      {question && (
        <div>
          <h2>{question.questionText}</h2>
          <p>Time left: {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</p>
          <textarea rows="4" value={answer} onChange={e => setAnswer(e.target.value)} />
          <button onClick={save}>Save Answer</button>
        </div>
      )}
      <p>{message}</p>
    </section>
  )
}