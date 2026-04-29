/* ═══════════════════════════════════════════════════
   CivicSim — App Logic
   Step data, navigation, rendering, AI integration
   ═══════════════════════════════════════════════════ */

// ── Step Data ──────────────────────────────────────
const STEPS = [
  {
    id: 1,
    title: 'Register to Vote',
    subtitle: 'Your first step towards participating in Indian democracy — getting your name on the electoral roll.',
    cards: [
      { icon: '🏛️', text: 'Election Commission of India (ECI) manages all electoral rolls across the country' },
      { icon: '🎂', text: 'You must be at least 18 years old on the qualifying date (1st January of the year)' },
      { icon: '📝', text: 'Apply using Form 6 online at voters.eci.gov.in or at your nearest ERO office' },
      { icon: '🪪', text: 'Documents needed: Aadhaar card, Passport, Ration Card, or Driving Licence' }
    ],
    checklist: [
      { text: 'Indian citizen aged 18 or above', type: 'do' },
      { text: 'Ordinary resident of the constituency', type: 'do' },
      { text: 'Not disqualified by any court order', type: 'dont' },
      { text: 'Not declared of unsound mind', type: 'dont' }
    ],
    scenarios: {
      good: { title: 'What Works', text: 'Asha registered 3 months before the election. Her name appeared on the final electoral roll, and she received her EPIC card well in time.' },
      bad:  { title: 'What Goes Wrong', text: 'Rohan missed the registration deadline by just 2 days. His application was held over for the next revision — he had to wait until the next election to vote.' }
    },
    quickAsks: [
      'What is an EPIC card?',
      'Can I register the day before election?',
      'What if I moved to a new city?'
    ]
  },
  {
    id: 2,
    title: 'Verify Your Details',
    subtitle: 'Confirm that your name, photo, and polling station are correct on the electoral roll before election day.',
    cards: [
      { icon: '🔍', text: 'Check your details at voters.eci.gov.in or call the ECI helpline at 1950' },
      { icon: '✅', text: 'Verify your name, date of birth, photo, and assigned polling booth' },
      { icon: '📋', text: 'Use Form 8 to apply for corrections if any details are wrong' },
      { icon: '📅', text: 'Correction deadline is 30 days before the election — act early' }
    ],
    checklist: [
      { text: 'Name is spelled correctly on the roll', type: 'do' },
      { text: 'Mapped to the correct constituency', type: 'do' },
      { text: 'Recent and clear photo on record', type: 'do' },
      { text: 'Assigned to the correct polling station', type: 'do' }
    ],
    scenarios: {
      good: { title: 'What Works', text: 'Priya found a spelling error in her name and submitted Form 8 six weeks before the election. The correction was processed smoothly.' },
      bad:  { title: 'What Goes Wrong', text: 'Karan discovered his photo was missing from the roll on election day. He faced difficulties at the booth and almost couldn\'t vote.' }
    },
    quickAsks: [
      'What IDs are accepted at the booth?',
      'How to find my polling booth?',
      'What is Form 8?'
    ]
  },
  {
    id: 3,
    title: 'Understand the Ballot',
    subtitle: 'Know who\'s running, what they stand for, and the type of election you\'re voting in.',
    cards: [
      { icon: '🏢', text: 'State Assembly election: you vote for your MLA (Member of Legislative Assembly)' },
      { icon: '🇮🇳', text: 'General election: you vote for your MP (Member of Parliament) for Lok Sabha' },
      { icon: '🏘️', text: 'Local body election: you vote for your Councillor or Ward Member' },
      { icon: '📊', text: 'Research candidates at the ECI affidavit portal for assets & criminal records' }
    ],
    checklist: [
      { text: 'Know the number of candidates contesting', type: 'do' },
      { text: 'Recognize party symbols on the EVM', type: 'do' },
      { text: 'Check declared assets and criminal cases', type: 'do' },
      { text: 'Understand key local issues at stake', type: 'do' }
    ],
    scenarios: {
      good: { title: 'What Works', text: 'Meera checked the ECI affidavit portal, compared candidates\' backgrounds and manifestos, and voted confidently.' },
      bad:  { title: 'What Goes Wrong', text: 'Arjun arrived at the booth unsure of candidate names or party symbols. He felt confused and rushed through his vote.' }
    },
    quickAsks: [
      'What is an EVM?',
      'How to see a candidate\'s criminal record?',
      'What does an MLA do?'
    ]
  },
  {
    id: 4,
    title: 'Find Your Polling Booth',
    subtitle: 'Locate your assigned polling station, plan your route, and know the voting hours.',
    cards: [
      { icon: '📱', text: 'SMS "ECI <your EPIC number>" to 1950 to get your booth details' },
      { icon: '🌐', text: 'Use the "Know Your Booth" feature at voters.eci.gov.in' },
      { icon: '🕖', text: 'Polling hours are typically 7:00 AM to 6:00 PM' },
      { icon: '🎫', text: 'Booth slip is helpful for quick entry but not mandatory — carry your voter ID' }
    ],
    checklist: [
      { text: 'Know the exact address of your booth', type: 'do' },
      { text: 'Plan your travel and commute time', type: 'do' },
      { text: 'Double-check polling hours for your area', type: 'do' },
      { text: 'Go early to avoid long queues', type: 'do' }
    ],
    scenarios: {
      good: { title: 'What Works', text: 'Sunil checked his booth 3 days in advance, arrived at 8 AM, and was done voting in just 10 minutes with no queue.' },
      bad:  { title: 'What Goes Wrong', text: 'Neha went to the wrong booth based on outdated information and was turned away. By the time she found the right one, the queue was very long.' }
    },
    quickAsks: [
      'Can I vote at any booth?',
      'What if the booth is too far away?',
      'What is a booth slip?'
    ]
  },
  {
    id: 5,
    title: 'Carry Valid ID',
    subtitle: 'Make sure you carry an accepted photo identity document to the polling station.',
    cards: [
      { icon: '🪪', text: 'EPIC (Voter ID) card is the preferred and most widely accepted document' },
      { icon: '📄', text: 'Aadhaar card, Passport, Driving Licence, and PAN card are also accepted' },
      { icon: '🏷️', text: 'MNREGA job card, pension document, and service ID cards are valid too' },
      { icon: '📵', text: 'Soft copies and phone screenshots are NOT accepted — carry original documents' }
    ],
    checklist: [
      { text: 'EPIC (Voter ID) card', type: 'do' },
      { text: 'Aadhaar Card', type: 'do' },
      { text: 'Passport / Driving Licence / PAN Card', type: 'do' },
      { text: 'MNREGA job card / Service ID', type: 'do' }
    ],
    scenarios: {
      good: { title: 'What Works', text: 'Deepa carried her EPIC card. The officer verified her identity in just 30 seconds and she proceeded to vote smoothly.' },
      bad:  { title: 'What Goes Wrong', text: 'Rahul carried only a phone screenshot of his Aadhaar. The polling officer could not accept it, and he risked being turned away.' }
    },
    quickAsks: [
      'Is Aadhaar alone enough to vote?',
      'I lost my EPIC card — what now?',
      'Can a family member vote on my behalf?'
    ]
  },
  {
    id: 6,
    title: 'Cast Your Vote',
    subtitle: 'The moment of democracy — enter the booth, use the EVM, and verify your choice on the VVPAT.',
    cards: [
      { icon: '🪪', text: 'Show your ID → the presiding officer verifies your name on the roll' },
      { icon: '✍️', text: 'Indelible ink mark is applied on your left index finger nail' },
      { icon: '🖲️', text: 'Press the blue button on the EVM next to your chosen candidate in the private compartment' },
      { icon: '🔔', text: 'A beep sounds and the VVPAT slip shows your vote for 7 seconds to confirm' }
    ],
    checklist: [
      { text: 'EVM displays candidate names and party symbols', type: 'do' },
      { text: 'Press the blue button next to your choice', type: 'do' },
      { text: 'Beep + green light confirms your vote is recorded', type: 'do' },
      { text: 'VVPAT paper slip verifies your choice', type: 'do' }
    ],
    scenarios: {
      good: { title: 'What Works', text: 'Fatima pressed the correct button, heard the beep, and saw her chosen candidate\'s name on the VVPAT slip. Vote confirmed!' },
      bad:  { title: 'What Goes Wrong', text: 'Vikram pressed the wrong button by mistake. Unfortunately, votes on an EVM are final and cannot be changed once the button is pressed.' }
    },
    quickAsks: [
      'What is a VVPAT?',
      'What if the EVM malfunctions?',
      'Can I spoil my ballot intentionally?'
    ]
  },
  {
    id: 7,
    title: 'Understand the Result',
    subtitle: 'After voting, understand how votes are counted and results are declared in India.',
    cards: [
      { icon: '📅', text: 'Vote counting typically happens 2–5 days after the last phase of polling' },
      { icon: '👤', text: 'The Returning Officer supervises counting with party agents as observers' },
      { icon: '🏆', text: 'India uses First Past the Post — the candidate with the most votes wins' },
      { icon: '📺', text: 'Results are published live on the ECI website, Doordarshan, and news channels' }
    ],
    checklist: [
      { text: 'EVMs are sealed and stored in secure strongrooms', type: 'do' },
      { text: 'Counting starts at 8:00 AM on counting day', type: 'do' },
      { text: 'Each counting round covers one polling station\'s EVM', type: 'do' },
      { text: 'Candidate with the most votes wins the seat', type: 'do' }
    ],
    scenarios: {
      good: { title: 'What Works', text: 'In Priya\'s constituency, the winner won by just 4,200 votes. Every single vote truly mattered in deciding the outcome.' },
      bad:  { title: 'What Goes Wrong', text: '48% of eligible voters in a constituency didn\'t vote. The winner had support from only 27% of all eligible voters — weakening the democratic mandate.' }
    },
    quickAsks: [
      'What is First Past the Post?',
      'Can election results be challenged?',
      'What happens if two candidates tie?'
    ]
  }
];

