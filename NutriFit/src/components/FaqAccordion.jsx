import { useState } from 'react'

export default function FaqAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(
    items.findIndex((item) => item.openByDefault)
  )

  const toggle = (index) => {
    setOpenIndex((current) => (current === index ? -1 : index))
  }

  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const isOpen = openIndex === index
        return (
          <div className={`faq-item${isOpen ? ' open' : ''}`} key={item.question}>
            <button
              className="faq-question"
              aria-expanded={isOpen}
              onClick={() => toggle(index)}
            >
              <span>{item.question}</span>
              <span className="faq-icon">{isOpen ? '−' : '+'}</span>
            </button>
            <div className="faq-answer">
              <p>{item.answer}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
