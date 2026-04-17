// импорты
import React, {useState} from 'react'
import './ExpenseForm.css'
import Button from '../ui/Button'

const ExpenseForm = ({onGet}) => {

    // один общий state для всей формы
    const [userInputs, setUserInputs] = useState({
        title: '',
        price: '',
        date: ''
    })

    // универсальный handler для всех инпутов (смотрим name и обновляем нужное поле)
    const InputChangeHandler = (e) => {
        if (e.target.name === 'title') {
            setUserInputs({
                ...userInputs,
                title: e.target.value
            })
        } else if (e.target.name === 'price'){
            setUserInputs({
                ...userInputs,
                price: e.target.value
            })
        } else if (e.target.name === 'date') {
            setUserInputs({
                ...userInputs,
                date: e.target.value
            })
        }
    }

    // submit handler формы
    const submitHandler = (e) => {
        e.preventDefault()

        // отправляем данные наверх (parent через props)
        onGet({
            title: userInputs.title,
            price: userInputs.price,
            date: new Date(userInputs.date)
        })
    }

    return (
        <form onSubmit={submitHandler}>
            <div className='new-expense__controls'>

                {/* input для title */}
                <div className='new-expense__control'>
                    <label>Title</label>
                    <input name='title' type="text" onChange={InputChangeHandler} />
                </div>

                {/* input для price */}
                <div className='new-expense__control'>
                    <label>Price</label>
                    <input name='price' type="number" onChange={InputChangeHandler} />
                </div>

                {/* input для date */}
                <div className='new-expense__control'>
                    <label>Date</label>
                    <input name='date' type="date" onChange={InputChangeHandler} />
                </div>

                {/* кнопка submit через отдельный компонент */}
                <div className='new-expense__actions'>
                    <Button>Add Expense</Button>
                </div>

            </div>
        </form>
    )
}

export default ExpenseForm