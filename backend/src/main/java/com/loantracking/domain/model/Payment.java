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

// Records money actually paid toward an entry.
@Entity
@Table(name = "payment")
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "payment_id")
    // Identity of the payment event.
    private UUID paymentId;

    // Every payment belongs to exactly one root entry.
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "entry_id", nullable = false)
    private Entry entry;

    // Person who made the payment.
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "payer_id", nullable = false)
    private Person payer;

    // Exactly one of these may be set for installment/group payments;
    // the service and database constraints enforce that rule later.
    @Column(name = "term_id")
    private UUID termId;

    @Column(name = "allocation_id")
    private UUID allocationId;

    // Payment event details.
    @Column(name = "payment_date", nullable = false)
    private LocalDate paymentDate;

    @Column(name = "payment_amount", nullable = false, precision = 12, scale = 2)
    private BigDecimal paymentAmount;

    @Column(name = "notes")
    private String notes;

    // Required by JPA for entity reconstruction.
    protected Payment() {
    }
}
