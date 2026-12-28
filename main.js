const samples = [
  {
    name: 'Asha Rao', role: 'Frontend Developer',
    skills: 'React, TypeScript, CSS, Jest, Git',
    experience: 'Frontend Developer | Amber Kite | 2023–Present',
    bullets: ['Reduced checkout load time from 4.2s to 2.1s by splitting the React bundle.', 'Worked on reusable components.'],
    education: 'B.Tech in Computer Science, 2023',
    clarity: 'Lead with the 50% reduction in checkout load time. Include the device and network used to measure it.',
    presentation: 'Group React and TypeScript under UI development. Link Jest to a specific checkout test.',
    detail: 'Replace “Worked on reusable components” with the components you built and how many screens adopted them.'
  },
  {
    name: 'Kabir Sen', role: 'Python Developer',
    skills: 'Python, FastAPI, PostgreSQL, Redis, Docker',
    experience: 'Backend Engineer | Birch Parcel | 2022–Present',
    bullets: ['Cut order lookup latency from 380 ms to 140 ms using Redis.', 'Helped maintain APIs.'],
    education: 'B.Sc. in Computer Science, 2022',
    clarity: 'The latency comparison is useful. Specify whether you measured the median or the 95th percentile.',
    presentation: 'Separate API development from data storage. Show where FastAPI and PostgreSQL fit in the order service.',
    detail: 'Replace “Helped maintain APIs” with an endpoint you owned, its request volume and a reliability improvement.'
  },
  {
    name: 'Meera Shah', role: 'Data Analyst',
    skills: 'SQL, Excel, Power BI, Python, pandas',
    experience: 'Reporting Analyst | Plum Harbour | 2024–Present',
    bullets: ['Automated weekly sales reports with pandas, saving six hours per week.', 'Created dashboards for management.'],
    education: 'B.Sc. in Statistics, 2024',
    clarity: 'Keep the six hours saved near the top. Name the sales team that benefited from faster reporting.',
    presentation: 'Group SQL and pandas under data preparation. Add a Power BI example under visualization.',
    detail: 'Describe one dashboard metric, who checked it and what decision it informed.'
  }
]

const guidance = [
  [/front.?end|react|ui developer/i, 'Show a user-facing feature you shipped and how you checked accessibility and loading speed.'],
  [/python|back.?end|api/i, 'Describe a Python service or automation, including error handling, tests and measured runtime.'],
  [/data|analyst|analytics/i, 'Show how you validated a dataset and used the findings to guide a business decision.'],
  [/full.?stack|software/i, 'Trace a feature from the interface to storage and explain how you tested it.']
]

const select = document.querySelector('#sample')
const role = document.querySelector('#role')
const results = document.querySelector('article')
const download = document.querySelector('#download')
const current = () => samples[select.selectedIndex]

for (const sample of samples) {
  select.add(new Option(sample.name + ' — ' + sample.role))
  document.querySelector('#roles').append(new Option(sample.role, sample.role))
}

function showSample() {
  results.hidden = true
  const s = current()
  const id = s.name.toLowerCase().replace(' ', '_')
  const resume = [s.name, s.role, id + '@example.com', '', 'SKILLS', s.skills,
    '', 'EXPERIENCE', s.experience, ...s.bullets.map(line => '- ' + line),
    '', 'EDUCATION', s.education].join('\n')
  document.querySelector('pre').textContent = resume
  download.download = id + '_resume.txt'
  document.querySelector('#filename').textContent = download.download
  download.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(resume)
}

select.addEventListener('change', showSample)
role.addEventListener('input', () => { results.hidden = true })
showSample()

document.querySelector('form').addEventListener('submit', event => {
  event.preventDefault()
  const s = current()
  const target = role.value.trim()
  const tip = target
    ? guidance.find(([pattern]) => pattern.test(target))?.[1] ??
      'Compare the ' + target + ' posting with your skills. Move the closest matching achievement to the top and explain your contribution.'
    : 'Add a short summary highlighting your ' + s.role + ' experience and strongest measurable result.'
  document.querySelector('#context').textContent = s.name + ' · ' + (target || 'General applications')
  const feedback = document.querySelector('#feedback')
  feedback.replaceChildren()
  for (const [title, text] of [
    ['Content clarity and impact', s.clarity],
    ['Skills presentation', s.presentation],
    ['Experience descriptions', s.detail],
    [target ? 'Target role recommendations' : 'General recommendations', tip]
  ]) {
    const heading = document.createElement('h3')
    heading.textContent = title
    const paragraph = document.createElement('p')
    paragraph.textContent = text
    feedback.append(heading, paragraph)
  }
  results.hidden = false
  results.focus()
})
