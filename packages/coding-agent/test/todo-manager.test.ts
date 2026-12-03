import { describe, expect, it } from "vitest";
import { TodoManager } from "../src/modes/interactive/todo-manager.ts";

describe("TodoManager", () => {
	it("adds a todo item", () => {
		const manager = new TodoManager();
		const todo = manager.addTodo("Test task");

		expect(todo.id).toBe(1);
		expect(todo.text).toBe("Test task");
		expect(todo.completed).toBe(false);
	});

	it("increments todo IDs", () => {
		const manager = new TodoManager();
		const todo1 = manager.addTodo("Task 1");
		const todo2 = manager.addTodo("Task 2");

		expect(todo1.id).toBe(1);
		expect(todo2.id).toBe(2);
	});

	it("lists all todos", () => {
		const manager = new TodoManager();
		manager.addTodo("Task 1");
		manager.addTodo("Task 2");

		const todos = manager.listTodos();

		expect(todos).toHaveLength(2);
		expect(todos[0].text).toBe("Task 1");
		expect(todos[1].text).toBe("Task 2");
	});

	it("returns a copy of todos list", () => {
		const manager = new TodoManager();
		manager.addTodo("Task 1");

		const todos1 = manager.listTodos();
		const todos2 = manager.listTodos();

		expect(todos1).not.toBe(todos2);
		expect(todos1).toEqual(todos2);
	});

	it("completes a todo", () => {
		const manager = new TodoManager();
		const todo = manager.addTodo("Task 1");

		const completed = manager.completeTodo(todo.id);

		expect(completed).toBeDefined();
		expect(completed?.completed).toBe(true);
	});

	it("toggles todo completion", () => {
		const manager = new TodoManager();
		const todo = manager.addTodo("Task 1");

		manager.completeTodo(todo.id);
		const toggled = manager.completeTodo(todo.id);

		expect(toggled?.completed).toBe(false);
	});

	it("returns undefined for non-existent todo", () => {
		const manager = new TodoManager();

		const result = manager.completeTodo(999);

		expect(result).toBeUndefined();
	});

	it("removes a todo", () => {
		const manager = new TodoManager();
		const todo = manager.addTodo("Task 1");

		const removed = manager.removeTodo(todo.id);

		expect(removed).toBe(true);
		expect(manager.listTodos()).toHaveLength(0);
	});

	it("returns false when removing non-existent todo", () => {
		const manager = new TodoManager();

		const removed = manager.removeTodo(999);

		expect(removed).toBe(false);
	});

	it("clears completed todos", () => {
		const manager = new TodoManager();
		const todo1 = manager.addTodo("Task 1");
		const todo2 = manager.addTodo("Task 2");
		const todo3 = manager.addTodo("Task 3");

		manager.completeTodo(todo1.id);
		manager.completeTodo(todo3.id);

		const cleared = manager.clearCompleted();

		expect(cleared).toBe(2);
		expect(manager.listTodos()).toHaveLength(1);
		expect(manager.listTodos()[0].id).toBe(2);
	});

	it("clears all todos", () => {
		const manager = new TodoManager();
		manager.addTodo("Task 1");
		manager.addTodo("Task 2");

		const cleared = manager.clearAll();

		expect(cleared).toBe(2);
		expect(manager.listTodos()).toHaveLength(0);
	});

	it("resets ID counter on clear all", () => {
		const manager = new TodoManager();
		manager.addTodo("Task 1");
		manager.clearAll();

		const todo = manager.addTodo("New task");

		expect(todo.id).toBe(1);
	});

	it("returns correct stats", () => {
		const manager = new TodoManager();
		const todo1 = manager.addTodo("Task 1");
		const todo2 = manager.addTodo("Task 2");
		const todo3 = manager.addTodo("Task 3");

		manager.completeTodo(todo1.id);
		manager.completeTodo(todo3.id);

		const stats = manager.getStats();

		expect(stats.total).toBe(3);
		expect(stats.completed).toBe(2);
		expect(stats.pending).toBe(1);
	});

	it("returns zero stats for empty list", () => {
		const manager = new TodoManager();

		const stats = manager.getStats();

		expect(stats.total).toBe(0);
		expect(stats.completed).toBe(0);
		expect(stats.pending).toBe(0);
	});
});
