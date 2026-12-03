import { describe, expect, it, vi } from "vitest";
import { InteractiveMode } from "../src/modes/interactive/interactive-mode.ts";

type TodoCommandContext = {
	todoManager: {
		addTodo: (text: string) => { id: number; text: string; completed: boolean };
		listTodos: () => Array<{ id: number; text: string; completed: boolean }>;
		completeTodo: (id: number) => { id: number; text: string; completed: boolean } | undefined;
		clearAll: () => number;
		getStats: () => { total: number; completed: number; pending: number };
	};
	showStatus: (message: string) => void;
};

type InteractiveModePrototype = {
	handleTodoCommand(this: TodoCommandContext, text: string): Promise<void>;
};

const interactiveModePrototype = InteractiveMode.prototype as unknown as InteractiveModePrototype;

describe("InteractiveMode /todo", () => {
	it("adds a todo item", async () => {
		const showStatus = vi.fn();
		const addTodo = vi.fn(() => ({ id: 1, text: "Test task", completed: false }));

		const context: TodoCommandContext = {
			todoManager: {
				addTodo,
				listTodos: () => [],
				completeTodo: () => undefined,
				clearAll: () => 0,
				getStats: () => ({ total: 0, completed: 0, pending: 0 }),
			},
			showStatus,
		};

		await interactiveModePrototype.handleTodoCommand.call(context, "/todo add Test task");

		expect(addTodo).toHaveBeenCalledWith("Test task");
		expect(showStatus).toHaveBeenCalledWith("Added todo #1: Test task");
	});

	it("shows error when adding todo without text", async () => {
		const showStatus = vi.fn();
		const addTodo = vi.fn();

		const context: TodoCommandContext = {
			todoManager: {
				addTodo,
				listTodos: () => [],
				completeTodo: () => undefined,
				clearAll: () => 0,
				getStats: () => ({ total: 0, completed: 0, pending: 0 }),
			},
			showStatus,
		};

		await interactiveModePrototype.handleTodoCommand.call(context, "/todo add");

		expect(addTodo).not.toHaveBeenCalled();
		expect(showStatus).toHaveBeenCalledWith("Usage: /todo add <text>");
	});

	it("lists todos", async () => {
		const showStatus = vi.fn();
		const todos = [
			{ id: 1, text: "Task 1", completed: false },
			{ id: 2, text: "Task 2", completed: true },
		];

		const context: TodoCommandContext = {
			todoManager: {
				addTodo: () => ({ id: 0, text: "", completed: false }),
				listTodos: () => todos,
				completeTodo: () => undefined,
				clearAll: () => 0,
				getStats: () => ({ total: 2, completed: 1, pending: 1 }),
			},
			showStatus,
		};

		await interactiveModePrototype.handleTodoCommand.call(context, "/todo list");

		const call = showStatus.mock.calls[0][0];
		expect(call).toContain("Todos (1/2 completed)");
		expect(call).toContain("#1: Task 1");
		expect(call).toContain("#2: Task 2");
	});

	it("shows message when listing empty todos", async () => {
		const showStatus = vi.fn();

		const context: TodoCommandContext = {
			todoManager: {
				addTodo: () => ({ id: 0, text: "", completed: false }),
				listTodos: () => [],
				completeTodo: () => undefined,
				clearAll: () => 0,
				getStats: () => ({ total: 0, completed: 0, pending: 0 }),
			},
			showStatus,
		};

		await interactiveModePrototype.handleTodoCommand.call(context, "/todo list");

		expect(showStatus).toHaveBeenCalledWith("No todos yet. Use /todo add <text> to create one.");
	});

	it("completes a todo", async () => {
		const showStatus = vi.fn();
		const completeTodo = vi.fn(() => ({ id: 1, text: "Task 1", completed: true }));

		const context: TodoCommandContext = {
			todoManager: {
				addTodo: () => ({ id: 0, text: "", completed: false }),
				listTodos: () => [],
				completeTodo,
				clearAll: () => 0,
				getStats: () => ({ total: 0, completed: 0, pending: 0 }),
			},
			showStatus,
		};

		await interactiveModePrototype.handleTodoCommand.call(context, "/todo complete 1");

		expect(completeTodo).toHaveBeenCalledWith(1);
		expect(showStatus).toHaveBeenCalledWith("Todo #1 completed");
	});

	it("shows error when completing non-existent todo", async () => {
		const showStatus = vi.fn();
		const completeTodo = vi.fn(() => undefined);

		const context: TodoCommandContext = {
			todoManager: {
				addTodo: () => ({ id: 0, text: "", completed: false }),
				listTodos: () => [],
				completeTodo,
				clearAll: () => 0,
				getStats: () => ({ total: 0, completed: 0, pending: 0 }),
			},
			showStatus,
		};

		await interactiveModePrototype.handleTodoCommand.call(context, "/todo complete 999");

		expect(showStatus).toHaveBeenCalledWith("Todo #999 not found");
	});

	it("shows error when completing with invalid id", async () => {
		const showStatus = vi.fn();

		const context: TodoCommandContext = {
			todoManager: {
				addTodo: () => ({ id: 0, text: "", completed: false }),
				listTodos: () => [],
				completeTodo: () => undefined,
				clearAll: () => 0,
				getStats: () => ({ total: 0, completed: 0, pending: 0 }),
			},
			showStatus,
		};

		await interactiveModePrototype.handleTodoCommand.call(context, "/todo complete abc");

		expect(showStatus).toHaveBeenCalledWith("Usage: /todo complete <id>");
	});

	it("clears all todos", async () => {
		const showStatus = vi.fn();
		const clearAll = vi.fn(() => 3);

		const context: TodoCommandContext = {
			todoManager: {
				addTodo: () => ({ id: 0, text: "", completed: false }),
				listTodos: () => [],
				completeTodo: () => undefined,
				clearAll,
				getStats: () => ({ total: 0, completed: 0, pending: 0 }),
			},
			showStatus,
		};

		await interactiveModePrototype.handleTodoCommand.call(context, "/todo clear");

		expect(clearAll).toHaveBeenCalled();
		expect(showStatus).toHaveBeenCalledWith("Cleared 3 todos");
	});

	it("shows usage for unknown action", async () => {
		const showStatus = vi.fn();

		const context: TodoCommandContext = {
			todoManager: {
				addTodo: () => ({ id: 0, text: "", completed: false }),
				listTodos: () => [],
				completeTodo: () => undefined,
				clearAll: () => 0,
				getStats: () => ({ total: 0, completed: 0, pending: 0 }),
			},
			showStatus,
		};

		await interactiveModePrototype.handleTodoCommand.call(context, "/todo invalid");

		expect(showStatus).toHaveBeenCalledWith("Usage: /todo <add|list|complete|clear> [args]");
	});
});
