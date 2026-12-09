let barrierDatabase = [];
async function loadBarriers() {
try {
const response = await fetch('../data/barriers.json');
const data = await response.json();
barrierDatabase = data.barriers;
renderCheckboxes(barrierDatabase);
} catch (error) {
console.error('Error loading barriers.json:', error);
document.getElementById('barrier-form').innerHTML =
'Could not load barrier database. Please run via a local server or GitHub Pages.';
}
}
function renderCheckboxes(barriers) {
const form = document.getElementById('barrier-form');
form.innerHTML = barriers.map(b => `
`).join('');
}
function generateActionPlan() {
const selectedIds = Array.from(document.querySelectorAll('input[name="barrier"]:checked'))
.map(cb => cb.value);
if (selectedIds.length === 0) {
alert('Please select at least one housing barrier first.');
return;
}
const selectedSet = new Set(selectedIds);
const autoAddedPrerequisites = [];
// Dependency resolution: check if any selected barrier requires an unselected prerequisite
selectedIds.forEach(id => {
const item = barrierDatabase.find(b => b.id === id);
if (item && item.prerequisites) {
item.prerequisites.forEach(prereqId => {
if (!selectedSet.has(prereqId)) {
selectedSet.add(prereqId);
const prereqObj = barrierDatabase.find(b => b.id === prereqId);
if (prereqObj) autoAddedPrerequisites.push(prereqObj.title);
}
});
}
});
// Sort resolved barriers by priority level (0 = Urgent Triage -> 3 = Closing Step)
const orderedPlan = Array.from(selectedSet)
.map(id => barrierDatabase.find(b => b.id === id))
.filter(Boolean)
.sort((a, b) => a.priority - b.priority);
renderResults(orderedPlan, autoAddedPrerequisites);
}
function renderResults(orderedPlan, autoAdded) {
const resultsSection = document.getElementById('results-section');
const summaryPill = document.getElementById('summary-pill');
const alertBox = document.getElementById('dependency-alert');
const planList = document.getElementById('action-plan-list');
resultsSection.classList.remove('hidden');
summaryPill.textContent = ${orderedPlan.length} ordered step${orderedPlan.length > 1 ? 's' : ''};
if (autoAdded.length > 0) {
alertBox.classList.remove('hidden');
alertBox.innerHTML = <strong>Dependency Engine Alert:</strong> Based on your selection, we automatically added prerequisite step(s) (<em>${autoAdded.join(', ')}</em>) because LA County agencies require them before approving your other requests.;
} else {
alertBox.classList.add('hidden');
}
planList.innerHTML = orderedPlan.map((step, index) => `

Step ${index + 1} • Priority Level ${step.priority}
${step.title}
${step.action_summary}
Why this order matters: ${step.catch_22}
${step.resources.map(r => <div class="resource-box"> <strong>${r.name}</strong> (${r.type})<br/> <span>Contact: ${r.contact}</span><br/> <span>Required Documents: ${r.documents_needed.join(', ')}</span> </div>).join('')}

`).join('');
resultsSection.scrollIntoView({ behavior: 'smooth' });
}
document.getElementById('generate-btn').addEventListener('click', generateActionPlan);
document.getElementById('reset-btn').addEventListener('click', () => {
document.querySelectorAll('input[name="barrier"]').forEach(cb => cb.checked = false);
document.getElementById('results-section').classList.add('hidden');
});
loadBarriers();
