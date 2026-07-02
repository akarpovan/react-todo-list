import { useState } from "react"

export function NewTodoForm({ onSubmit }) {
    const [newItem, setNewItem] = useState("")
    const [error, setError] = useState("")   // new state for message

    function handleSubmit(e) {
        e.preventDefault()
        if (newItem === "") return

        const success = onSubmit(newItem)   // now addTodo must return true/false
        if (success === false) {
            setError(`"${newItem}" already exists`)
            return
        }

        setError("")

        setNewItem("")
    }

    return <form onSubmit={handleSubmit} className="new-item-form">
        <div className="form-row">
            <label htmlFor="item">New Item</label>
            <input
                value={newItem}
                onChange={e => setNewItem(e.target.value)}
                type="text"
                id="item" />
        </div>
        {error && <p className="error">{error}</p>}   {/* show the error */}
        <button className="btn">Add</button>
    </form>

}