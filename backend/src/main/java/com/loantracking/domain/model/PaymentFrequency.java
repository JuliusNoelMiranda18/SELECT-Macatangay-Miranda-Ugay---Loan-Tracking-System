package com.loantracking.domain.model;

// Frequencies supported by installment entries.
// The associated value matches the existing PostgreSQL column values.
public enum PaymentFrequency {
    MONTHLY("Monthly"),
    WEEKLY("Weekly");

    // Stores the database spelling for conversion at the persistence boundary.
    private final String databaseValue;

    PaymentFrequency(String databaseValue) {
        this.databaseValue = databaseValue;
    }

    // Used by PaymentFrequencyConverter when saving the entity.
    public String getDatabaseValue() {
        return databaseValue;
    }
}
