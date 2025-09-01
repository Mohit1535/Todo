import React from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Todo from "../Component/Todo/todo"
import TodoCreate from "../Component/Todo/todoCreate"
import Error from "./error"
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
   <Route path='/' element={<Todo/>}></Route>
   <Route path='/create' element={<TodoCreate/>}></Route>
   <Route path='/*' element={<Error/>}></Route>



     </Routes>
    </BrowserRouter>
  
  )
}
