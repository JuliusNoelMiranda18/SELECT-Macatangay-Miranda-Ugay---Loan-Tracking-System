import { useLocation, useNavigate } from 'react-router-dom'

export default function EntryDetails() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const entry = state?.entry

  return (
    <main className="page">
      <div className="heading">
        <div>
          <h1>Entry Details</h1>
        </div>
        <button
          className="button"
          type="button"
          onClick={() => navigate('/entries')}
        >
          Back to Entries
        </button>

      {/*present in all*/}
      </div>
      <dl className="info-list">
        <div><dt>ID</dt><dd>{entry.id}</dd></div>
        <div><dt>Entry Name</dt><dd>{entry.entryName}</dd></div>
        <div><dt>Description</dt><dd>{entry.description || '—'}</dd></div>
        <div><dt>Transaction Type</dt><dd>{entry.transactionType}</dd></div>
        <div><dt>Date Borrowed</dt><dd>{entry.dateBorrowed || '—'}</dd></div>
        <div><dt>Date Fully Paid</dt><dd>{entry.dateFullyPaid || '—'}</dd></div>
        <div><dt>Borrower</dt><dd>{entry.borrower}</dd></div>
        <div><dt>Lender</dt><dd>{entry.lender}</dd></div>
        <div><dt>Amount Borrowed</dt><dd>{entry.amountBorrowed}</dd></div>
        <div><dt>Amount Remaining</dt><dd>{entry.amountRemaining}</dd></div>
        <div><dt>Status</dt><dd>{entry.status}</dd></div>
        <div><dt>Notes</dt><dd>{entry.notes || '—'}</dd></div>
        <div><dt>Payment Notes</dt><dd>{entry.paymentNotes || '—'}</dd></div>
        <div><dt>Receipt or Proof of Loan</dt><dd>{entry.receipt?.name || '—'}</dd></div>
        <div><dt>Reference ID</dt><dd>{entry.referenceId}</dd></div>
      </dl>
    </main>
  )
}
