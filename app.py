from flask import Flask, jsonify

app = Flask(__name__)

# Our "database" - a list of todos that all functions can access
todos = [
    {'id': 1, 'title': 'Buy groceries', 'completed': False},
    {'id': 2, 'title': 'Walk the dog', 'completed': True}
]


@app.route('/todos')
def get_todos():
    # Now we just return the global todos list
    return jsonify(todos)


@app.route('/todos/<int:todo_id>')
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


if __name__ == '__main__':
    app.run(debug=True)
