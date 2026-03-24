import { applyMiddleware, compose, combineReducers, createStore } from "redux";
import { thunk } from "redux-thunk";
import { editingTodoReducer } from "./reducers/editing-todo-reducer";
import { optionsReducer } from "./reducers/options-reducer";
import { todosReducer } from "./reducers/todos-reducer";

const reducer = combineReducers({
	todos: todosReducer,
	editingTodo: editingTodoReducer,
	options: optionsReducer,
});

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export const store = createStore(reducer, composeEnhancers(applyMiddleware(thunk)));