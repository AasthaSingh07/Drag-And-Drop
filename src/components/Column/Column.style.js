import styled from "styled-components";

export const Container = styled.div`
background-color: #f4f5f7;
border-radius: 2.5px;
width: 300px;
height: 475px;
overflow-y: scroll;
-ms-overflow-style: none;
scrollbar-width: none;
border: 1px solid gray;
`
export const Title = styled.h3`
background: lightblue;
text-align: center;
position: sticky;
top:0;
margin: 0;
padding: 10px 12px;
z-index: 2;`

export const TaskList = styled.div`
padding: 3px;
transition: background-color 0.2s ease;
background-color: #f4f5f7;
flex-grow: 1;
min-height: 100px;`