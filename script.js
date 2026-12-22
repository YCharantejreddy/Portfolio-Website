// Illustrative paths only. No external requests or customer data.
const paths = {
  ec2: [
    ["Ticket|Claude identifies demo-07.", "Health check|The instance is unresponsive.", "Checkpoint|Save the current state.", "Awaiting approval|No reboot until an operator approves."],
    ["Resume|Load the approved request.", "Backup check|The last snapshot is too old.", "EBS snapshot|Create a fresh recovery point.", "Reboot and verify|The instance passes its health check."],
    ["Ticket|Claude identifies demo-07.", "Health check|All checks pass.", "Stop|No reboot needed."],
    ["Retry|Snapshot request R42 arrives again.", "Lock and check|R42 already has a snapshot.", "Reuse result|Return the existing snapshot ID."]
  ],
  platform: [
    ["React workspace|Submit a patch audit.", "FastAPI|Accept the background job.", "Agent worker|Run the audit on Fargate.", "Workspace|Display the completed report."],
    ["React workspace|Look up a directory entry.", "FastAPI|Forward the request to the agent.", "MCP tool|Lambda queries the directory.", "Workspace|Return the matching entry."]
  ],
  audit: [false, true].map(approved => [
    "Database event|Tenant A exports a table.",
    "Tenant-scoped search|Retrieve rule A-12 from tenant A.",
    "A-12|Exports require prior approval.",
    approved ? "Match|Approval is on file. No ticket needed." : "Flag for review|Open a ServiceNow ticket citing A-12."
  ])
};
for (const select of document.querySelectorAll(".demo select")) {
  const draw = () => {
    const steps = paths[select.id][select.selectedIndex].map(line => {
      const [title, description] = line.split("|");
      const item = document.createElement("li");
      const heading = document.createElement("b");
      heading.textContent = title;
      item.append(heading, description);
      return item;
    });
    select.nextElementSibling.replaceChildren(...steps);
  };
  select.addEventListener("change", draw);
  draw();
}
