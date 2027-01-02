package com.loantracking.domain.model;

import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

// Stores one binary proof file belonging to a payment.
@Entity
@Table(name = "payment_proof")
public class PaymentProof {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "payment_proof_id")
    // Identity of this proof row.
    private UUID paymentProofId;

    // Many proof rows may belong to one payment.
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "payment_id", nullable = false)
    private Payment payment;

    // Maps PostgreSQL BYTEA to a Java byte array.
    @Lob
    @Column(name = "proof", nullable = false)
    private byte[] proof;

    // Required by JPA when loading a proof.
    protected PaymentProof() {
    }
}
