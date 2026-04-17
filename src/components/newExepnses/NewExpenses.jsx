// импорты
import React from 'react'
import ExpenseForm from './ExpenseForm'
import './NewExpenses.css'
import Card from '../ui/Card'

const NewExpenses = (props) => {

    // handler, который забирает данные с формы
    const getExpenseHandler = (expense) => {

        // генерим простой id
        const expenseWithId = {...expense, id: Math.random().toString()}

        // прокидываем данные наверх (lifting up в parent)
        props.onAdd(expenseWithId)
    }

    return (
        <Card className='new-expense'>
            <ExpenseForm onGet={getExpenseHandler}/>
        </Card>
    )
}

export default NewExpenses