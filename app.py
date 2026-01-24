from flask import Flask, jsonify, request

app = Flask(__name__)

# Our "database" - a list of todos that all functions can access
todos = [
    {'id': 1, 'title': 'Buy groceries', 'completed': False},
    {'id': 2, 'title': 'Walk the dog', 'completed': True}
]


@app.route('/todos', methods=['GET'])
def get_todos():
    # Now we just return the global todos list
    return jsonify(todos)


@app.route('/todos', methods=['POST'])
def create_todo():
    # Step 1: Get the JSON data the user sent us
    data = request.json

    # Step 2: Create a new todo with a unique ID
    # We take the highest existing ID and add 1
    new_id = max(todo['id'] for todo in todos) + 1

    # Step 3: Build the new todo object
    new_todo = {
        'id': new_id,
        'title': data['title'],           # Get title from user's data
        'completed': data.get('completed', False)  # Default to False if not provided
    }

    # Step 4: Add it to our list
    todos.append(new_todo)

    # Step 5: Send back the created todo with status 201 (Created)
    return jsonify(new_todo), 201


@app.route('/todos/<int:todo_id>', methods=['GET'])
def get_single_todo(todo_id):
    # Loop through each todo in our list
    for todo in todos:
        # Check if this todo's id matches what the user asked for
        if todo['id'] == todo_id:
            # Found it! Send it back
            return jsonify(todo)

    # If we get here, we checked every todo and didn't find a match
    # Return an error message with status code 404 (Not Found)
    return jsonify({'error': 'Todo not found'}), 404


@app.route('/todos/<int:todo_id>', methods=['PUT'])
def update_todo(todo_id):
    # Step 1: Get the JSON data the user sent us
    data = request.json

    # Step 2: Find the todo we want to update
    for todo in todos:
        if todo['id'] == todo_id:
            # Step 3: Update the fields with new values
            # We use .get() with current value as default, so user can update just one field
            todo['title'] = data.get('title', todo['title'])
            todo['completed'] = data.get('completed', todo['completed'])

            # Step 4: Send back the updated todo
            return jsonify(todo)

    # If we didn't find it, return 404
    return jsonify({'error': 'Todo not found'}), 404


if __name__ == '__main__':
    app.run(debug=True)
