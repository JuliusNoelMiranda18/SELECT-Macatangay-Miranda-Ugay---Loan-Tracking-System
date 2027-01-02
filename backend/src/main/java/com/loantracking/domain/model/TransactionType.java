package com.loantracking.domain.model;

// These are the only transaction types the application accepts.
// The text in parentheses is the value already used by PostgreSQL.
public enum TransactionType {
    STRAIGHT("Straight"),
    INSTALLMENT("Installment"),
    GROUP("Group");

    // Keeps the Java/API value separate from the database spelling.
    private final String databaseValue;

    TransactionType(String databaseValue) {
        this.databaseValue = databaseValue;
    }

    // Used by TransactionTypeConverter when writing to PostgreSQL.
    public String getDatabaseValue() {
        return databaseValue;
    }
}
