package com.loantracking.domain.model;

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
import jakarta.persistence.UniqueConstraint;

// Join entity for the many-to-many relationship between people and groups.
// It is an entity instead of a bare join table because it has its own UUID.
@Entity
@Table(name = "group_member", uniqueConstraints = @UniqueConstraint(columnNames = {"person_group_id", "person_id"}))
public class GroupMember {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "group_member_id")
    // Identity of this membership row.
    private UUID groupMemberId;

    // Foreign key group_member.person_group_id -> person_group.person_group_id.
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "person_group_id", nullable = false)
    private PersonGroup personGroup;

    // Foreign key group_member.person_id -> person.person_id.
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "person_id", nullable = false)
    private Person person;

    // JPA uses this constructor when materializing a membership row.
    protected GroupMember() {
    }
}
