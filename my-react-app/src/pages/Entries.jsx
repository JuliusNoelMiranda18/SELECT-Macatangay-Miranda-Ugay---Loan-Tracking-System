import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../stylesheet/Data.css'

//SAMPLE DATA
export const sampleEntry = [
  {
    id: '1234',
    entryName: 'Shapi pay',
    description: '',
    transactionType: 'Straight Expense',
    dateBorrowed: '',
    dateFullyPaid: '',
    borrower: 'Jed Ugay',
    lender: 'Juan dela Cruz',
    amountBorrowed: 1000,
    amountRemaining: 200,
    status: 'Paid',
    notes: '',
    paymentNotes: '',
    receipt: null,
    referenceId: '2468',
    payments: [{
      id: 'payment-1234',
      paymentDate: '270102',
      paymentAmount: 800,
      payee: 'Juan dela Cruz',
      proof: null,
      notes: '',
    }],
  },
  {
    id: '1235',
    entryName: 'Tiktok shop',
    description: '',
    transactionType: 'Installment Expense',
    dateBorrowed: '',
    dateFullyPaid: '',
    borrower: 'Kazuha Kaedehara',
    lender: 'Ayaka Kamisato',
    amountBorrowed: 1500,
    amountRemaining: 500,
    status: 'Unpaid',
    notes: '',
    paymentNotes: '',
    receipt: null,
    referenceId: '2469',
    payments: [{
      id: 'payment-1235',
      paymentDate: '270102',
      paymentAmount: 1000,
      payee: 'Ayaka Kamisato',
      proof: null,
      notes: '',
    }],
  },
  {
    id: '1236',
    entryName: 'Lazada',
    description: '',
    transactionType: 'Group Expense',
    dateBorrowed: '',
    dateFullyPaid: '',
    borrower: 'Tsaritsa Snezhnaya',
    lender: 'Ayato Kamisato',
    amountBorrowed: 2000,
    amountRemaining: 1000,
    status: 'Partially Paid',
    notes: '',
    paymentNotes: '',
    receipt: null,
    referenceId: '2470',
    payments: [{
      id: 'payment-1236',
      paymentDate: '270102',
      paymentAmount: 1000,
      paidFor: 'Tsaritsa Snezhnaya',
      payee: 'Ayato Kamisato',
      proof: null,
      notes: '',
    }],
  },
]

const borrowerOptions = ['Jed Ugay', 'Juan dela Cruz']
const lenderOptions = ['Jed Ugay', 'Juan dela Cruz']

// 
export default function Entries() {
  const [showForm, setShowForm] = useState(false)
  const navigate = useNavigate()

  function openForm() {
    setShowForm(true)
  }

  function closeForm() {
    setShowForm(false)
  }

  return (
    // Heading and Create button
    <main className="page">
      <div className="heading">
        <div>
          <h1>Entries</h1>
        </div>
        <button type="button" onClick={openForm}>
          Create New Entry
        </button>
      </div>

    {/*Entry details*/}
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th></th> {/*empty column for see more button*/}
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
                  <button
                    className="see-more"
                    type="button"
                    onClick={() => navigate('/entry-details', { state: { entry } })}
                  >
                    See more
                  </button>
                </td>
                <td>
                  {entry.id}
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

     {/*Form in modal*/}
      {showForm && (
        <div className="modal-overlay">
          <form className="modal-box entries-form" onSubmit={(event) => event.preventDefault()}>
            <div className="entries-heading">
              <h2>Create New Entry</h2>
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
              <button type="button" onClick={closeForm}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </main>
  )
}
