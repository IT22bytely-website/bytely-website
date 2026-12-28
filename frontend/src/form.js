const form = document.querySelector("form");
const statusLine = form.querySelector("[role=status]");
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const { kind, ...fields } = Object.fromEntries(new FormData(form));
  const button = form.querySelector("button");
  button.disabled = true;
  statusLine.textContent = "Sending…";
  try {
    const response = await fetch("/api/" + kind, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fields),
    });
    const result = await response.json();
    if (response.ok) {
      form.reset();
      statusLine.textContent = "Thank you. We received your enquiry.";
    } else statusLine.textContent = result.error;
  } catch {
    statusLine.textContent =
      "We could not confirm receipt. Please try again later.";
  } finally {
    button.disabled = false;
  }
});
