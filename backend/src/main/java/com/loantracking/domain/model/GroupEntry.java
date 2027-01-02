package com.loantracking.domain.model;

import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.MapsId;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

// Specialization row used only when the root Entry has transaction type GROUP.
@Entity
@Table(name = "group_entry")
public class GroupEntry {

    @Id
    @Column(name = "entry_id")
    // Shared primary key: this is also the ID of the root Entry.
    private UUID entryId;

    // @MapsId tells JPA that this subtype and its root Entry share entry_id.
    @MapsId
    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "entry_id", nullable = false)
    private Entry entry;

    // The group that is responsible for this entry.
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "person_group_id", nullable = false)
    private PersonGroup personGroup;

    // Required by JPA for shared-primary-key entities.
    protected GroupEntry() {
    }
}
