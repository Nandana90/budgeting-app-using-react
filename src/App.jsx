import { useEffect, useState } from "react";
import "./App.css";

function App() {
  // Income
  const [incomeName, setIncomeName] = useState("");
  const [incomeAmount, setIncomeAmount] = useState("");
  const [income, setIncome] = useState([]);

  // Expense
  const [expenseName, setExpenseName] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenses, setExpenses] = useState([]);

  // Load Local Storage
  useEffect(() => {
    const savedIncome = JSON.parse(localStorage.getItem("income")) || [];
    const savedExpenses =
      JSON.parse(localStorage.getItem("expenses")) || [];

    setIncome(savedIncome);
    setExpenses(savedExpenses);
  }, []);

  // Save Local Storage
  useEffect(() => {
    localStorage.setItem("income", JSON.stringify(income));
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [income, expenses]);

  // Calculations
  const totalIncome = income.reduce(
    (total, item) => total + Number(item.amount),
    0
  );

  const totalExpense = expenses.reduce(
    (total, item) => total + Number(item.amount),
    0
  );

  const balance = totalIncome - totalExpense;

  // Add Income
  function addIncome(e) {
    e.preventDefault();

    if (
      incomeName.trim() === "" ||
      Number(incomeAmount) <= 0
    ) {
      alert("Please enter valid income details.");
      return;
    }

    const newIncome = {
      id: Date.now(),
      name: incomeName,
      amount: Number(incomeAmount),
    };

    setIncome([...income, newIncome]);
    setIncomeName("");
    setIncomeAmount("");
  }

  // Add Expense
  function addExpense(e) {
    e.preventDefault();

    if (
      expenseName.trim() === "" ||
      Number(expenseAmount) <= 0
    ) {
      alert("Please enter valid expense details.");
      return;
    }

    const newExpense = {
      id: Date.now(),
      name: expenseName,
      amount: Number(expenseAmount),
    };

    setExpenses([...expenses, newExpense]);
    setExpenseName("");
    setExpenseAmount("");
  }

  function deleteIncome(id) {
    setIncome(income.filter((item) => item.id !== id));
  }

  function deleteExpense(id) {
    setExpenses(expenses.filter((item) => item.id !== id));
  }

  function resetAll() {
    setIncome([]);
    setExpenses([]);

    setIncomeName("");
    setIncomeAmount("");

    setExpenseName("");
    setExpenseAmount("");

    localStorage.clear();
  }

  return (
    <main className="app">
      <section className="container">
        <h1>Budget Management App</h1>

        <p className="subtitle">
          Track your income, expenses and balance.
        </p>

        <div className="summary">
          <div className="summary-card budget">
            <h3>Total Income</h3>
            <p>₹{totalIncome}</p>
          </div>

          <div className="summary-card expense">
            <h3>Total Expenses</h3>
            <p>₹{totalExpense}</p>
          </div>

          <div
            className={`summary-card ${
              balance < 0 ? "danger" : "balance"
            }`}
          >
            <h3>Balance</h3>
            <p>₹{balance}</p>
          </div>
        </div>

        <div className="forms">
          <form onSubmit={addIncome}>
            <h2>Add Income</h2>

            <input
              type="text"
              placeholder="Income source"
              value={incomeName}
              onChange={(e) =>
                setIncomeName(e.target.value)
              }
            />

            <input
              type="number"
              placeholder="Income amount"
              value={incomeAmount}
              onChange={(e) =>
                setIncomeAmount(e.target.value)
              }
            />

            <button type="submit">
              Add Income
            </button>
          </form>

          <form onSubmit={addExpense}>
            <h2>Add Expense</h2>

            <input
              type="text"
              placeholder="Expense name"
              value={expenseName}
              onChange={(e) =>
                setExpenseName(e.target.value)
              }
            />

            <input
              type="number"
              placeholder="Expense amount"
              value={expenseAmount}
              onChange={(e) =>
                setExpenseAmount(e.target.value)
              }
            />

            <button type="submit">
              Add Expense
            </button>
          </form>
        </div>

        <section className="expense-list">
          <div className="list-header">
            <h2>Income</h2>
          </div>

          {income.length === 0 ? (
            <p className="empty">
              No income added yet.
            </p>
          ) : (
            income.map((item) => (
              <div
                className="expense-item"
                key={item.id}
              >
                <span>{item.name}</span>

                <strong>₹{item.amount}</strong>

                <button
                  onClick={() =>
                    deleteIncome(item.id)
                  }
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </section>

        <section className="expense-list">
          <div className="list-header">
            <h2>Expense List</h2>

            <button
              className="reset-btn"
              onClick={resetAll}
            >
              Reset All
            </button>
          </div>

          {expenses.length === 0 ? (
            <p className="empty">
              No expenses added yet.
            </p>
          ) : (
            expenses.map((expense) => (
              <div
                className="expense-item"
                key={expense.id}
              >
                <span>{expense.name}</span>

                <strong>₹{expense.amount}</strong>

                <button
                  onClick={() =>
                    deleteExpense(expense.id)
                  }
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </section>
      </section>
    </main>
  );
}

export default App;
