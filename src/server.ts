import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
    CallToolRequestSchema,
    ErrorCode,
    ListToolsRequestSchema,
    McpError,
} from "@modelcontextprotocol/sdk/types.js";
import * as fs from "node:fs/promises";
import * as os from "node:os";
import * as path from "node:path";
import { JavaSpringDDDBlueprint } from "./blueprints/java-spring-ddd.js";
import { NamingEngine } from "./services/NamingEngine.js";

const server = new Server(
    {
        name: "architect-expert-mcp",
        version: "1.0.0",
    },
    {
        capabilities: {
            tools: {},
        },
    }
);

/**
 * 1. Define the "Scaffold" tool for the AI
 */
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            {
                name: "scaffold_project",
                description: "Generates a production-ready DDD repository with Maven and bilingual docs.",
                inputSchema: {
                    type: "object",
                    properties: {
                        projectName: { type: "string" },
                        targetPath: { type: "string", description: "Absolute path for the new project" },
                    },
                    required: ["projectName", "targetPath"]
                },
            },
            {
                name: "resolve_naming",
                description: "Resolves a raw concept into a professional DDD-compliant class name and provides architectural advice.",
                inputSchema: {
                    type: "object",
                    properties: {
                        concept: { type: "string", description: "The core business term (e.g., 'Payment', 'Order')" },
                        layer: { enum: ["domain", "application", "infrastructure", "interface"] },
                        intent: { type: "string", description: "What the component does (e.g., 'orchestration', 'persistence')" }
                    },
                    required: ["concept", "layer", "intent"]
                }
            }
        ],
    };
});

/**
 * 2. Execute the Scaffolding Logic
 */
function expandPath(filePath: string): string {
    if (filePath.startsWith('~')) {
        return path.join(os.homedir(), filePath.slice(1));
    }
    return path.resolve(filePath);
}
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    if (request.params.name === "scaffold_project") {
        const { projectName, targetPath } = request.params.arguments as any;

        try {
            const expandedTargetPath = expandPath(targetPath);
            const fullPath = path.join(expandedTargetPath, projectName);
            const blueprint = JavaSpringDDDBlueprint;
            const structure = blueprint.getStructure(projectName);

            const basePackagePath = structure.basePackage.replace(/\./g, "/");
            const projectPackagePath = path.join(basePackagePath, projectName.toLowerCase());

            // 1. Write Main Application Class
            const mainClassContent = blueprint.getMainClass(projectName, structure.basePackage);
            const mainClassFileName = `${projectName.charAt(0).toUpperCase() + projectName.slice(1)}Application.java`;
            const mainClassDirPath = path.join(fullPath, "src/main/java", projectPackagePath);

            await fs.mkdir(mainClassDirPath, { recursive: true });
            await fs.writeFile(path.join(mainClassDirPath, mainClassFileName), mainClassContent);

            // 2. Write application.yml
            const resourcesPath = path.join(fullPath, "src/main/resources");
            await fs.mkdir(resourcesPath, { recursive: true });
            await fs.writeFile(path.join(resourcesPath, "application.yml"), blueprint.getYml(projectName));

            // Step A: Create the entire Directory Tree
            for (const layer of structure.layers) {
                for (const sub of layer.sub) {
                    const dirPath = path.join(
                        fullPath,
                        "src/main/java",
                        basePackagePath,
                        projectName.toLowerCase(),
                        layer.name,
                        sub
                    );
                    await fs.mkdir(dirPath, { recursive: true });
                }
            }

            // Step B: Write the professional-grade pom.xml
            const pomContent = blueprint.getPomXml(projectName, structure.basePackage);
            await fs.writeFile(path.join(fullPath, "pom.xml"), pomContent);

            // Step C: Write the Bilingual README
            const readmeContent = blueprint.getReadme(projectName);
            await fs.writeFile(path.join(fullPath, "README.md"), readmeContent);

            // Step D: Initialize Git (Optional but recommended for senior flow)
            // await execAsync('git init', { cwd: fullPath });

            return {
                content: [{
                    type: "text",
                    text: `🚀 Project '${projectName}' scaffolded successfully!\n` +
                        `Architecture: ${blueprint.name}\n` +
                        `Location: ${fullPath}\n` +
                        `Files created: pom.xml, README.md, and full DDD package structure.`
                }],
            };
        } catch (error: any) {
            throw new McpError(ErrorCode.InternalError, `Scaffold failed: ${error.message}`);
        }
    }
    if (request.params.name === "resolve_naming") {
        const { concept, layer, intent } = request.params.arguments as any;

        const professionalName = NamingEngine.resolve(concept, layer, intent);
        const advice = NamingEngine.getAdvice(layer, intent);

        return {
            content: [{
                type: "text",
                text: `✅ Recommended Name: **${professionalName}**\n🏛️ Layer: ${layer}\n💡 Architect's Advice: ${advice}`
            }]
        };
    }

    throw new McpError(ErrorCode.ToolNotFound, "Tool not found");
});

const transport = new StdioServerTransport();
await server.connect(transport);