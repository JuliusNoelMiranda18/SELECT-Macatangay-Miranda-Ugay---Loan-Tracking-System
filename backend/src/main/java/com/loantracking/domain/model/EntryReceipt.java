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

// Stores one binary proof/receipt belonging to an entry.
@Entity
@Table(name = "entry_receipt")
public class EntryReceipt {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "entry_receipt_id")
    // Identity of this receipt row.
    private UUID entryReceiptId;

    // Many receipts may belong to one entry.
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "entry_id", nullable = false)
    private Entry entry;

    // Maps PostgreSQL BYTEA to a Java byte array.
    @Lob
    @Column(name = "receipt", nullable = false)
    private byte[] receipt;

    // Required by JPA when loading a receipt.
    protected EntryReceipt() {
    }
}
