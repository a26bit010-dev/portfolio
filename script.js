
// Get HTML Elements

const role = document.getElementById("role");
const task = document.getElementById("task");
const context = document.getElementById("context");
const constraints = document.getElementById("constraints");
const format = document.getElementById("format");

const output = document.getElementById("output");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");
const sampleBtn = document.getElementById("sampleBtn");


// Generate Prompt Function

generateBtn.addEventListener("click", function() {

    // Check required fields

    if (role.value.trim() === "" ||
        task.value.trim() === "") {

        alert("Please enter Role and Task!");

        return;
    }

    // Create Prompt

    let prompt = "";

    prompt += "ROLE:\n";
    prompt += role.value + "\n\n";

    prompt += "TASK:\n";
    prompt += task.value + "\n\n";

    if (context.value.trim() !== "") {
        prompt += "CONTEXT:\n";
        prompt += context.value + "\n\n";
    }

    if (constraints.value.trim() !== "") {
        prompt += "CONSTRAINTS:\n";
        prompt += constraints.value + "\n\n";
    }

    prompt += "OUTPUT FORMAT:\n";
    prompt += format.value + "\n\n";

    prompt += "FINAL INSTRUCTION:\n";
    prompt += "Provide a clear, accurate and useful answer.";

    // Display Generated Prompt

    output.textContent = prompt;

});


// Copy Prompt Function

copyBtn.addEventListener("click", async function() {

    const prompt = output.textContent;

    if (!prompt ||
        prompt === "Your generated prompt will appear here...") {

        alert("Please generate a prompt first!");

        return;
    }

    try {

        await navigator.clipboard.writeText(prompt);

        alert("Prompt copied successfully!");

    } catch (error) {

        // Fallback copy method

        const textArea = document.createElement("textarea");

        textArea.value = prompt;

        document.body.appendChild(textArea);

        textArea.select();

        document.execCommand("copy");

        textArea.remove();

        alert("Prompt copied successfully!");

    }

});


// Clear All Fields

clearBtn.addEventListener("click", function() {

    role.value = "";
    task.value = "";
    context.value = "";
    constraints.value = "";

    format.selectedIndex = 0;

    output.textContent =
        "Your generated prompt will appear here...";

});


// Sample Prompt Function

sampleBtn.addEventListener("click", function() {

    role.value =
        "An experienced computer science teacher";

    task.value =
        "Explain Artificial Intelligence with real-world examples.";

    context.value =
        "I am a first-year college student learning AI fundamentals.";

    constraints.value =
        "Use simple English and avoid complex technical words.";

    format.value =
        "Structured explanation";

    alert("Sample prompt loaded successfully!");

});
