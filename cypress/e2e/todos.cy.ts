describe("Todo App", () => {
  beforeEach(() => {
    // Before each test, we clear the database and visit the app
    // cy.request is used to send an HTTP request to our server API to reset the state
    cy.request("POST", "/api/clear");
    cy.visit("/");
  });

  it("should load the todo app page", () => {
    // Check that the main heading is visible and has the correct text
    cy.get("h1").should("have.text", "My Todos");

    // Check that the todo form elements are present
    cy.get('input[name="task"]').should("be.visible");
    cy.contains("button", "Add").should("be.visible");
  });

  it("should display empty state when no todos exist", () => {
    // Check for the empty state message
    cy.contains("No todos yet. Add one above!").should("be.visible");
  });

  it("should add a new todo", () => {
    const todoText = "Test todo item";

    // Fill in the todo input
    cy.get('input[name="task"]').type(todoText);

    // Click the add button
    cy.contains("button", "Add").click();

    // Check that the new todo appears in the list
    cy.contains(todoText).should("be.visible");

    // Verify the todo is not completed by checking its associated span doesn't have 'line-through'
    cy.contains("li", todoText)
      .find("span")
      .should("not.have.class", "line-through");
  });

  it("should mark a todo as complete", () => {
    const todoText = "Complete this task";

    // Add a todo first
    cy.get('input[name="task"]').type(todoText);
    cy.contains("button", "Add").click();

    // Find the list item with the todo text, then find and click the "Done" button within it
    cy.contains("li", todoText).contains("button", "Done").click();

    // Verify the todo is marked as complete (line-through style)
    cy.contains("li", todoText)
      .find("span")
      .should("have.class", "line-through");

    // Verify the button text changes to "Undo"
    cy.contains("li", todoText).contains("button", "Undo").should("be.visible");
  });

  it("should unmark a completed todo", () => {
    const todoText = "Undo this task";

    // Add and complete a todo
    cy.get('input[name="task"]').type(todoText);
    cy.contains("button", "Add").click();
    cy.contains("li", todoText).contains("button", "Done").click();

    // Click the "Undo" button
    cy.contains("li", todoText).contains("button", "Undo").click();

    // Verify the todo is no longer completed
    cy.contains("li", todoText)
      .find("span")
      .should("not.have.class", "line-through");

    // Verify the button text changes back to "Done"
    cy.contains("li", todoText).contains("button", "Done").should("be.visible");
  });

  it("should delete a todo", () => {
    const todoText = "Delete this task";

    // Add a todo
    cy.get('input[name="task"]').type(todoText);
    cy.contains("button", "Add").click();

    // Verify the todo exists
    cy.contains(todoText).should("be.visible");

    // Click the "Delete" button
    cy.contains("li", todoText).contains("button", "Delete").click();

    // Verify the todo is removed from the DOM
    cy.contains(todoText).should("not.exist");

    // Check for the empty state message to reappear
    cy.contains("No todos yet. Add one above!").should("be.visible");
  });

  it("should handle multiple todos", () => {
    const todos = ["First task", "Second task", "Third task"];

    // Add multiple todos
    for (const todo of todos) {
      cy.get('input[name="task"]').clear().type(todo);
      cy.contains("button", "Add").click();

      // Verify each todo is added
      cy.contains(todo).should("be.visible");
    }

    // Verify all todos are present
    for (const todo of todos) {
      cy.contains(todo).should("be.visible");
    }

    // Mark the second todo as complete
    cy.contains("li", todos[1]).contains("button", "Done").click();

    // Verify the second todo is completed
    cy.contains("li", todos[1])
      .find("span")
      .should("have.class", "line-through");

    // Delete the first todo
    cy.contains("li", todos[0]).contains("button", "Delete").click();

    // Verify the first todo is removed and others remain
    cy.contains(todos[0]).should("not.exist");
    cy.contains(todos[1]).should("be.visible");
    cy.contains(todos[2]).should("be.visible");
  });

  it("should persist todos across page reloads", () => {
    const todoText = "Persistent task";

    // Add a todo
    cy.get('input[name="task"]').type(todoText);
    cy.contains("button", "Add").click();

    // Verify the todo is added
    cy.contains(todoText).should("be.visible");

    // Reload the page
    cy.reload();

    // Verify the todo is still there
    cy.contains(todoText).should("be.visible");

    // Delete the todo
    cy.contains("li", todoText).contains("button", "Delete").click();

    // Verify the todo is removed
    cy.contains(todoText).should("not.exist");

    // Check for empty state message
    cy.contains("No todos yet. Add one above!").should("be.visible");

    // Reload to verify empty state persists
    cy.reload();

    // Verify the empty state persists
    cy.contains("No todos yet. Add one above!").should("be.visible");
  });

  it('should display a creation timestamp for a new todo', () => {
    const todoText = 'Check the timestamp';
    cy.get('input[name="task"]').type(todoText);
    cy.contains('button', 'Add').click();
    // Check that the todo text is visible
    cy.contains(todoText).should('be.visible');
    // Verify the creation date is displayed
    const expectedDate = new Date().toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' });
    cy.contains(`Created: ${expectedDate}`).should('be.visible');
  });
});
