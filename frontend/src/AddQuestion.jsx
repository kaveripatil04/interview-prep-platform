import { useState } from 'react'

export default function AddQuestion({ topics, onAdded }) {
  const empty = { topicId: '', difficulty: 'EASY', questionText: '', modelAnswer: '' }
  const [form, setForm] = useState(empty)
  const [message, setMessage] = useState('')

  const change = e => setForm({ ...form, [e.target.name]: e.target.value })

  async function add() {
    if (!form.topicId || !form.questionText.trim()) {
      setMessage('Choose a topic and type a question')
      return
    }
    const r = await fetch('/api/questions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    if (!r.ok) {
      setMessage('Not added')
      return
    }
    setMessage('Question added!')
    onAdded(Number(form.topicId))
    setForm(empty)
  }

  return (
    <section>
      <h2>Add a Question</h2>
      <select name="topicId" value={form.topicId} onChange={change}>
        <option value="">Choose topic</option>
        {topics.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
      </select>{' '}
      <select name="difficulty" value={form.difficulty} onChange={change}>
        <option>EASY</option>
        <option>MEDIUM</option>
        <option>HARD</option>
      </select>
      <p><textarea name="questionText" placeholder="Question" value={form.questionText} onChange={change} /></p>
      <textarea name="modelAnswer" placeholder="Model answer" value={form.modelAnswer} onChange={change} />
      <button className="primary" onClick={add}>Add Question</button> {message}
    </section>
  )
}