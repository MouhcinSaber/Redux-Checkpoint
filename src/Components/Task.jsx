import React, { useState } from 'react'
import { completedTask, editTask } from '../reducer';
import { useDispatch } from 'react-redux';

export default function Task({ completed }) {
    const [done, setDone] = useState(completed.description)
    function handleChange(e) {
        setDone(e.target.value);
    }
    const dispatch = useDispatch()

    return (
        <div>
            <input
                type="text"
                value={done}
                onChange={handleChange}
                placeholder="Enter your task"
                className="border rounded p-2 flex-1"
            />
            <button onClick={() => dispatch(editTask({
                id: completed.id,
                description: done,
            }))}
            >edit</button>
            <button onClick={() => dispatch(completedTask({
                id: completed.id
            }))}
            >{completed.done ? 'Done' : 'NotYet'}</button>

        </div>
    )
}
