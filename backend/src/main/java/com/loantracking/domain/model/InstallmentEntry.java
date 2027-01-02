package com.loantracking.domain.model;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

import com.loantracking.domain.converter.PaymentFrequencyConverter;
import jakarta.persistence.Column;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.MapsId;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

// Specialization row used only when the root Entry has transaction type INSTALLMENT.
@Entity
@Table(name = "installment_entry")
public class InstallmentEntry {

    @Id
    @Column(name = "entry_id")
    // Shared primary key with the root Entry row.
    private UUID entryId;

    // Connects this schedule to its common Entry data.
    @MapsId
    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "entry_id", nullable = false)
    private Entry entry;

    // Schedule configuration stored in installment_entry.
    @Column(name = "start_date", nullable = false)
    private LocalDate startDate;

    @Convert(converter = PaymentFrequencyConverter.class)
    @Column(name = "payment_frequency", nullable = false, length = 10)
    private PaymentFrequency paymentFrequency;

    @Column(name = "payment_day", nullable = false)
    private int paymentDay;

    @Column(name = "payment_terms", nullable = false)
    private int paymentTerms;

    @Column(name = "payment_amount_per_term", nullable = false, precision = 12, scale = 2)
    private BigDecimal paymentAmountPerTerm;

    @Column(name = "notes")
    private String notes;

    // Required by JPA for entity reconstruction.
    protected InstallmentEntry() {
    }
}
