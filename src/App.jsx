// импорт
import { useState } from 'react';
import './App.css';
import Expenses from './components/expenses/Expenses';
import NewExpenses from './components/newExepnses/NewExpenses';

// просто dummy данные, типа имитация реального data
const DUMMY_EXPENSES = [
  {
    id: 1,
    title: "Cola",
    price: 100,
    date: new Date(2025, 1, 12)
  },
  {
    id: 2,
    title: "Carpet",
    price: 2500,
    date: new Date(2026, 10, 9)
  },
  {
    id: 3,
    title: "Sofa",
    price: 10330,
    date: new Date(2024, 3, 6)
  },
]

function App() {

  // основной state с expenses, держим его в App как root компонент
  const [expenses, setExpenses] = useState(DUMMY_EXPENSES)

  // handler для добавления нового элемента в лист
  const addExpenseHandler = (expense) => {
    return setExpenses([expense, ...expenses])
  }

  return (
      <div className="App">

        {/* компонент с формой для добавления */}
        <NewExpenses onAdd={addExpenseHandler}/>

        {/* компонент, который рендерит весь лист expenses */}
        <Expenses expenses={expenses}/>

      </div>
  );
}

export default App;