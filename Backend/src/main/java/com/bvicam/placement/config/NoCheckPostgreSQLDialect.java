package com.bvicam.placement.config;

import org.hibernate.dialect.PostgreSQLDialect;

/**
 * Workaround for Hibernate enum check-constraint generation NPE.
 * Disables column check constraints at the dialect level.
 */
public class NoCheckPostgreSQLDialect extends PostgreSQLDialect {

    @Override
    public boolean supportsColumnCheck() {
        return false;
    }
}
