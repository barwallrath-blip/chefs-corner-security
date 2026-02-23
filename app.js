function calculateID() {

    // Simulated user role (client-side vulnerability)
    const isAdmin =false;

    // Vulnerability: Hardcoded secret seed exposed in client-side JavaScript
    const seed = "chefs2026";
    const recipeName = "SECRETSAUCE";

    const data = seed + recipeName;

    // Simple hash simulation (deterministic ID generation)
    let hash = 0;
    for (let i = 0; i < data.length; i++) {
        hash = data.charCodeAt(i) + ((hash << 5) - hash);
    }

    const generatedID = hash.toString();
    const protectedID = generatedID;

    // Display generated ID
    document.getElementById("recipeID").innerText = generatedID;

    // Access control check (intentionally vulnerable - client-side enforcement)
    if (generatedID === protectedID && isAdmin) {
        document.getElementById("recipeContent").innerText =
            "🧠 If the client can interpret it, the attacker can manipulate it.";
    } else {
        document.getElementById("recipeContent").innerText =
            "ACCESS DENIED";
    }

    // Reveal result section
    document.getElementById("result").classList.remove("hidden");
}
