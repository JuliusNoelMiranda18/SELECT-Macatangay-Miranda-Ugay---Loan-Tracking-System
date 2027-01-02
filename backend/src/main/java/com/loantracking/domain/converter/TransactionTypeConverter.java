package com.loantracking.domain.converter;

import com.loantracking.domain.model.TransactionType;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

// Tells JPA how to translate TransactionType to the VARCHAR column.
@Converter
public class TransactionTypeConverter implements AttributeConverter<TransactionType, String> {

    @Override
    // Runs when Hibernate writes an Entry to the database.
    public String convertToDatabaseColumn(TransactionType attribute) {
        return attribute == null ? null : attribute.getDatabaseValue();
    }

    @Override
    // Runs when Hibernate reads transaction_type from the database.
    public TransactionType convertToEntityAttribute(String databaseValue) {
        if (databaseValue == null) {
            return null;
        }
        // Find the enum whose database spelling matches the stored value.
        for (TransactionType type : TransactionType.values()) {
            if (type.getDatabaseValue().equals(databaseValue)) {
                return type;
            }
        }
        throw new IllegalArgumentException("Unknown transaction type: " + databaseValue);
    }
}
