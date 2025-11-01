import "./List.css"
import TodoItem from "./TodoItem";
import { useState } from "react";


const List = ({ todos, onUpdate, onDelete }) => {

const [search, setSearch] = useState("");

const getFilterData = () => {
    if(search ==="") {
        return todos;
    }
    return todos.filter((todo) => todo.content.toLowerCase().includes(search.toLowerCase()))
}

const onChangesearch = (e) => {
    setSearch(e.target.value);
}

const FilteredTodos = getFilterData();
    return(
        <div className="List">
            <h4>Todo List</h4>
            <input onChange={onChangesearch} value={search} type="text" placeholder="검색어를 입력해주세요"/>

            <div className="TodosWrapper">
                {FilteredTodos.map((todo)=> {
                    return <TodoItem key={todo.id} {...todo} onUpdate={onUpdate} onDelete={onDelete} />
                })}
            </div>
        </div>
    )
}

export default List;