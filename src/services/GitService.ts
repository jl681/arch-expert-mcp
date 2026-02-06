import { exec } from "node:child_process";
import * as fs from "node:fs/promises";
import * as path from "node:path";
import { promisify } from "node:util";

const execAsync = promisify(exec);

export const GitService = {
    /**
     * Initializes a git repo, adds a .gitignore, and creates the first commit.
     */
    async initializeRepo(projectPath: string, projectName: string) {
        try {
            // 1. Initialize Git
            await execAsync("git init", { cwd: projectPath });

            // 2. Create a professional .gitignore
            const gitIgnoreContent = `
# Java / Spring Boot
target/
*.class
*.jar
*.war
*.ear

# IDEs
.idea/
*.iml
.vscode/
.settings/
.classpath
.project

# Environment / Logs
*.log
.env
bin/
`;
            await fs.writeFile(path.join(projectPath, ".gitignore"), gitIgnoreContent.trim());

            // 3. First Commit using Conventional Commits
            await execAsync("git add .", { cwd: projectPath });
            await execAsync(
                `git commit -m "feat: initial ddd scaffold for ${projectName}"`,
                { cwd: projectPath }
            );

            return "✅ Git initialized with professional .gitignore and initial commit.";
        } catch (error: any) {
            return `⚠️ Git setup failed: ${error.message}`;
        }
    }
};