import * as fs from "node:fs/promises";
import * as path from "node:path";

export const StructureVerifier = {
    /**
     * Scans a directory for forbidden keywords that indicate architectural leakage.
     */
    async auditLayer(layerPath: string, forbiddenKeywords: string[]): Promise<string[]> {
        const violations: string[] = [];

        try {
            const files = await fs.readdir(layerPath, { recursive: true });

            for (const file of files) {
                if (typeof file !== 'string' || !file.endsWith('.java')) continue;

                const content = await fs.readFile(path.join(layerPath, file), 'utf-8');
                for (const keyword of forbiddenKeywords) {
                    if (content.includes(keyword)) {
                        violations.push(`Violation in ${file}: Found forbidden keyword "${keyword}"`);
                    }
                }
            }
        } catch (e) {
            // Layer might not exist yet, which is fine
        }

        return violations;
    }
};