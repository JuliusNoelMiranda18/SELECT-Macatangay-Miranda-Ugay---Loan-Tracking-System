package com.loantracking.domain.converter;

import com.loantracking.domain.model.PaymentFrequency;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

// Tells JPA how to translate PaymentFrequency to the VARCHAR column.
@Converter
public class PaymentFrequencyConverter implements AttributeConverter<PaymentFrequency, String> {

    @Override
    // Runs when Hibernate writes an InstallmentEntry to PostgreSQL.
    public String convertToDatabaseColumn(PaymentFrequency attribute) {
        return attribute == null ? null : attribute.getDatabaseValue();
    }

    @Override
    // Runs when Hibernate reads payment_frequency from PostgreSQL.
    public PaymentFrequency convertToEntityAttribute(String databaseValue) {
        if (databaseValue == null) {
            return null;
        }
        // Find the enum represented by the stored database value.
        for (PaymentFrequency frequency : PaymentFrequency.values()) {
            if (frequency.getDatabaseValue().equals(databaseValue)) {
                return frequency;
            }
        }
        throw new IllegalArgumentException("Unknown payment frequency: " + databaseValue);
    }
}
