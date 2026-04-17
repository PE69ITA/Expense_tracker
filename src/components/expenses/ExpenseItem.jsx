// импорты
import ExpenseDate from './ExpenseDate'
import './ExpenseItem.css'

const ExpenseItem = (props) => {

    return (
        <div className='expense-item'>
            {/* выводим title расхода */}
            <h2 className='expense-item__description'>{props.expense.title}</h2>

            {/* отображаем price (с валютой) */}
            <div className='expense-item__price'>{props.expense.price} KGS</div>

            {/* дату рендерим через отдельный компонент */}
            <ExpenseDate date={props.expense.date}/>
        </div>
    )
}

export default ExpenseItem