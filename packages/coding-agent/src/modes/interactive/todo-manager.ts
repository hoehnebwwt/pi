// Todo manager for the /todo slash command

export interface TodoItem {
	id: number;
	text: string;
	completed: boolean;
}

export class TodoManager {
	private todos: TodoItem[] = [];
	private nextId = 1;

	addTodo(text: string): TodoItem {
		const todo: TodoItem = {
			id: this.nextId++,
			text,
			completed: false,
		};
		this.todos.push(todo);
		return todo;
	}

	listTodos(): TodoItem[] {
		return [...this.todos];
	}

	completeTodo(id: number): TodoItem | undefined {
		const todo = this.todos.find((t) => t.id === id);
		if (todo) {
			todo.completed = true;
		}
		return todo;
	}

	getStats(): { total: number; completed: number; pending: number } {
		const completed = this.todos.filter((t) => t.completed).length;
		return {
			total: this.todos.length,
			completed,
			pending: this.todos.length - completed,
		};
	}
}
