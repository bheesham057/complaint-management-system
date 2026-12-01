
const fs = require("fs");
const path = require("path");

// Directories to ignore
const IGNORE_DIRS = [
    ".git",
    "node_modules",
    "__pycache__",
    ".venv",
    "venv",
    "env",
    ".idea",
    ".vscode",
    "dist",
    "build",
    "coverage",
    ".next",
    ".cache",
    "vendor"
];

// Files to ignore
const IGNORE_FILES = [
    ".DS_Store",
    "Thumbs.db",
    ".env",
    ".env.local",
    "npm-debug.log",
    "yarn-error.log"
];

// Extensions to ignore
const IGNORE_EXTENSIONS = [
    ".pyc",
    ".pyo",
    ".log",
    ".tmp"
];

function shouldIgnore(name, isDirectory) {
    if (isDirectory && IGNORE_DIRS.includes(name)) {
        return true;
    }

    if (!isDirectory && IGNORE_FILES.includes(name)) {
        return true;
    }

    if (
        !isDirectory &&
        IGNORE_EXTENSIONS.includes(path.extname(name))
    ) {
        return true;
    }

    return false;
}

function generateTree(directory, prefix = "", root = directory) {
    let output = "";

    const items = fs.readdirSync(directory, {
        withFileTypes: true
    })
    .filter(item => !shouldIgnore(item.name, item.isDirectory()))
    .sort((a, b) => {
        if (a.isDirectory() !== b.isDirectory()) {
            return a.isDirectory() ? -1 : 1;
        }
        return a.name.localeCompare(b.name);
    });

    items.forEach((item, index) => {
        const isLast = index === items.length - 1;
        const connector = isLast ? "└── " : "├── ";

        output += prefix + connector + item.name + "\n";

        if (item.isDirectory()) {
            const newPrefix = prefix + (isLast ? "    " : "│   ");

            output += generateTree(
                path.join(directory, item.name),
                newPrefix,
                root
            );
        }
    });

    return output;
}

// Project directory
const projectPath = path.resolve(process.argv[2] || ".");

// Output file
const outputFile = path.join(projectPath, "structure.md");

try {
    const projectName = path.basename(projectPath);

    const tree = generateTree(projectPath);

    const markdown = `# ${projectName} - Project Structure

Generated automatically by tree.js.

\`\`\`text
${projectName}/
${tree}\`\`\`

`;

    // Save structure.md
    fs.writeFileSync(outputFile, markdown, "utf8");

    console.log("\nProject structure generated successfully!");
    console.log("-------------------------------------------");
    console.log(markdown);
    console.log(`Saved to: ${outputFile}`);

} catch (error) {
    console.error("Error generating project structure:", error.message);
    process.exit(1);
}
