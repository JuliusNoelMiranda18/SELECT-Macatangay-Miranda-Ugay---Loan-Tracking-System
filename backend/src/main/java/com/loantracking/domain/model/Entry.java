package com.loantracking.domain.model;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

import com.loantracking.domain.converter.TransactionTypeConverter;
import jakarta.persistence.Column;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

// The common/root financial record for straight, installment, and group entries.
@Entity
@Table(name = "entry")
public class Entry {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "entry_id")
    // Primary key shared by the optional subtype tables.
    private UUID entryId;

    // Every entry has one lender, represented by entry.lender_id.
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "lender_id", nullable = false)
    private Person lender;

    // Group entries have no person borrower; other entries normally do.
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "borrower_id")
    private Person borrower;

    // User-facing entry information.
    @Column(name = "entry_name", nullable = false, length = 100)
    private String entryName;

    @Column(name = "description")
    private String description;

    // Converter keeps Java enum names and database values compatible.
    @Convert(converter = TransactionTypeConverter.class)
    @Column(name = "transaction_type", nullable = false, length = 20)
    private TransactionType transactionType;

    // Optional borrowing date and date completed by the write workflow.
    @Column(name = "date_borrowed")
    private LocalDate dateBorrowed;

    @Column(name = "date_fully_paid")
    private LocalDate dateFullyPaid;

    // BigDecimal is used for money to avoid floating-point rounding errors.
    @Column(name = "amount_borrowed", nullable = false, precision = 12, scale = 2)
    private BigDecimal amountBorrowed;

    @Column(name = "notes")
    private String notes;

    @Column(name = "payment_notes")
    private String paymentNotes;

    // Stable human-readable/reference identifier required by the schema.
    @Column(name = "reference_id", nullable = false, length = 60)
    private String referenceId;

    // Required by JPA when reconstructing an entry from a database row.
    protected Entry() {
    }
}
