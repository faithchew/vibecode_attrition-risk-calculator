
  // =============================================
  // CALCULATE FUNCTION
  // Runs when the button is clicked.
  // Reads form values → scores them → shows result.
  // =============================================

  function calculate() {

    // STEP 1: Read all input values
    // parseInt converts text → whole number; "|| 0" handles empty fields
    const tenure      = parseInt(document.getElementById('tenure').value) || 0;
    const engagement  = parseInt(document.getElementById('engagement').value);
    const absences    = parseInt(document.getElementById('absences').value) || 0;
    const performance = document.getElementById('performance').value;
    const promotion   = document.getElementById('promotion').value;
    const manager     = document.getElementById('manager').value;

    // STEP 2: Validate — stop if required dropdowns are empty
    if (!performance || !promotion || !manager) {
      alert('Please fill in all fields before calculating.');
      return;
    }

    // STEP 3: Score each factor (higher score = higher risk, max 100)
    let score = 0;
    const factors = [];

    // TENURE: newer employees are higher risk
    if (tenure <= 1) {
      score += 20;
      factors.push('Very short tenure (≤1 year) — onboarding and early engagement are critical');
    } else if (tenure <= 3) {
      score += 10;
      factors.push('Early-stage tenure (1–3 years) — monitor career development conversations');
    }

    // ENGAGEMENT: low engagement is the strongest predictor
    // Invert: engagement 10 = 0 risk points, engagement 1 = 27 risk points
    const engagementRisk = Math.round((10 - engagement) * 3);
    score += engagementRisk;
    if (engagement <= 4) {
      factors.push('Low engagement score (' + engagement + '/10) — consider a stay interview');
    } else if (engagement <= 6) {
      factors.push('Moderate engagement score (' + engagement + '/10) — worth checking in');
    }

    // ABSENCES: frequent unplanned absences signal disengagement
    if (absences >= 6) {
      score += 20;
      factors.push('High unplanned absences (' + absences + ' in 6 months) — may indicate disengagement');
    } else if (absences >= 3) {
      score += 10;
      factors.push('Moderate unplanned absences (' + absences + ' in 6 months) — worth a check-in');
    }

    // PERFORMANCE: both underperformers and top performers carry risk
    if (performance === 'needs') {
      score += 15;
      factors.push('Needs Improvement rating — at risk of disengagement or managed exit');
    } else if (performance === 'exceeds') {
      score += 8;
      factors.push('Exceeds Expectations — high performer; may be sought by competitors');
    }

    // PROMOTION: no promotion in 2 years increases risk
    if (promotion === 'no') {
      score += 10;
      factors.push('No promotion in the last 2 years — career progression conversations recommended');
    }

    // MANAGER: poor manager relationship is a top reason people leave
    if (manager === 'poor') {
      score += 20;
      factors.push('Poor manager relationship — people leave managers, not companies');
    } else if (manager === 'neutral') {
      score += 8;
      factors.push('Neutral manager relationship — room to strengthen the connection');
    }

    // STEP 4: Cap score at 100
    score = Math.min(score, 100);

    // STEP 5: Determine risk level
    let level, icon, action, cssClass;

    if (score <= 30) {
      level = 'Low Risk'; icon = '🟢'; cssClass = 'low';
      action = 'No immediate action required. Maintain regular check-ins and continue development conversations. Recognise and reinforce what is working well.';
    } else if (score <= 60) {
      level = 'Medium Risk'; icon = '🟡'; cssClass = 'medium';
      action = 'Schedule a stay interview within the next 30 days. Explore career aspirations, address concerns, and review whether workload and recognition are aligned with expectations.';
    } else {
      level = 'High Risk'; icon = '🔴'; cssClass = 'high';
      action = 'Immediate manager intervention recommended. Escalate to HRBP if manager relationship is a factor. Consider retention package or role redesign. Document all actions taken.';
    }

    // STEP 6: Display results

    // Get result panel and swap colour class
    const resultEl = document.getElementById('result');
    resultEl.classList.remove('low', 'medium', 'high');
    resultEl.classList.add(cssClass);

    // Update text content of each result element
    document.getElementById('resultIcon').textContent  = icon;
    document.getElementById('resultLevel').textContent = level;
    document.getElementById('scoreText').textContent   = score + ' / 100';
    document.getElementById('actionText').textContent  = action;

    // Animate the score bar width
    document.getElementById('scoreFill').style.width = score + '%';

    // Build factors list — clear old items first, then add new ones
    const factorsList = document.getElementById('factorsList');
    factorsList.innerHTML = '';

    if (factors.length === 0) {
      factors.push('No significant risk factors identified across all dimensions');
    }

    // forEach loops through each item in the array
    factors.forEach(function(factor) {
      const li = document.createElement('li');
      li.textContent = factor;
      factorsList.appendChild(li);
    });

    // Show the result panel (was display:none)
    resultEl.style.display = 'block';

    // Smooth scroll to result
    resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }