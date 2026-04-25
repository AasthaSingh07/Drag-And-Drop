import styled from "styled-components";

function bgcolorChange(props) {
    return props.isDragging ? "lightgreen" : props.isDraggable ? props.isBacklog ? '#F2D7D5' : "#DCDCDC" : props.isBacklog ? "#F2D7D5" : "#fffada";
}

export const Container = styled.div`
border-radius: 10px;
padding: 8px;
color: #000;
margin-bottom: 8px;
min-height: 90px;
margin-left: 10px;
margin-right: 10px;
background-color: ${(props) => bgcolorChange(props)};
cursor: pointer;
display: flex;
justify-content: space-between;
flex-direction: column;`

export const TextContent = styled.div``;

export const Icons = styled.div`
display: flex;
justify-content: end;
padding: 2px;
`

export const StyledId = styled.div`
display: flex;
 justify-content: start;
 padding: 2px;
`

export const StyledTitle = styled.div`
display: flex;
 justify-content: center;
 padding: 2px;
`