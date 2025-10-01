import React from 'react'
import { useSelector } from 'react-redux';
import Task from './Task';

export default function () {
    const NumOfSelectedtasks = useSelector(state => state.task.tasks);
    
    return (
        <div>
            <ul className="list-disc pl-5 space-y-1">
                {NumOfSelectedtasks.map((task, index) => (
                    <li key={index} className="border-b pb-1">
                    <Task completed={task}/>
                        
                    </li>

                ))}
            </ul>

        </div>
    )
}