// ── State ──────────────────────────────────────────
let currentStep = 0;
const visitedSteps = new Set();
let isCompleted = false;

// ── DOM References ─────────────────────────────────
const stepNav       = document.getElementById('step-nav');
const centerPanel   = document.getElementById('center-panel');
const aiMessages    = document.getElementById('ai-messages');
const aiQuickAsks   = document.getElementById('ai-quick-asks');
const progressFill  = document.getElementById('progress-fill');
const progressPct   = document.getElementById('progress-percent');
const sidebar       = document.getElementById('sidebar');
const aiPanel       = document.getElementById('ai-panel');
const overlay       = document.getElementById('overlay');
const mobileToggle  = document.getElementById('mobile-toggle');
const mobileAiToggle= document.getElementById('mobile-ai-toggle');

// ── AI Config ──────────────────────────────────────
const GEMINI_API_KEY = ''; // Paste your Gemini API key here
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

const SYSTEM_PROMPT = `You are CivicSim, a civic education assistant for Indian voters.
Use ONLY the provided step context. No political opinions. Neutral, factual, 8th-grade readability.
Under 80 words per response. If info is missing say: "For the latest information, please check voters.eci.gov.in"
Be warm, encouraging, and use simple language. Use bullet points when listing things.`;

// ── Initialize ─────────────────────────────────────
function init() {
  renderStepNav();
  goToStep(0);
  bindMobileToggle();
}

