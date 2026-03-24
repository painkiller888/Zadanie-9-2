import { useDispatch } from "react-redux";
import { Button } from "../button/button";
import  {Search}  from "./components/search/search";
import  {Sorting}  from "./components/sorting/sorting";
import { NEW_TODO_ID } from "../../constants/new-todo-id";
import { ACTION_TYPE } from "../../actions/action-type";
import styles from "./control-panel.module.css";

export const ControlPanel = () => {
	const dispatch = useDispatch();

	const onTodoAdd = () => {
		dispatch({
			type: ACTION_TYPE.ADD_TODO,
			payload: {
				id: NEW_TODO_ID,
				title: '',
				completed: false,
			},
		});

		dispatch({
			type: ACTION_TYPE.EDIT_TODO,
			payload: {
				id: NEW_TODO_ID,
				title: '',
			},
		});
	};

	return (
		<div className={styles.controlPanel}>
			<Search />
			<Sorting />
			<Button onClick={onTodoAdd}>✚</Button>
		</div>
	);
};
