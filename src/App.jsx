import './App.css'
import Editor from './components/Editor'
import Header from './components/header'
import List from './components/List'
import { useState, useRef, useReducer } from 'react'


const mockData = [
  // {
  //   id:0,
  //   isDone: false,
  //   content: "react공부하기",
  //   date: new Date().getTime(),
  // },
  // {
  //   id:1,
  //   isDone: false,
  //   content: "typescript공부하기",
  //   date: new Date().getTime(),
  // },
  // {
  //   id:2,
  //   isDone: false,
  //   content: "next.js공부하기",
  //   date: new Date().getTime(),
  // }
]
function reducer(state, action) {
  switch(action.type){
    case 'create':
      return [action.data, ...state]
    case 'update':
      return state.map((item) => item.id === action.targetId ?{...item, isDone: !item.isDone} : item)
    case 'delete':
      return state.filter((item) => item.id !== action.targetId)
  }
}

function App() {


  const [todos, dispatch] = useReducer(reducer, mockData)
  const idRef = useRef(3);

  const onCreate = (content) => {
    dispatch({
      type: 'create',
      data: {
        id: idRef.current++,
        content: content,
        date : new Date().toLocaleString()
      }
    })
  }
  const onUpdate = (targetId) => {
    dispatch({
      type: 'update',
      targetId : targetId
    })
  }

  const onDelete =(targetId) => {
    dispatch({
      type: 'delete',
      targetId: targetId
    })
  }


  return (
    <div className='App'>
      <Header />
      <Editor onCreate={onCreate} />
      <List todos={todos} onUpdate={onUpdate} onDelete={onDelete} />

    </div>
  )
}

export default App
