import { useState } from "react";
import "./index.css";

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const expenses = transactions
    .filter((item) => item.category === "expense")
    .reduce((a, b) => {
      return a + b.amount;
    }, 0);

  const incomes = transactions
    .filter((item) => item.category === "income")
    .reduce((a, b) => {
      return a + b.amount;
    }, 0);

  const balance = incomes + expenses;

  function AddNewTransaction(newTransaction) {
    setTransactions((prevTransactions) => [
      ...prevTransactions,
      newTransaction,
    ]);
  }

  return (
    <div className="div-el">
      <Title />
      <BudgetDetails
        balance={balance}
        expense={expenses}
        income={incomes}
        transactions={transactions}
      />
      <div className="addTrans-display-div">
        <div className="display-trans">
          <DisplayTransactions transactions={transactions} />
        </div>
        <div className="addTrans">
          <AddTransaction
            onAddTransaction={AddNewTransaction}
            transactions={transactions}
          />
        </div>
      </div>
    </div>
  );
}

function Title() {
  return <h1 className="title_el">Track Your budget</h1>;
}

function BudgetDetails({ balance, expense, income }) {
  return (
    <div className="details-budget">
      <Budget>
        <h2>My Balance</h2>${balance}
      </Budget>
      <div className="balance-income">
        <Budget className="income">
          <div className="income">
            <h2>Total Income</h2>${income}
          </div>
        </Budget>
        <Budget>
          <div className="expense">
            <h2>Total expenses</h2>${expense}
          </div>
        </Budget>
      </div>
    </div>
  );
}

function Budget({ children }) {
  return <div>{children}</div>;
}

function AddTransaction({ onAddTransaction }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const id = crypto.randomUUID();
    if (!description || !amount || !category) return;
    const new_transaction = {
      description,
      amount: category === "expense" ? -amount : amount,
      category,
      id,
    };
    console.log(new_transaction);
    onAddTransaction(new_transaction);
    setDescription("");
    setAmount("");
    setCategory("");
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <div>
        <label>Description:</label>
        <input
          type="text"
          placeholder="Enter Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div>
        <label>Amount:</label>
        <input
          type="text"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
        />
      </div>
      <div>
        <label>Select Category:</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Select Category</option>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </div>

      <button className="button">Add Trasaction</button>
    </form>
  );
}

function DisplayTransactions({ transactions }) {
  const [sortBy, setSortBy] = useState("");
  let sortedItems;
  if (sortBy === "") sortedItems = transactions;
  if (sortBy === "expense") {
    sortedItems = transactions
      .slice()
      .filter((item) => item.category === "expense")
      .sort((a, b) => a.amount - b.amount);
  }

  if (sortBy === "income") {
    sortedItems = transactions
      .slice()
      .filter((item) => item.category === "income")
      .sort((a, b) => a.amount - b.amount);
  }

  if (sortBy === "amount") {
    sortedItems = transactions.slice().sort((a, b) => a.amount - b.amount);
  }

  return (
    <>
      <ul>
        <h2 className="h2">Transactions</h2>
        {sortedItems.map((item) => (
          <Transaction item={item} key={item.id} />
        ))}
      </ul>
      {transactions.length > 0 && (
        <div className="sort-el-div">
          <label>Sort budgets</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="">Sort by categories</option>
            <option value="expense">Filter by expenses</option>
            <option value="income">Filter by income</option>
            <option value="amount">Sort by amount</option>
          </select>
        </div>
      )}
    </>
  );
}

function Transaction({ item }) {
  return (
    <li
      className={
        item.category === "income" ? "item-list-income" : "item-list-expense"
      }
    >
      <span>{item.description} </span>
      <span>${item.amount}</span>
    </li>
  );
}
