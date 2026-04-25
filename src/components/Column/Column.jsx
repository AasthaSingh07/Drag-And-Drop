import React from 'react'
import { Droppable } from 'react-beautiful-dnd'
import * as C from './Column.style'
import { TaskList } from './Column.style'
import '../scroll.css'
import Task from '../Task/Task'

export default function Column({ title, tasks, id}) {
  return (
    <C.Container className='column'>
        <C.Title>{title}</C.Title>
        <Droppable droppableId={id}>
            {(provided, snapshot)=> (
            <C.TaskList
                ref={provided.innerRef}
                {...provided.droppableProps}
                isDraggingOver={snapshot.isDraggingOver}>
                    {tasks.map((task, index) => (<Task key={task.id} task={task} index={index}/>))}
                    {provided.placeholder}
                </C.TaskList>
            )}

        </Droppable>
      
    </C.Container>
  )
}
