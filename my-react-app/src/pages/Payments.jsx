import { sampleEntry } from './Entries'
import '../stylesheet/Data.css'

export default function Payments() {

// extract payments from entries
  const paymentRecords = [];
  for (const entry of sampleEntry) {
    const payments = entry.payments || [];

    for (let i = 0; i < payments.length; i++) {
      const payment = payments[i];

      // create tentative id; TODO REPLACE
      const paymentId = payment && payment.id ? payment.id : i;
      const uniqueKey = entry.id + '-' + paymentId;

      paymentRecords.push({
        entry: entry,
        payment: payment,
        key: uniqueKey,
      });
    }
  }

  return (
    <main className="payment-records-page">
      <h1>All Payments Record</h1>
      <section>
        <table>
          <thead>
            <tr>
              <th>Payment Date</th>
              <th>Entry Name</th>
              <th>Transaction Type</th>
              <th>Paid for</th>
              <th>Payee</th>
              <th>Lender</th>
              <th>Amount Paid</th>
              <th>Proof</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {paymentRecords.map(({ entry, payment, key }) => (
              <tr key={key}>
                <td>{payment?.paymentDate ?? '--'}</td>
                <td>{entry.entryName ?? '--'}</td>
                <td>{entry.transactionType ?? '--'}</td>
                <td>{entry.transactionType === 'Group Expense' ? payment?.paidFor ?? '--' : '--'}</td> {/*for group transaction only*/}
                <td>{payment?.payee ?? '--'}</td>
                <td>{entry.lender ?? '--'}</td>
                <td>{payment?.paymentAmount ?? '--'}</td>
                <td>{payment?.proof?.name ?? '--'}</td>
                <td>{payment?.notes ?? '--'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  )
}