// ── Render Sidebar Step Nav ────────────────────────
function renderStepNav() {
  stepNav.innerHTML = STEPS.map((step, i) => `
    <div class="step-nav-item ${i === currentStep ? 'active' : ''} ${visitedSteps.has(i) && i !== currentStep ? 'visited' : ''}"
         data-step="${i}" id="nav-step-${i}" role="button" tabindex="0"
         aria-label="Step ${step.id}: ${step.title}">
      <div class="step-circle">
        ${visitedSteps.has(i) && i !== currentStep ? '✓' : step.id}
      </div>
      <span class="step-nav-label">${step.title}</span>
    </div>
  `).join('');

  // Bind clicks
  stepNav.querySelectorAll('.step-nav-item').forEach(item => {
    item.addEventListener('click', () => goToStep(parseInt(item.dataset.step)));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') goToStep(parseInt(item.dataset.step));
    });
  });
}

// ── Update Progress ────────────────────────────────
function updateProgress() {
  const pct = Math.round((visitedSteps.size / STEPS.length) * 100);
  progressFill.style.width = pct + '%';
  progressPct.textContent = pct + '%';
}

// ── Go To Step ─────────────────────────────────────
function goToStep(index) {
  if (index < 0 || index >= STEPS.length) return;

  currentStep = index;
  visitedSteps.add(index);

  renderStepNav();
  updateProgress();
  renderCenterPanel();
  renderQuickAsks();
  closeMobileDrawers();

  // Check completion
  if (visitedSteps.size === STEPS.length && !isCompleted) {
    isCompleted = true;
  }
}

