export type DDDLayer = 'domain' | 'application' | 'infrastructure' | 'interface';

interface NamingConvention {
    suffix: string;
    prefix?: string;
    description: string;
}

const TAXONOMY: Record<DDDLayer, Record<string, NamingConvention>> = {
    domain: {
        logic: { suffix: 'DomainService', description: 'Pure business logic involving multiple entities' },
        data: { suffix: 'Aggregate', description: 'A cluster of domain objects treated as a single unit' },
        event: { suffix: 'DomainEvent', description: 'Something that happened in the domain' },
    },
    application: {
        orchestration: { suffix: 'Orchestrator', description: 'Coordinates multiple domain services or ports' },
        workflow: { suffix: 'UseCase', description: 'Represents a specific business action' },
        input: { suffix: 'Command', description: 'An intent to change state' },
        output: { suffix: 'Query', description: 'A request for information' },
    },
    infrastructure: {
        persistence: { suffix: 'PersistenceAdapter', description: 'Implementation of a repository for a database' },
        api: { suffix: 'ExternalClientAdapter', description: 'Adapter for calling third-party APIs' },
    },
    interface: {
        rest: { suffix: 'Controller', description: 'Handles incoming HTTP requests' },
        gateway: { suffix: 'InboundGateway', description: 'Unified entry point for a specific interface type' },
    }
};

export const NamingEngine = {
    resolve: (baseName: string, layer: DDDLayer, intent: string): string => {
        const capitalizedBase = baseName.charAt(0).toUpperCase() + baseName.slice(1);
        const convention = TAXONOMY[layer][intent];

        if (!convention) return `${capitalizedBase}Component`;

        return `${capitalizedBase}${convention.suffix}`;
    },

    getAdvice: (layer: DDDLayer, intent: string): string => {
        return TAXONOMY[layer][intent]?.description || "General architectural component.";
    }
};