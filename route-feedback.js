// Route reports and toast
function toggleFeedbackDrawer(cardUid) {
    const drawer = document.getElementById(`drawer-${cardUid}`);
    if (drawer) {
        drawer.classList.toggle("open");
    }
}

function submitFeedback(cardUid, routeCode) {
    const issueEl = document.getElementById(`issue-${cardUid}`);
    const noteEl = document.getElementById(`note-${cardUid}`);
    const drawer = document.getElementById(`drawer-${cardUid}`);
    if (!issueEl || !noteEl || !drawer) return;

    const allowedIssues = new Set([
        "Terminal or loading bay moved",
        "Signboard label changed",
        "Road rerouting",
        "Drop-off landmark inaccurate"
    ]);
    const issue = allowedIssues.has(issueEl.value) ? issueEl.value : "Other";
    const note = String(noteEl.value || "").trim().slice(0, 500);

    try {
        const stored = JSON.parse(localStorage.getItem("sakaykuliat_reports") || "[]");
        const reports = Array.isArray(stored) ? stored : [];
        reports.push({
            routeCode: String(routeCode).slice(0, 100),
            issue,
            note,
            submittedAt: new Date().toISOString()
        });
        // Keep storage bounded; reports remain on this browser/device only.
        localStorage.setItem("sakaykuliat_reports", JSON.stringify(reports.slice(-50)));
        drawer.classList.remove("open");
        noteEl.value = "";
        showToast(currentLang === "en"
            ? "Feedback saved on this device only; it has not been sent."
            : "Nai-save lang sa device na ito; hindi pa naipapadala.");
    } catch (e) {
        showToast(currentLang === "en"
            ? "Could not save feedback in this browser."
            : "Hindi ma-save ang feedback sa browser na ito.");
    }
}

function showToast(message) {
    const banner = document.getElementById("toast-banner");
    document.getElementById("toast-text").textContent = message;
    banner.style.display = "inline-flex";
    setTimeout(() => {
        banner.style.display = "none";
    }, 3000);
}
