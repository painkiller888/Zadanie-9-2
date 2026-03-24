import { deleteTodo } from "../api/api";
import { ACTION_TYPE } from "./action-type";

export const deleteTodoAsync = (id) => (dispatch) => {
	dispatch({ type: ACTION_TYPE.LOADING_START });

	return deleteTodo(id)
		.then(() => {
			dispatch({ type: ACTION_TYPE.REMOVE_TODO, payload: id });
		})
		.finally(() => dispatch({ type: ACTION_TYPE.LOADING_END }));
};