export interface ProjectStructure {
    projectName: string;
    basePackage: string;
    layers: { name: string; sub: string[] }[];
    dependencies: string[];
}

export const JavaSpringDDDBlueprint = {
    name: "Java Spring Boot DDD",
    description: "Enterprise-grade Hexagonal Architecture for Spring Boot 3.x",

    /**
     * Defines the directory hierarchy for a clean DDD structure.
     */
    getStructure: (projectName: string): ProjectStructure => ({
        projectName,
        basePackage: "com.expert.arch", // You can make this dynamic later
        layers: [
            {
                name: "domain",
                sub: ["model", "service", "repository", "exception", "event"]
            },
            {
                name: "application",
                sub: ["usecase", "dto", "port/in", "port/out"]
            },
            {
                name: "infrastructure",
                sub: ["persistence", "external/adapter", "config", "messaging"]
            },
            {
                name: "interface",
                sub: ["rest", "handler", "request", "response"]
            }
        ],
        dependencies: [
            "spring-boot-starter-web",
            "spring-boot-starter-data-jpa",
            "spring-boot-starter-validation",
            "lombok",
            "mapstruct",
            "h2" // Default for quick prototyping
        ]
    }),

    /**
     * Generates a production-ready pom.xml content.
     */
    getPomXml: (projectName: string, basePackage: string) => `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.2.0</version>
        <relativePath/> 
    </parent>
    <groupId>${basePackage}</groupId>
    <artifactId>${projectName}</artifactId>
    <version>0.0.1-SNAPSHOT</version>
    <name>${projectName}</name>
    <description>Scaffolded by Arch-Expert MCP</description>

    <properties>
        <java.version>17</java.version>
        <org.mapstruct.version>1.5.5.Final</org.mapstruct.version>
    </properties>

    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>
        <dependency>
            <groupId>org.projectlombok</groupId>
            <artifactId>lombok</artifactId>
            <optional>true</optional>
        </dependency>
        <dependency>
            <groupId>org.mapstruct</groupId>
            <artifactId>mapstruct</artifactId>
            <version>\${org.mapstruct.version}</version>
        </dependency>
        <dependency>
            <groupId>com.h2database</groupId>
            <artifactId>h2</artifactId>
            <scope>runtime</scope>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
            </plugin>
        </plugins>
    </build>
</project>`,

    getMainClass: (projectName: string, basePackage: string) => {
        const className = `${projectName.charAt(0).toUpperCase() + projectName.slice(1)}Application`;
        return `package ${basePackage}.${projectName.toLowerCase()};

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class ${className} {
    public static void main(String[] args) {
        SpringApplication.run(${className}.class, args);
    }
}
`;
    },

    /**
     * Generates a clean application.yml.
     */
    getYml: (projectName: string) => `spring:
  application:
    name: ${projectName}
  datasource:
    url: jdbc:h2:mem:${projectName}-db;DB_CLOSE_DELAY=-1
    driver-class-name: org.h2.Driver
    username: sa
    password: password
  jpa:
    database-platform: org.hibernate.dialect.H2Dialect
    hibernate:
      ddl-auto: update
    show-sql: true

server:
  port: 8080

logging:
  level:
    root: INFO
    com.expert.arch: DEBUG
`,

    /**
     * Generates a Bilingual ADR (Architectural Decision Record)
     */
    getReadme: (projectName: string) => `# ${projectName}

## Architecture Style: Domain-Driven Design (DDD)
This project follows a Hexagonal (Ports & Adapters) structure to ensure the domain logic is isolated from infrastructure concerns.

### Layer Responsibilities
* **Domain**: Pure business logic and entities. No dependencies on external frameworks.
* **Application**: Orchestrates use cases and defines ports for external communication.
* **Infrastructure**: Implements ports (Persistence, External APIs) using specific technologies (JPA, Kafka).
* **Interface**: Entry points for the system (REST, CLI).

---

## 架构风格：领域驱动设计 (DDD)
该项目采用六边形架构（端口与适配器），以确保领域逻辑与基础设施关注点分离。

### 分层职责
* **Domain (领域层)**: 纯业务逻辑与实体。不依赖外部框架。
* **Application (应用层)**: 编排用例并定义外部通信端口。
* **Infrastructure (基础设施层)**: 使用特定技术（JPA, Kafka）实现端口。
* **Interface (接口层)**: 系统入口（REST, CLI）。`
};