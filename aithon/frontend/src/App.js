import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Dashboard from './components/Dashboard';
import ExpenseForm from './components/ExpenseForm';
import GoalForm from './components/GoalForm';
import Alerts from './components/Alerts';
import './App.css';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [goals, setGoals] = useState([]);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetchExpenses();
    fetchGoals();
    fetchAlerts();
  }, []);

  const fetchExpenses = async () => {
    const res = await axios.get('http://localhost:5000/api/expenses');
    setExpenses(res.data.expenses);
  };

  const fetchGoals = async () => {
    const res = await axios.get('http://localhost:5000/api/goals');
    setGoals(res.data.goals);
  };

  const fetchAlerts = async () => {
    const res = await axios.get('http://localhost:5000/api/alerts');
    setAlerts(res.data.alerts);
  };

  const addExpense = async (expense) => {
    await axios.post('http://localhost:5000/api/expenses', expense);
    fetchExpenses();
  };

  const addGoal = async (goal) => {
    await axios.post('http://localhost:5000/api/goals', goal);
    fetchGoals();
  };

  return (
    <div className="App">
      <h1>Intelligent Personal Finance Manager</h1>
      <Dashboard expenses={expenses} goals={goals} />
      <ExpenseForm onAddExpense={addExpense} />
      <GoalForm onAddGoal={addGoal} />
      <Alerts alerts={alerts} />
    </div>
  );
}

export default App;
