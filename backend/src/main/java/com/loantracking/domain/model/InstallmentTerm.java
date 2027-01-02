package com.loantracking.domain.model;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

// One scheduled payment term belonging to an installment entry.
@Entity
@Table(name = "installment_term")
public class InstallmentTerm {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "term_id")
    // Identity of the term row.
    private UUID termId;

    // Foreign key to the installment_entry that owns this term.
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "entry_id", nullable = false)
    private InstallmentEntry installmentEntry;

    // Schedule values used to display and process the term.
    @Column(name = "term_number", nullable = false)
    private int termNumber;

    @Column(name = "due_date", nullable = false)
    private LocalDate dueDate;

    @Column(name = "amount_due", nullable = false, precision = 12, scale = 2)
    private BigDecimal amountDue;

    // The skip action changes this value instead of deleting the term.
    @Column(name = "is_skipped", nullable = false)
    private boolean skipped;

    // Required by JPA for entity reconstruction.
    protected InstallmentTerm() {
    }
}
