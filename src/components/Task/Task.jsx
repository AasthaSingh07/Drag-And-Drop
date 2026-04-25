import { Draggable } from 'react-beautiful-dnd';
import * as T from './Task.style'
import { Avatar } from 'antd';

export default function Task({task, index}) {
  return (
    <Draggable draggableId={`${task.id}`} key={task.id} index={index}>
      {(provided, snapshot) => (
        <T.Container
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          isDragging={snapshot.isDragging}
        >
          <T.StyledId>
            <span>
                <small>
                    #{task.id}
                </small>
            </span>
          </T.StyledId>

          <T.StyledTitle>
            <T.TextContent>{task.title}</T.TextContent>
          </T.StyledTitle>

          <T.Icons>
            <div>
                <Avatar src={"https://joesch.moe/api/v1/random?key="  + task.id}/>
            </div>
          </T.Icons>
        {provided.placeholder}
        </T.Container>
      )}
    </Draggable>
  )
}