// ── Render Center Panel ────────────────────────────
function renderCenterPanel() {
  const step = STEPS[currentStep];

  centerPanel.innerHTML = `
    <div style="animation: fadeSlideIn 0.35s ease-out">
      <!-- Header -->
      <div class="step-eyebrow">Step ${step.id} of ${STEPS.length}</div>
      <h1 class="step-title">${step.title}</h1>
      <p class="step-subtitle">${step.subtitle}</p>

      <!-- Info Cards -->
      <div class="info-cards">
        ${step.cards.map((card, i) => `
          <div class="info-card" id="info-card-${step.id}-${i}">
            <div class="info-card-icon">${card.icon}</div>
            <div class="info-card-text">${card.text}</div>
          </div>
        `).join('')}
      </div>

      <!-- Checklist -->
      <div class="checklist-section">
        <h2 class="section-heading">
          <span class="section-heading-icon">📋</span>
          Eligibility & Checklist
        </h2>
        <div class="checklist">
          ${step.checklist.map((item, i) => `
            <div class="checklist-item" id="checklist-${step.id}-${i}">
              <span class="checklist-dot ${item.type}"></span>
              <span>${item.text}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Scenarios -->
      <div class="scenarios-section">
        <h2 class="section-heading">
          <span class="section-heading-icon">🎭</span>
          Real-World Scenarios
        </h2>
        <div class="scenario-cards">
          <div class="scenario-card good" id="scenario-good-${step.id}">
            <div class="scenario-label">✅ ${step.scenarios.good.title}</div>
            <div class="scenario-text">${step.scenarios.good.text}</div>
          </div>
          <div class="scenario-card bad" id="scenario-bad-${step.id}">
            <div class="scenario-label">❌ ${step.scenarios.bad.title}</div>
            <div class="scenario-text">${step.scenarios.bad.text}</div>
          </div>
        </div>
      </div>

      <!-- Navigation -->
      <div class="step-nav-buttons">
        <button class="btn btn-secondary" id="btn-prev"
                onclick="goToStep(${currentStep - 1})"
                ${currentStep === 0 ? 'disabled' : ''}>
          ← Previous
        </button>
        <button class="btn btn-guide" id="btn-guide"
                onclick="askGuide()">
          🤖 Ask the Guide
        </button>
        ${currentStep < STEPS.length - 1 ? `
          <button class="btn btn-primary" id="btn-next"
                  onclick="goToStep(${currentStep + 1})">
            Next Step →
          </button>
        ` : `
          <button class="btn btn-primary" id="btn-complete"
                  onclick="showCompletion()">
            🎉 Complete
          </button>
        `}
      </div>
    </div>
  `;

  centerPanel.scrollTop = 0;
}

// ── Show Completion Screen ─────────────────────────
function showCompletion() {
  centerPanel.innerHTML = `
    <div class="completion-screen">
      <div class="completion-badge">🏆</div>
      <h1 class="completion-title">Congratulations, Informed Voter!</h1>
      <p class="completion-subtitle">You've completed all 7 steps of the Indian election process.</p>
      <div class="completion-stats">
        <div class="completion-stat">
          <div class="completion-stat-value">7</div>
          <div class="completion-stat-label">Steps Completed</div>
        </div>
        <div class="completion-stat">
          <div class="completion-stat-value">100%</div>
          <div class="completion-stat-label">Progress</div>
        </div>
        <div class="completion-stat">
          <div class="completion-stat-value">1</div>
          <div class="completion-stat-label">Democracy Understood</div>
        </div>
      </div>
      <button class="btn btn-primary" id="btn-restart" onclick="restart()" style="font-size:1rem; padding:14px 36px;">
        🔄 Start Over
      </button>
    </div>
  `;
}

// ── Restart ────────────────────────────────────────
function restart() {
  visitedSteps.clear();
  isCompleted = false;
  currentStep = 0;

  // Clear AI messages except welcome
  aiMessages.innerHTML = `
    <div class="ai-message welcome">
      <div class="ai-message-label">CivicSim Guide</div>
      Welcome back! Let's go through the election process again. Navigate through the steps and ask me anything.
    </div>
  `;

  renderStepNav();
  updateProgress();
  renderCenterPanel();
  renderQuickAsks();
}

// ── Render Quick Ask Buttons ───────────────────────
function renderQuickAsks() {
  const step = STEPS[currentStep];
  const label = aiQuickAsks.querySelector('.ai-quick-asks-label');
  
  aiQuickAsks.innerHTML = `
    <div class="ai-quick-asks-label">Quick Questions — Step ${step.id}</div>
    ${step.quickAsks.map((q, i) => `
      <button class="quick-ask-btn" id="quick-ask-${step.id}-${i}"
              onclick="askQuestion('${q.replace(/'/g, "\\'")}')">
        ${q}
      </button>
    `).join('')}
  `;
}

// ── AI: Build Step Context ─────────────────────────
function buildStepContext(step) {
  return `
CURRENT STEP: Step ${step.id} — ${step.title}
${step.subtitle}

KEY FACTS:
${step.cards.map(c => '• ' + c.text).join('\n')}

CHECKLIST:
${step.checklist.map(c => `• ${c.text} (${c.type === 'do' ? 'Required' : 'Disqualifying'})`).join('\n')}

GOOD SCENARIO: ${step.scenarios.good.text}
BAD SCENARIO: ${step.scenarios.bad.text}
  `.trim();
}

// ── AI: Ask Guide (explain current step) ───────────
function askGuide() {
  const step = STEPS[currentStep];
  const prompt = `Explain Step ${step.id} "${step.title}" in simple, plain language. What should a first-time voter know about this step?`;
  sendToAI(prompt, '🤖 Ask the Guide');
}

// ── AI: Ask Quick Question ─────────────────────────
function askQuestion(question) {
  sendToAI(question, question);
}

// ── AI: Send to Gemini ─────────────────────────────
async function sendToAI(userPrompt, displayLabel) {
  const step = STEPS[currentStep];
  const context = buildStepContext(step);

  // Show user question
  addMessage(displayLabel, 'user');

  // Show loading
  const loadingEl = document.createElement('div');
  loadingEl.className = 'ai-loading';
  loadingEl.innerHTML = '<div class="dot"></div><div class="dot"></div><div class="dot"></div>';
  aiMessages.appendChild(loadingEl);
  aiMessages.scrollTop = aiMessages.scrollHeight;

  try {
    if (!GEMINI_API_KEY) {
      throw new Error('NO_KEY');
    }

    const response = await fetch(GEMINI_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: SYSTEM_PROMPT }]
        },
        contents: [{
          parts: [{
            text: `Context for the current step:\n${context}\n\nUser question: ${userPrompt}`
          }]
        }],
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 200
        }
      })
    });

    const data = await response.json();

    // Remove loading
    loadingEl.remove();

    if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
      const aiText = data.candidates[0].content.parts[0].text;
      addMessage(aiText, 'ai');
    } else {
      addMessage('I couldn\'t process that request. For the latest information, please check voters.eci.gov.in', 'ai');
    }
  } catch (err) {
    loadingEl.remove();
    if (err.message === 'NO_KEY') {
      addMessage(generateOfflineResponse(userPrompt, step), 'ai');
    } else {
      addMessage('Connection error. For the latest information, please check voters.eci.gov.in', 'ai');
    }
  }
}

// ── Offline Fallback Responses ─────────────────────
function generateOfflineResponse(question, step) {
  const q = question.toLowerCase();

  // Step 1 specific
  if (q.includes('epic card') || q.includes('epic')) {
    return 'The **EPIC** (Electors Photo Identity Card) is your official Voter ID issued by the Election Commission. It has your photo, name, and constituency details. You can apply for it along with voter registration via Form 6 at voters.eci.gov.in.';
  }
  if (q.includes('register') && q.includes('day before')) {
    return 'No, you cannot register just one day before the election. Voter registration has a cutoff period. You should register well in advance — ideally during the annual revision of electoral rolls. Check voters.eci.gov.in for current deadlines.';
  }
  if (q.includes('moved') || q.includes('new city')) {
    return 'If you\'ve moved to a new city, you need to apply for transfer of your voter registration using **Form 6** (for new registration in the new constituency). Your old registration will be cancelled once the new one is processed.';
  }

  // Step 2 specific
  if (q.includes('form 8')) {
    return '**Form 8** is used to correct errors in your voter registration — like wrong name spelling, incorrect date of birth, or wrong photo. Submit it online at voters.eci.gov.in or at your local Electoral Registration Officer\'s office.';
  }
  if (q.includes('polling booth') || q.includes('find') && q.includes('booth')) {
    return 'You can find your polling booth by: (1) Visiting voters.eci.gov.in and using "Know Your Booth," (2) SMS your EPIC number to **1950**, or (3) Using the Voter Helpline app.';
  }
  if (q.includes('id') && q.includes('accepted') || q.includes('identity')) {
    return 'Accepted IDs at the polling booth include: EPIC card, Aadhaar, Passport, Driving Licence, PAN card, MNREGA job card, pension document, and service ID cards. **Phone screenshots are not accepted** — carry originals.';
  }

  // Step 3 specific
  if (q.includes('evm')) {
    return 'An **EVM** (Electronic Voting Machine) is the device used for voting in India. It displays candidate names and party symbols. You press the blue button next to your chosen candidate. It\'s tamper-proof and battery-operated, requiring no electricity.';
  }
  if (q.includes('criminal record') || q.includes('criminal')) {
    return 'You can check a candidate\'s criminal record through the **ECI affidavit portal**. All candidates must declare criminal cases, assets, and education when filing nominations. This information is publicly available.';
  }
  if (q.includes('mla') || q.includes('what does mla do')) {
    return 'An **MLA** (Member of Legislative Assembly) represents your constituency in the State Assembly. They raise local issues, participate in lawmaking, and allocate development funds for your area. You vote for an MLA in State Assembly elections.';
  }

  // Step 4 specific
  if (q.includes('any booth') || q.includes('vote at any')) {
    return 'No, you **cannot vote at any booth**. You must vote at your assigned polling station only. Each voter is mapped to a specific booth based on their registered address. Check your assigned booth at voters.eci.gov.in.';
  }
  if (q.includes('booth') && q.includes('far')) {
    return 'If your booth is far away, plan your travel early. Employers must give paid time off for voting. Some areas have transport arranged by local authorities. The ECI ensures booths are within 2 km of habitations in most areas.';
  }
  if (q.includes('booth slip')) {
    return 'A **booth slip** is a document distributed before elections that shows your polling station details. It speeds up the process at the booth but is **not mandatory** — you can vote by showing any accepted photo ID.';
  }

  // Step 5 specific
  if (q.includes('aadhaar') && q.includes('enough')) {
    return 'Yes, **Aadhaar card alone is sufficient** as a valid photo ID at the polling booth. It\'s one of the 12 accepted identity documents. However, carry the original — phone screenshots are not accepted.';
  }
  if (q.includes('lost') && q.includes('epic')) {
    return 'If you lost your EPIC card, you can: (1) Apply for a duplicate at your local ERO office, (2) Use any other accepted photo ID (Aadhaar, Passport, DL, PAN) to vote, (3) Apply online at voters.eci.gov.in.';
  }
  if (q.includes('family') || q.includes('behalf')) {
    return '**No**, voting by proxy is not allowed in Indian elections. Each person must vote in person at their assigned polling station. It\'s an offence to impersonate another voter — punishable under election law.';
  }

  // Step 6 specific
  if (q.includes('vvpat')) {
    return '**VVPAT** (Voter Verifiable Paper Audit Trail) is a machine attached to the EVM that prints a paper slip showing your vote. The slip is visible for 7 seconds behind a glass window, then drops into a sealed box for verification.';
  }
  if (q.includes('malfunction') || q.includes('evm') && q.includes('problem')) {
    return 'If an EVM malfunctions, the **presiding officer** replaces it with a reserve EVM. Voting is temporarily paused and then resumed. Any votes already recorded on the faulty EVM may be re-polled if necessary.';
  }
  if (q.includes('spoil') || q.includes('intentionally')) {
    return 'You can choose **NOTA** (None Of The Above) — the last option on the EVM — to formally reject all candidates. You cannot "spoil" a ballot on an EVM like you could on paper ballots. NOTA counts as a valid vote but doesn\'t affect results.';
  }

  // Step 7 specific
  if (q.includes('first past the post') || q.includes('fptp')) {
    return '**First Past the Post (FPTP)** means the candidate with the most votes wins — no minimum percentage needed. India uses this system. It\'s simple but means a candidate can win without a majority of total votes cast.';
  }
  if (q.includes('challenged') || q.includes('result') && q.includes('challenge')) {
    return 'Yes, election results can be challenged by filing an **election petition** in the High Court within 45 days. Grounds include corrupt practices, voter fraud, or violations of election law. The court can order a re-count or fresh election.';
  }
  if (q.includes('tie')) {
    return 'If two candidates receive exactly the same number of votes, the result is decided by **drawing lots** (a random pick) conducted by the Returning Officer. This is extremely rare but has happened in a few local elections.';
  }

  // Generic guide-like response
  if (q.includes('explain') || q.includes('guide') || q.includes('tell me about')) {
    return `**Step ${step.id}: ${step.title}**\n\n${step.subtitle}\n\n` +
      step.cards.map(c => `• ${c.text}`).join('\n') +
      `\n\nFor more details, check voters.eci.gov.in.`;
  }

  // Default response uses step context
  return `Here's what you need to know about **${step.title}**:\n\n` +
    step.cards.slice(0, 2).map(c => `• ${c.text}`).join('\n') +
    `\n\nFor more details, visit voters.eci.gov.in or call the ECI helpline at 1950.`;
}

