# Content Editing Guide

This guide shows you exactly which files to edit to update your CV website content. All content is stored in simple JSON files in the `src/data/` folder.

## Quick Reference

| What to Update | File to Edit |
|----------------|--------------|
| Your name, title, bio, contact details | `src/data/profile.json` |
| Key statistics on homepage | `src/data/stats.json` |
| Career achievements | `src/data/achievements.json` |
| Work experience | `src/data/experience.json` |
| Education & qualifications | `src/data/education.json` |
| Skills (governance, AI, technical) | `src/data/skills.json` |
| Current courses (Udemy, etc.) | `src/data/courses.json` |
| AI governance motivation & goals | `src/data/aiGovernance.json` |

---

## Detailed Editing Instructions

### 1. Profile & Contact (`src/data/profile.json`)

Update your personal information:

```json
{
  "name": "Your Full Name",
  "title": "Your Current Role",
  "subtitle": "Your Career Goal",
  "bio": "Brief professional summary...",
  "email": "your.email@example.com",
  "phone": "+44 7XXX XXXXXX",
  "location": "City, Country"
}
```

**Where it appears:** Home page header and Contact page

---

### 2. Key Statistics (`src/data/stats.json`)

Update the statistics displayed prominently on the homepage:

```json
[
  {
    "label": "DQ Defects Reduced",
    "value": "46%"
  },
  {
    "label": "Manual Workload Cut",
    "value": "~50%"
  }
]
```

**Tips:**
- Keep values concise (e.g., "46%", "10+", "£2M")
- Use clear, achievement-focused labels
- Limit to 3-4 stats for visual balance

**Where it appears:** Home page statistics section

---

### 3. Achievements (`src/data/achievements.json`)

Add or edit your key career achievements:

```json
[
  {
    "title": "Achievement Title",
    "description": "Detailed description of the achievement and its impact",
    "year": "2023"
  }
]
```

**Tips:**
- Focus on measurable outcomes
- Use action verbs (Led, Implemented, Achieved)
- Include context and impact

**Where it appears:** Achievements page

---

### 4. Work Experience (`src/data/experience.json`)

Update your professional work history:

```json
[
  {
    "role": "Job Title",
    "organization": "Company Name",
    "startDate": "Jan 2020",
    "endDate": "Present",
    "highlights": [
      "First key achievement or responsibility",
      "Second achievement with metrics if possible",
      "Third notable accomplishment"
    ]
  }
]
```

**Tips:**
- List jobs in reverse chronological order (newest first)
- Use "Present" for current roles
- Include 3-5 bullet points per role
- Focus on achievements, not just duties

**Where it appears:** Experience page

---

### 5. Education (`src/data/education.json`)

Update your academic qualifications:

```json
[
  {
    "degree": "Master of Science",
    "field": "Subject Area",
    "institution": "University Name",
    "graduationYear": "2015",
    "honors": "First Class Honours",
    "notableResults": "Dissertation scored 78%, graduated top 10%"
  }
]
```

**Tips:**
- List in reverse chronological order
- Include honors/distinctions
- Mention notable achievements (awards, high grades, etc.)

**Where it appears:** Education page

---

### 6. Skills (`src/data/skills.json`)

Update your skill categories:

```json
{
  "governance": [
    "Risk Assessment & Management",
    "Data Governance & Quality"
  ],
  "transferableToAI": [
    "Ethical Framework Design",
    "Bias Detection Principles"
  ],
  "technical": [
    "Python (Learning)",
    "Data Analysis Tools"
  ]
}
```

**Tips:**
- Organize into clear categories
- Be specific (avoid vague terms like "good communicator")
- Indicate proficiency levels where relevant (e.g., "Python (Learning)")

**Where it appears:** AI Governance page

---

### 7. Courses (`src/data/courses.json`)

Update information about courses you're taking:

```json
[
  {
    "name": "Course Name",
    "platform": "Udemy",
    "status": "In Progress",
    "description": "What the course covers and why you're taking it",
    "keyLearnings": [
      "First key learning area",
      "Second key learning area"
    ],
    "startDate": "2024"
  }
]
```

**Status options:** "In Progress", "Completed", "Planned"

**Where it appears:** AI Governance page (highlighted section)

---

### 8. AI Governance (`src/data/aiGovernance.json`)

Update your AI governance motivation and goals:

```json
{
  "motivation": "Your motivation for moving into AI governance...",
  "whyThisTransition": [
    "Reason 1 why your background fits",
    "Reason 2 connecting current skills to AI"
  ],
  "skillMapping": {
    "dataGovernance": "How this skill applies to AI",
    "riskManagement": "How this skill applies to AI"
  },
  "futureGoals": [
    "Goal 1",
    "Goal 2"
  ]
}
```

**Tips:**
- Be authentic and specific
- Connect your past experience to AI governance needs
- Show you understand the AI governance landscape

**Where it appears:** AI Governance page

---

## How to Apply Changes

1. Edit the relevant JSON file(s) in `src/data/`
2. Save the file
3. The website will automatically reload with your changes
4. Check the corresponding page to verify your updates

---

## Important Notes

- **JSON Format:** Be careful with commas, quotes, and brackets. Invalid JSON will cause errors.
- **Test Regularly:** After editing, check the website to ensure it displays correctly.
- **Keep Backups:** Before making major changes, consider copying the original files.

---

## Need Help?

If something breaks:
1. Check for JSON syntax errors (missing commas, quotes, etc.)
2. Look at the browser console for error messages
3. Compare your edits to the examples in this guide
