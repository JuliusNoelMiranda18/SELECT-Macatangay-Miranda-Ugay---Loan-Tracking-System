package com.loantracking.domain.model;

import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

// Maps a named group of people to the person_group table.
@Entity
@Table(name = "person_group")
public class PersonGroup {

    // Database-generated identity for the group.
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "person_group_id")
    private UUID personGroupId;

    // The display name shown in the People & Groups UI.
    @Column(name = "person_group_name", nullable = false, length = 50)
    private String personGroupName;

    // Required by JPA when loading a group from PostgreSQL.
    protected PersonGroup() {
    }
}
