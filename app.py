from flask import Flask, jsonify

app = Flask(__name__)


@app.route('/todos')
def get_todos():
    todos = [
        {'id': 1, 'title': 'Buy groceries', 'completed': False},
        {'id': 2, 'title': 'Walk the dog', 'completed': True}
    ]
    return jsonify(todos)


if __name__ == '__main__':
    app.run(debug=True)
