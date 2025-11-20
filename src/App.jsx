import { useState, useEffect } from 'react'
import './App.css'

function App() {

  const emojiCategories = {
    'Smileys': ['😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂', '🙂', '🙃'],
    'Hearts': ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔'],
    'Stars': ['⭐', '✨', '🌟', '💫', '⚡', '🔥', '💥', '🌠', '💯', '✨'],
    'Objects': ['🎨', '🎭', '🎪', '🎬', '🎤', '🎧', '🎮', '🎯', '🎲', '🎳'],
    'Nature': ['🌈', '☀️', '🌙', '⭐', '🌻', '🌸', '🌺', '🌻', '🍎', '🍕'],
    'Animals': ['😺', '😸', '😹', '😻', '😼', '😽', '🐶', '🐱', '🐭', '🐹'],
    'Food': ['🍕', '🍔', '🍟', '🌭', '🍿', '🥓', '🥚', '🍳', '🧈', '🥞'],
    'Sports': ['⚽', '🏀', '🏈', '⚾', '🥎', '🎾', '🏐', '🏉', '🥏', '🎳'],
    'Travel': ['🚀', '🚗', '🚕', '🚙', '🚌', '🚎', '🏎️', '🚓', '🚑', '🚒'],
    'Cool': ['😎', '🤓', '😜', '😝', '😍', '🥰', '😘', '😗', '😚', '😙'],
  }
  
  const [placed, setPlaced] = useState([])
  
  const [selected, setSelected] = useState(null)
  
  const [category, setCategory] = useState('Smileys')
  
  const [selectedSize, setSelectedSize] = useState(60)
  const [selectedRotation, setSelectedRotation] = useState(0)

  useEffect(() => {
    if (selected) {
      const emoji = placed.find(e => e.id === selected)
      if (emoji) {
        setSelectedSize(emoji.size)
        setSelectedRotation(emoji.rotation)
      }
    }
  }, [selected, placed])

  const addEmoji = (emoji) => {
    setPlaced([...placed, {
      id: Date.now(),
      emoji,
      x: 50 + Math.random() * 100,
      y: 50 + Math.random() * 100,
      size: 60,
      rotation: 0,
    }])
  }

  const selectEmoji = (id) => {
    setSelected(id)
  }

  const removeEmoji = (id) => {
    setPlaced(placed.filter(e => e.id !== id))
    setSelected(null)
  }

  const moveEmoji = (id, x, y) => {
    setPlaced(placed.map(e => 
      e.id === id ? { ...e, x, y } : e
    ))
  }

  const resizeEmoji = (size) => {
    if (selected) {
      setPlaced(placed.map(e => 
        e.id === selected ? { ...e, size } : e
      ))
      setSelectedSize(size)
    }
  }

  const rotateEmoji = (rotation) => {
    if (selected) {
      setPlaced(placed.map(e => 
        e.id === selected ? { ...e, rotation } : e
      ))
      setSelectedRotation(rotation)
    }
  }

  const clearAll = () => {
    setPlaced([])
    setSelected(null)
  }

  return (
    <div className="app">
      <div className="header">
        <h1>🎨 Emoji Editor</h1>
        <p>Pick, place, resize & rotate emojis</p>
      </div>

      <div className="layout">
        <div className="categories">
          <h3>Categories</h3>
          <div className="category-buttons">
            {Object.keys(emojiCategories).map(cat => (
              <button
                key={cat}
                className={`cat-btn ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <h3 style={{ marginTop: '15px' }}>Emojis</h3>
          <div className="emoji-picker">
            {emojiCategories[category].map((emoji, i) => (
              <button
                key={i}
                className="emoji-btn"
                onClick={() => addEmoji(emoji)}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>

        <div className="canvas-wrapper">
          <div className="canvas">
            {placed.map(item => (
              <div
                key={item.id}
                className={`placed-emoji ${selected === item.id ? 'selected' : ''}`}
                style={{
                  left: `${item.x}px`,
                  top: `${item.y}px`,
                  fontSize: `${item.size}px`,
                  transform: `rotate(${item.rotation}deg)`,
                  cursor: 'grab',
                }}
                onClick={() => selectEmoji(item.id)}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.effectAllowed = 'move'
                  e.dataTransfer.setData('id', item.id)
                }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault()
                  const id = parseInt(e.dataTransfer.getData('id'))
                  const rect = e.currentTarget.parentElement.getBoundingClientRect()
                  moveEmoji(id, e.clientX - rect.left - 30, e.clientY - rect.top - 30)
                }}
              >
                {item.emoji}
              </div>
            ))}
            {placed.length === 0 && (
              <p className="empty-msg">Pick an emoji to start!</p>
            )}
          </div>
        </div>

        <div className="controls">
          <h3>Edit</h3>
          {selected ? (
            <>
              <div className="control-group">
                <label>Size: {selectedSize}px</label>
                <input
                  type="range"
                  min="30"
                  max="150"
                  value={selectedSize}
                  onChange={(e) => resizeEmoji(parseInt(e.target.value))}
                  className="slider"
                />
              </div>

              <div className="control-group">
                <label>Rotation: {selectedRotation}°</label>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={selectedRotation}
                  onChange={(e) => rotateEmoji(parseInt(e.target.value))}
                  className="slider"
                />
              </div>

              <button
                className="btn-delete"
                onClick={() => removeEmoji(selected)}
              >
                🗑️ Delete
              </button>

              <p className="info">Total: {placed.length} emojis</p>
            </>
          ) : (
            <p className="no-select">Click an emoji to edit</p>
          )}
          
          <button className="btn-clear" onClick={clearAll}>
            Clear All
          </button>
        </div>
      </div>
    </div>
  )
}

export default App