import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import  { ControlPanel }  from "../components/control-panel/control-panel";
import { Todo } from "../components/todo/todo";
import { selectTodos,selectSearchPhrase,selectIsAlphabetSorting } from "../selectors";
import {readTodosAsync} from '../actions/read-todos-async';
import styles from "./app.module.css";

function App() {
  const todos = useSelector(selectTodos)
  const searchPhrase = useSelector(selectSearchPhrase)
  const isAlphabetSorting = useSelector(selectIsAlphabetSorting)
  
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(readTodosAsync(searchPhrase,isAlphabetSorting));

  }, [searchPhrase, isAlphabetSorting]);

  return (
    <div className={styles.app}>
      <ControlPanel />
      <div>
        {todos.map(({ id, title, completed }) => (
          <Todo key={id} id={id} title={title} completed={completed} />
        ))}
      </div>
    </div>
  );
}
export default App;
