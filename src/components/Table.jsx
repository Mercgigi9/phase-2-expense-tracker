export default function Table({expenses}) {
    return (
        <table className='table'>
            <thead>
                <tr>
                    <td>#</td>
                    <td>Expense</td>
                    <td>Description</td>
                    <td>Category</td>
                    <td>Amount</td>
                    <td>Action</td>
                </tr>
            </thead>
            <tbody>

                {
                    expenses.map((expense, index) =>
                    (<tr key={expense.id}>
                        <td>{index+1}</td>
                        <td>{expense.expense}</td>
                        <td>{expense.description}</td>
                        <td>{expense.category}</td>
                        <td>{expense.amount}</td>
                        <td>
                            <button className='delete-btn btn-warning'>x</button>


                        </td>
                    </tr>))
                }

            </tbody>
        </table>
    )
}