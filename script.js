// MRHTML sample interactions. Everything stays in this page; no data is sent.
const phases = {
  plan: {
    number: '01',
    title: 'A little clarity goes a long way.',
    description:
      'Turn a loose collection of ideas into a shared starting point. Name the goal, gather the context, and choose what matters next.',
    example: 'Write a one-page project brief.',
    label: 'The plan',
    progress: '3 of 6',
    percent: '50%',
    tasks: [
      ['Shape the story', 'Strategy · Today'],
      ['Make room for ideas', 'Creative · Tomorrow'],
      ['Choose the next step', 'Planning · This week'],
    ],
  },
  review: {
    number: '02',
    title: 'Better ideas happen together.',
    description:
      'Keep useful feedback beside the work. Explore a few directions, capture the decisions, and give everyone the context to contribute.',
    example: 'Review the first creative direction.',
    label: 'The conversation',
    progress: '4 of 6',
    percent: '67%',
    tasks: [
      ['Share the first direction', 'Creative · Today'],
      ['Gather useful feedback', 'Team · Tomorrow'],
      ['Capture the decision', 'Notes · This week'],
    ],
  },
  ship: {
    number: '03',
    title: 'Ready for the next chapter.',
    description:
      'Give the final details a little care. Check the work, share it with the right people, and take a moment to see how far the idea has come.',
    example: 'Walk through the final launch checklist.',
    label: 'The send-off',
    progress: '5 of 6',
    percent: '83%',
    tasks: [
      ['Check the final details', 'Quality · Today'],
      ['Prepare the handover', 'Team · Tomorrow'],
      ['Share the next chapter', 'Launch · This week'],
    ],
  },
};
document.querySelectorAll('[data-phase]').forEach((button) => {
  button.addEventListener('click', () => {
    const phase = phases[button.dataset.phase];
    if (!phase) return;
    document
      .querySelectorAll('[data-phase]')
      .forEach((item) =>
        item.setAttribute('aria-pressed', String(item === button)),
      );
    document.getElementById('workflow-number').textContent = phase.number;
    document.getElementById('workflow-title').textContent = phase.title;
    document.getElementById('workflow-description').textContent =
      phase.description;
    document.getElementById('workflow-example').textContent = phase.example;
    document.getElementById('demo-phase').textContent = phase.label;
    document.getElementById('demo-progress').textContent = phase.progress;
    document.getElementById('demo-progress-bar').style.width = phase.percent;
    document.querySelectorAll('#demo-tasks li').forEach((row, index) => {
      const task = row.children[1];
      const detail = document.createElement('small');
      detail.textContent = phase.tasks[index][1];
      task.replaceChildren(
        document.createTextNode(phase.tasks[index][0]),
        detail,
      );
    });
    document.getElementById('workflow-status').textContent =
      `Sample step ${phase.number}: ${phase.title} ${phase.example}`;
  });
});
document.querySelectorAll('input[name="billing"]').forEach((input) => {
  input.addEventListener('change', () => {
    const yearly = input.value === 'yearly';
    document.getElementById('team-price').textContent = yearly ? '$9' : '$12';
    const description = yearly
      ? 'Example price: $108 per person, billed yearly.'
      : 'Example price, billed monthly.';
    document.getElementById('billing-description').textContent = description;
    document.getElementById('price-status').textContent = yearly
      ? 'Yearly example selected: 9 dollars per person per month, 108 dollars billed yearly.'
      : 'Monthly example selected: 12 dollars per person per month, billed monthly.';
  });
});
