import React, { useEffect, useState } from 'react'
import {DragDropContext} from 'react-beautiful-dnd'
import * as KB from './KanbanBoard.style'
import Column from '../Column/Column';

export default function KanbanBoard() {
    const [completed, setCompleted] = useState([]);
    const [incomplete, setIncomplete] = useState([]);

    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/todos')
      .then(response => response.json())
      .then(json => {
        setCompleted(json.filter(task => task.completed));
        setIncomplete(json.filter(task => !task.completed));
      })

    },[])

    
    function findItemById(id, items) {
        return items.find((item) => item.id == id);
    }

    function removeItemById(id, items) {
        return items.filter((item) => item.id != id);
    }

    const handleDragEnd = (result) => {
        const { source, destination, draggableId } = result;
        if(source.droppableId === destination.droppableId) return;
        //REMOVE FROM SOURCE ARRAY
        if(source.droppableId === "2"){
            setCompleted(removeItemById(draggableId,completed));
        }else {
            setIncomplete(removeItemById(draggableId,incomplete));
        } 
        //GET ITEM
        const task = findItemById(draggableId, [...incomplete, ...completed]);

        //ADD ITEM
        if(destination.droppableId === "2"){
            setCompleted([{ ...task, completed: !task.completed}, ...completed]);
        }else {
            setIncomplete([{ ...task, completed: !task.completed}, ...incomplete]);
        } 

        
    }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
        <KB.Heading>PROGRESS BOARD</KB.Heading>
        <KB.MainDiv>
            <Column title={"TO DO"} tasks={incomplete} id={"1"} />
            <Column title={"DONE"} tasks={completed} id={"2"} />
            <Column title={"BACKLOG"} tasks={[]} id={"3"} />  
        </KB.MainDiv>
    </DragDropContext>
  )
}
