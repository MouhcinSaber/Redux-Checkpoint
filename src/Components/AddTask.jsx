import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { createTask } from '../reducer';

export default function Addtask() {

    const [task, setTask] = useState([]);

    const dispatch = useDispatch()
    const NumOfSelectedtasks = useSelector(state => state.task.tasks);
    function handleChange(e) {
        setTask(e.target.value);
    }
    return (
        <div>
            <button onClick={() => dispatch(createTask({
                id: Math.random(),
                description: task,
                done: false
            }))}>
                What's next ?
            </button>
            <form>
                <input
                    type="text"
                    value={task}
                    onChange={handleChange}
                    placeholder="Enter your task"
                    className="border rounded p-2 flex-1"
                />
            </form>
        </div>
    )
}
