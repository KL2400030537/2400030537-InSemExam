import React, { Component } from 'react';
import './ToDoList.css';

class ToDoList extends Component {
  constructor() {
    super();
    this.state = {
      task: '',
      tasks: []
    };
  }

  handleChange = (e) => {
    this.setState({ task: e.target.value });
  };

  addTask = () => {
    const { task, tasks } = this.state;
    if (task.trim() !== '') {
      this.setState({
        tasks: [...tasks, task],
        task: ''
      });
    }
  };

  render() {
    return (
      <div className="todo-container">
        <h2>Daily To-Do List</h2>
        <div className="input-section">
          <input
            type="text"
            value={this.state.task}
            onChange={this.handleChange}
            placeholder="Enter your task..."
          />
          <button onClick={this.addTask}>Add</button>
        </div>

        <ul className="task-list">
          {this.state.tasks.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    );
  }
}

export default ToDoList;
