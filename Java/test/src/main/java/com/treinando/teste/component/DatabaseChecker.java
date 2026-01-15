package com.treinando.teste.component;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import javax.sql.DataSource;
import java.sql.Connection;

@Component
public class DatabaseChecker implements CommandLineRunner {

    private final DataSource dataSource;

    public DatabaseChecker(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    @Override
    public void run(String... args) throws Exception {
        try (Connection connection = dataSource.getConnection()) {
            System.out.println("✅ Conexão com PostgreSQL estabelecida com sucesso!");
            System.out.println("URL: " + connection.getMetaData().getURL());
            System.out.println("Usuário: " + connection.getMetaData().getUserName());
        } catch (Exception e) {
            System.err.println("❌ Falha na conexão com PostgreSQL: " + e.getMessage());
        }
    }
}