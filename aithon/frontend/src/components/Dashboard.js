import React from 'react';

function Dashboard({ expenses, goals }) {
  // Calculate total expenses
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  // Calculate total goals target and progress
  const totalGoalTarget = goals.reduce((sum, goal) => sum + goal.target_amount, 0);
  const totalGoalCurrent = goals.reduce((sum, goal) => sum + goal.current_amount, 0);

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <div>
        <h3>Total Expenses: ${totalExpenses.toFixed(2)}</h3>
        <h3>Financial Goals Progress:</h3>
        <p>{totalGoalCurrent.toFixed(2)} / {totalGoalTarget.toFixed(2)}</p>
      </div>
      <div>
        <h3>Recent Expenses</h3>
        <ul className="expense-list">
          {expenses.slice(-5).reverse().map(exp => (
            <li key={exp.id} className="expense-item">
              {exp.description} - ${exp.amount.toFixed(2)} ({exp.category}) on {exp.date}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3>Goals</h3>
        <ul className="goal-list">
          {goals.map(goal => (
            <li key={goal.id} className="goal-item">
              {goal.name}: {goal.current_amount.toFixed(2)} / {goal.target_amount.toFixed(2)} (Deadline: {goal.deadline})
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Dashboard;
