import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import '../stylesheet/Data.css'

export default function EntryDetails() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const entry = state?.entry ?? {} // optional chaining to prevent crash when state is empty
  const [showAddPayment, setShowAddPayment] = useState(false)
  const [showEditEntry, setShowEditEntry] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  return (
    <main>
      <div>
        <div>
          <h1>Entry Details ({entry.transactionType ?? '--'})</h1>
        </div>
        <button
          type="button"
          onClick={() => navigate('/entries')}
        >
          Back to Entries
        </button>

      {/*present in all*/}
      </div>
      <dl>
        <div><dt>ID</dt><dd>{entry.id ?? '--'}</dd></div> {/*?? for null fallbacks -> print --*/}
        <div><dt>Entry Name</dt><dd>{entry.entryName ?? '--'}</dd></div>
        <div><dt>Description</dt><dd>{entry.description ?? '--'}</dd></div>
        <div><dt>Transaction Type</dt><dd>{entry.transactionType ?? '--'}</dd></div>
        <div><dt>Date Borrowed</dt><dd>{entry.dateBorrowed ?? '--'}</dd></div>
        <div><dt>Date Fully Paid</dt><dd>{entry.dateFullyPaid ?? '--'}</dd></div>
        <div><dt>Borrower</dt><dd>{entry.borrower ?? '--'}</dd></div>
        <div><dt>Lender</dt><dd>{entry.lender ?? '--'}</dd></div>
        <div><dt>Amount Borrowed</dt><dd>{entry.amountBorrowed ?? '--'}</dd></div>
        <div><dt>Amount Remaining</dt><dd>{entry.amountRemaining ?? '--'}</dd></div>
        <div><dt>Status</dt><dd>{entry.status ?? '--'}</dd></div>
        <div><dt>Notes</dt><dd>{entry.notes ?? '--'}</dd></div>
        <div><dt>Payment Notes</dt><dd>{entry.paymentNotes ?? '--'}</dd></div>
        <div><dt>Receipt or Proof of Loan</dt><dd>{entry.receipt?.name ?? '--'}</dd></div>
        <div><dt>Reference ID</dt><dd>{entry.referenceId ?? '--'}</dd></div>
      </dl>

      <div>
        <button type="button" onClick={() => setShowEditEntry(true)}>Modify</button>
        <button type="button" onClick={() => setShowDeleteConfirm(true)}>Delete</button>
      </div>

      {showEditEntry && (
        <EditEntryModal
          entry={entry}
          onClose={() => setShowEditEntry(false)}
        />
      )}

      {showDeleteConfirm && (
        <div className="modal-overlay">
          <div className="modal-box" role="dialog">
            <h2 id="delete-entry-title">Delete Entry</h2>
            <p>Are you sure you want to delete this entry?</p>
            <div>
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
              >
                Delete
              </button>
              <button type="button" onClick={() => setShowDeleteConfirm(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {entry.transactionType === 'Installment Expense' && (
        <InstallmentExtraDetails entry={entry} />
      )}

      {entry.transactionType === 'Group Expense' && (
        <GroupExtraDetails entry={entry} />
      )}

      {/*Add Payment Button*/}
      {showAddPayment && (
        <AddPayment
          entry={entry}
          onClose={() => setShowAddPayment(false)}
        />
      )}
      
      {/*Payment Details*/}
      <PaymentDetails
        payments={entry.payments ?? []} //{/*handle empty entries*/}
        transactionType={entry.transactionType}
        onAddPayment={() => setShowAddPayment(true)}
      />
    </main>
  )
}

function EditEntryModal({ entry, onClose }) {
  const peopleOptions = ['Jed Ugay', 'Juan dela Cruz']

  function handleSubmit(event) {
    event.preventDefault()
    onClose()
  }

  return (
    <div className="modal-overlay">
      <form className="modal-box" onSubmit={handleSubmit}>
        <h2>Modify Entry</h2>
        <label>
          Entry Name
          <input name="entryName" type="text" defaultValue={entry.entryName ?? ''} required />
        </label>
        <label>
          Description
          <input name="description" type="text" defaultValue={entry.description ?? ''} />
        </label>
        <label>
          Date Borrowed
          <input name="dateBorrowed" type="date" defaultValue={entry.dateBorrowed ?? ''} />
        </label>
        <label>
          Borrower
          <select name="borrower" defaultValue={entry.borrower ?? ''} required>
            <option value="">Select a borrower</option>
            {peopleOptions.map((person) => <option key={person} value={person}>{person}</option>)}
          </select>
        </label>
        <label>
          Lender
          <select name="lender" defaultValue={entry.lender ?? ''} required>
            <option value="">Select a lender</option>
            {peopleOptions.map((person) => <option key={person} value={person}>{person}</option>)}
          </select>
        </label>
        <label>
          Amount Borrowed
          <input name="amountBorrowed" type="number" defaultValue={entry.amountBorrowed ?? ''} required />
        </label>
        <label>
          Amount Remaining
          <input name="amountRemaining" type="number" defaultValue={entry.amountRemaining ?? ''} />
        </label>
        <label>
          Status
          <input name="status" type="text" defaultValue={entry.status ?? ''} />
        </label>
        <label>
          Notes
          <input name="notes" type="text" defaultValue={entry.notes ?? ''} />
        </label>
        <label>
          Payment Notes
          <input name="paymentNotes" type="text" defaultValue={entry.paymentNotes ?? ''} />
        </label>
        <label>
          Receipt or Proof of Loan
          <input name="receipt" type="file" accept="image/*" />
          {entry.receipt?.name && <span>Current file: {entry.receipt.name}</span>}
        </label>
        <div>
          <button type="submit">Save Changes</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </div>
  )
}

function InstallmentExtraDetails({ entry }) {
  const borrowedAmount = Number(entry.amountBorrowed)
  const remainingAmount = Number(entry.amountRemaining)
  const hasPaymentProgress =
    entry.amountBorrowed !== null &&
    entry.amountBorrowed !== undefined &&
    entry.amountBorrowed !== '' &&
    entry.amountRemaining !== null &&
    entry.amountRemaining !== undefined &&
    entry.amountRemaining !== '' &&
    Number.isFinite(borrowedAmount) &&
    borrowedAmount > 0 &&
    Number.isFinite(remainingAmount)
  
    //create bar progress graph
  const paymentProgress = hasPaymentProgress
    ? Math.min(100, Math.max(0, ((borrowedAmount - remainingAmount) / borrowedAmount) * 100))
    : null
  const termDetails = Array.isArray(entry.termDetails) && entry.termDetails.length > 0
    ? entry.termDetails
    : [null, null]

  return ( // Needed information
    <>
      <section>
        <h2>Installment Details</h2>
        <table>
          <thead>
            <tr>
              <th>Installment Status</th>
              <th>Start Date</th>
              <th>Payment Frequency</th>
              <th>Payment Day</th>
              <th>Payment Terms</th>
              <th>Payment Amount per Term</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{entry.installmentStatus ?? '--'}</td>
              <td>{entry.startDate ?? '--'}</td>
              <td>{entry.paymentFrequency ?? '--'}</td>
              <td>{entry.paymentDay ?? '--'}</td>
              <td>{entry.paymentTerms ?? '--'}</td>
              <td>{entry.paymentAmountPerTerm ?? '--'}</td>
              <td>{entry.installmentNotes ?? '--'}</td>
            </tr>
          </tbody>
        </table>
        <div className="payment-progress">
          <div className="payment-progress-heading">
            <span>Payment Progress</span>
            <span>
              {paymentProgress === null ? '--' : `${Math.round(paymentProgress)}% paid`}
            </span>
          </div>
          {paymentProgress !== null && (
            <progress max="100" value={paymentProgress} />
          )}
        </div>
      </section>
      <section>
        <h2>Term Details</h2>
        <table>
          <thead>
            <tr>
              <th>Term Number</th>
              <th>Due Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {termDetails.map((term, index) => (
              <tr key={term?.id ?? index}>
                <td>{term?.termNumber ?? '--'}</td>
                <td>{term?.dueDate ?? '--'}</td>
                <td>{term?.amount ?? '--'}</td>
                <td>{term?.status ?? '--'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  )
}

function GroupExtraDetails({ entry }) {
  const paymentAllocations = entry.paymentAllocations ?? []
  const allocationRows = paymentAllocations.length > 0 ? paymentAllocations : [null]

  return (
    <section>
      <h2>Payment Allocation</h2>
      <div>
        <table>
          <thead>
            <tr>
              <th>Members</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Percentage of Total</th>
              <th>Status</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {allocationRows.map((allocation, index) => (
              <tr key={allocation?.id ?? index}>
                <td>{allocation?.member ?? '--'}</td>
                <td>{allocation?.description ?? '--'}</td>
                <td>{allocation?.amount ?? '--'}</td>
                <td>{allocation?.percentageOfTotal ?? '--'}</td>
                <td>{allocation?.status ?? '--'}</td>
                <td>{allocation?.notes ?? '--'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div>
        <button type="button">Divide Equally</button>
        <button type="button">Divide by Percent</button>
        <button type="button">Divide by Amount</button>
      </div>
    </section>
  )
}

// present for all, fields vary depending on transaction type
function AddPayment({ entry, onClose }) {
  // default date when adding payment is today
  const currentDate = new Date()
  const today = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(currentDate.getDate()).padStart(2, '0')}`

  function handleSubmit(event) {
    event.preventDefault() // TODO UPDATE
  }

  return (
    <div className="modal-overlay">
      <form className="modal-box" onSubmit={handleSubmit}>
        <h2>Add Payment</h2>
        {entry.transactionType === 'Installment Expense' && (
          <label>
            Term Number
          </label>
        )}
        <label>
          Payment Date
          <input
            name="paymentDate"
            type="date"
            defaultValue={today}
            required
          />
        </label>
        <label>
          Payment Amount
          <input name="paymentAmount" type="number" required />
        </label>
        {entry.transactionType === 'Group Expense' && (
        <label>
          Paid For
          <select name="paidFor" defaultValue={entry.lender} required>
            <option value={entry.lender ?? ''}>{entry.lender ?? '--'}</option>
          </select>
        </label>
        )}
        <label>
          Payee
          <select name="payee" defaultValue={entry.lender} required>
            <option value={entry.lender ?? ''}>{entry.lender ?? '--'}</option>
          </select>
        </label>
        <label>
          Proof
          <input name="proof" type="file" accept="image/*" />
        </label>
        <label>
          Notes
          <input name="notes" type="text" />
        </label>
        <div>
          <button type="submit">Submit</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </div>
  )
}

// present for all, fields vary depending on transaction type
function PaymentDetails({ payments, transactionType, onAddPayment }) {
  let isGroupTransaction
    if (transactionType === 'Group Expense') {
      isGroupTransaction = true
    } else {
      isGroupTransaction = false
    }

  const paymentRows = payments?.length > 0 ? payments : [null]

  return (
    <section>
      <h2>Payment Details</h2>
        <table>
          <thead>
            <tr>
              <th>Payment Date</th>
              <th>Payment Amount</th>
              {isGroupTransaction && <th>Paid for</th>} {/*for group transaction only*/}
              <th>Payee</th>
              <th>Proof</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {paymentRows.map((payment, index) => (
              <tr key={payment?.id ?? index}> 
                <td>{payment?.paymentDate ?? '--'}</td>
                <td>{payment?.paymentAmount ?? '--'}</td>
                {isGroupTransaction && <td>{payment?.paidFor ?? '--'}</td>}
                <td>{payment?.payee ?? '--'}</td>
                <td>{payment?.proof?.name ?? '--'}</td> {/**/}
                <td>{payment?.notes ?? '--'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      <button type="button" onClick={onAddPayment}>Add Payment</button>
    </section>
  )

}