// ── Add Message to AI Panel ────────────────────────
function addMessage(text, type) {
  const msg = document.createElement('div');
  msg.className = 'ai-message';

  if (type === 'user') {
    msg.innerHTML = `
      <div class="ai-message-label" style="color: var(--text-muted);">You asked</div>
      ${escapeHtml(text)}
    `;
    msg.style.background = 'rgba(232, 160, 32, 0.06)';
    msg.style.borderColor = 'rgba(232, 160, 32, 0.15)';
  } else {
    msg.innerHTML = `
      <div class="ai-message-label">CivicSim Guide</div>
      ${formatMarkdown(text)}
    `;
  }

  aiMessages.appendChild(msg);
  aiMessages.scrollTop = aiMessages.scrollHeight;
}

// ── Helpers ────────────────────────────────────────
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function formatMarkdown(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>')
    .replace(/• /g, '<br>• ');
}

// ── Mobile Drawer Toggle ───────────────────────────
function bindMobileToggle() {
  mobileToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('active');
  });

  mobileAiToggle.addEventListener('click', () => {
    aiPanel.classList.toggle('open');
    overlay.classList.toggle('active');
  });

  overlay.addEventListener('click', closeMobileDrawers);
}

function closeMobileDrawers() {
  sidebar.classList.remove('open');
  aiPanel.classList.remove('open');
  overlay.classList.remove('active');
}

// ── Launch ─────────────────────────────────────────
init();
