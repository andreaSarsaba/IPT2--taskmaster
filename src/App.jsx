import { useState } from "react"
import './App.css'
function App() {
const [inputValue, setInputValue] = useState("")
const [tasks, setTasks] = useState([])

const addTask = () => {
if (inputValue.trim() === "") return
setTasks([...tasks, inputValue])
setInputValue("")
}

const deleteTask = (indexToDelete) => {
setTasks(tasks.filter((_, index) => index !== indexToDelete))
}

return (
<div className="min-h-screen flex flex-col items-center p-5 bg-gray-100">
<h1 className="text-3xl font-bold mb-4">TaskMaster📝</h1>

<div className="flex gap-2 mb-4">
<input
type="text"
value={inputValue}
onChange={(e) => setInputValue(e.target.value)}
onKeyDown={(e) => e.key === "Enter" && addTask()}
className="border p-2 rounded"
placeholder="Enter a task"
/>
<button
onClick={addTask}
className="bg-blue-500 text-white px-4 rounded"
>
Add
</button>
</div>

<ul className="w-full max-w-md">
{tasks.map((task, index) => (
<li
key={index}
className="flex justify-between bg-white p-2 mb-2 rounded"
>
{task}
<button
onClick={() => deleteTask(index)}
className="text-red-500"
>
Delete
</button>
</li>
))}
</ul>

<p className="mt-4">
You have {tasks.length} pending tasks.
</p>
</div>
)
}

export default App