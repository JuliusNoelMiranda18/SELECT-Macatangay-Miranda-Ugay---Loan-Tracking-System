package com.loantracking.domain.model;

import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

// One Person object represents one row in the person table.
@Entity
@Table(name = "person")
public class Person {

    // Primary key. Hibernate generates a UUID for a new person.
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "person_id")
    private UUID personId;

    // Required name columns from the database.
    @Column(name = "first_name", nullable = false, length = 50)
    private String firstName;

    @Column(name = "middle_name", length = 50)
    private String middleName;

    @Column(name = "last_name", nullable = false, length = 50)
    private String lastName;

    // Only one person may be marked as the application's user.
    @Column(name = "is_user", nullable = false)
    private boolean user;

    // JPA requires a no-argument constructor to recreate rows as objects.
    protected Person() {
    }
}
