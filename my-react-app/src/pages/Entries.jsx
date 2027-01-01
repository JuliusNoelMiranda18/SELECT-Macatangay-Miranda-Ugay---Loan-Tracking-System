import { useState } from 'react'
import { Link } from 'react-router-dom'

//SAMPLE DATA
const sampleEntry = [
  {
    id: '1234',
    entryName: 'Shapi pay',
    description: '',
    transactionType: 'Installment Expense',
    dateBorrowed: '',
    dateFullyPaid: '',
    borrower: 'Jed Ugay',
    lender: 'Juan dela Cruz',
    amountBorrowed: 1000,
    amountRemaining: 200,
    status: 'Unpaid',
    notes: '',
    paymentNotes: '',
    receipt: null,
    referenceId: '2468',
  },
]

const borrowerOptions = ['Jed Ugay', 'Juan dela Cruz']
const lenderOptions = ['Jed Ugay', 'Juan dela Cruz']

// 
export default function Entries() {
  const [showForm, setShowForm] = useState(false)

  function openForm() {
    setShowForm(true)
  }

  function closeForm() {
    setShowForm(false)
  }

  return (
    <main className="page">
      <div className="heading">
        <div>
          <h1>Entries</h1>
        </div>
        <button type="button" onClick={openForm}>
          Create New Entries
        </button>
      </div>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Entry Name</th>
              <th>Transaction Type</th>
              <th>Borrower</th>
              <th>Lender</th>
              <th>Amount Borrowed</th>
              <th>Amount Remaining</th>
              <th>Status</th>
              <th>Reference ID</th>
            </tr>
          </thead>
          <tbody>
            {sampleEntry.map((entry) => (
              <tr key={entry.id}>
                <td>
                  {entry.id}
                  <Link className="see-more" to="/entry-details" state={{ entry }}>
                    See more
                  </Link>
                </td>
                <td>{entry.entryName}</td>
                <td>{entry.transactionType}</td>
                <td>{entry.borrower}</td>
                <td>{entry.lender}</td>
                <td>{entry.amountBorrowed}</td>
                <td>{entry.amountRemaining}</td>
                <td>{entry.status}</td>
                <td>{entry.referenceId}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

     {/*Create form in modal*/}
      {showForm && (
        <div className="modal-overlay">
          <form className="modal-box entries-form" onSubmit={(event) => event.preventDefault()}>
            <div className="entries-heading">
              <h2>Create New Entry</h2>
              <button type="button" onClick={closeForm}>Back</button>
            </div>
            <div className="entries-form-grid">
              <label>
                Entry Name
                <input name="entryName" type="text" pattern="[A-Za-z0-9 ]+" required /> 
              </label>

              <label>
                Description
                <input name="description" type="text" pattern="[A-Za-z0-9 ]*" />
              </label>

              <label>
                Transaction Type
                <select name="transactionType" defaultValue="Straight Expense" required>
                  <option value="Straight Expense">Straight Expense</option>
                  <option value="Installment Expense">Installment Expense</option>
                  <option value="Group Expense">Group Expense</option>
                </select>
              </label>

              <label>
                Date Borrowed
                <input name="dateBorrowed" type="date" />
              </label>

              <label>
                Borrower
                <select name="borrower" defaultValue="" required>
                  <option value="">Select a borrower</option>
                  {borrowerOptions.map((borrower) => <option key={borrower} value={borrower}>{borrower}</option>)}
                </select>
              </label>

              <label>
                Lender
                <select name="lender" defaultValue="" required>
                  <option value="">Select a lender</option>
                  {lenderOptions.map((lender) => <option key={lender} value={lender}>{lender}</option>)}
                </select>
              </label>

              <label>
                Amount Borrowed
                <input name="amountBorrowed" type="number" min="0.01" step="0.01" required />
              </label>

              <label>
                Notes
                <input name="notes" type="text" pattern="[A-Za-z0-9 ]*" />
              </label>

              <label>
                Payment Notes
                <input name="paymentNotes" type="text" pattern="[A-Za-z0-9 ]*" />
              </label>

              <label>
                Receipt or Proof of Loan
                <input name="receipt" type="file" accept="image/*" />
              </label>
            </div>

            <div className="modal-actions">
              <button type="submit">Submit</button>
              <button type="button" onClick={closeForm}>Hide</button>
            </div>
          </form>
        </div>
      )}
    </main>
  )
}
