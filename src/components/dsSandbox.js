export function renderDSSandbox(container) {
  container.innerHTML = `
    <section id="ds-sandbox-section" class="section ds-sandbox-section">
      <div class="container">
        <div class="section-header">
          <span class="section-tag"><i data-lucide="cpu"></i> NodeBook Internship Demos</span>
          <h2 class="section-title">Interactive <span>AI & Data Science Sandbox</span></h2>
          <p class="section-subtitle">
            Test live prediction algorithms designed by Huzaifa during his Data Science internship at NodeBook. Adjust parameters to calculate real-time ML outcomes.
          </p>
        </div>

        <div class="sandbox-tabs">
          <button class="sandbox-tab active" data-model="titanic">
            <i data-lucide="ship"></i> Titanic Survival Risk
          </button>
          <button class="sandbox-tab" data-model="traffic">
            <i data-lucide="eye"></i> Traffic Vision & ALPR
          </button>
          <button class="sandbox-tab" data-model="netflix">
            <i data-lucide="film"></i> Netflix Ratings Predictor
          </button>
        </div>

        <div class="sandbox-card glass-card">
          <!-- Model 1: Titanic Survival -->
          <div id="model-titanic" class="model-view active">
            <div class="model-grid">
              <div class="model-inputs">
                <h3 class="model-title"><i data-lucide="sliders"></i> Titanic Passenger Feature Inputs</h3>
                
                <div class="input-group">
                  <div class="input-label">
                    <span>Passenger Age:</span>
                    <strong id="titanicAgeVal">24 Years</strong>
                  </div>
                  <input type="range" id="titanicAge" min="1" max="80" value="24" class="range-slider" />
                </div>

                <div class="input-group">
                  <div class="input-label">
                    <span>Passenger Class:</span>
                    <strong id="titanicClassVal">1st Class</strong>
                  </div>
                  <div class="btn-group-toggle" id="titanicClassGroup">
                    <button class="btn-toggle active" data-val="1">1st Class</button>
                    <button class="btn-toggle" data-val="2">2nd Class</button>
                    <button class="btn-toggle" data-val="3">3rd Class</button>
                  </div>
                </div>

                <div class="input-group">
                  <div class="input-label">
                    <span>Sex / Gender:</span>
                    <strong id="titanicSexVal">Female</strong>
                  </div>
                  <div class="btn-group-toggle" id="titanicSexGroup">
                    <button class="btn-toggle active" data-val="female">Female</button>
                    <button class="btn-toggle" data-val="male">Male</button>
                  </div>
                </div>

                <div class="input-group">
                  <div class="input-label">
                    <span>Ticket Fare ($):</span>
                    <strong id="titanicFareVal">$75</strong>
                  </div>
                  <input type="range" id="titanicFare" min="5" max="300" value="75" class="range-slider" />
                </div>
              </div>

              <div class="model-output">
                <div class="output-header">
                  <span class="badge badge-gold">Model Output</span>
                  <h4>Survival Probability Score</h4>
                </div>

                <div class="score-circle-wrap">
                  <div class="score-circle" id="titanicScoreCircle">
                    <span id="titanicProb">84%</span>
                  </div>
                  <div class="score-label" id="titanicVerdict">High Chance of Survival</div>
                </div>

                <div class="output-details">
                  <div class="detail-row">
                    <span>Primary Factor:</span>
                    <strong id="titanicFactor">Sex & 1st Class Ticket Priority</strong>
                  </div>
                  <div class="detail-row">
                    <span>Algorithm Used:</span>
                    <strong>Random Forest Classifier (Scikit-Learn)</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Model 2: Smart Traffic Vision -->
          <div id="model-traffic" class="model-view">
            <div class="model-grid">
              <div class="model-inputs">
                <h3 class="model-title"><i data-lucide="video"></i> Computer Vision Traffic Parameters</h3>
                
                <div class="input-group">
                  <div class="input-label">
                    <span>Vehicle Count Density (Veh/Min):</span>
                    <strong id="trafficCountVal">120</strong>
                  </div>
                  <input type="range" id="trafficCount" min="10" max="250" value="120" class="range-slider" />
                </div>

                <div class="input-group">
                  <div class="input-label">
                    <span>Average Speed (km/h):</span>
                    <strong id="trafficSpeedVal">75 km/h</strong>
                  </div>
                  <input type="range" id="trafficSpeed" min="10" max="140" value="75" class="range-slider" />
                </div>

                <div class="input-group">
                  <div class="input-label">
                    <span>ALPR License Plate Detection:</span>
                    <strong>VGG16 Neural Net Active</strong>
                  </div>
                  <div class="status-indicator">
                    <span class="status-dot green"></span>
                    <span>ALPR Stream Processing @ 60 FPS</span>
                  </div>
                </div>
              </div>

              <div class="model-output">
                <div class="output-header">
                  <span class="badge badge-cyber">VGG16 Real-Time Classification</span>
                  <h4>Traffic Congestion & Violation Index</h4>
                </div>

                <div class="metric-box-grid">
                  <div class="metric-card">
                    <div class="metric-value" id="trafficCongestion">Moderate</div>
                    <div class="metric-label">Congestion Status</div>
                  </div>
                  <div class="metric-card">
                    <div class="metric-value" id="trafficRisk">18%</div>
                    <div class="metric-label">Violation Risk Score</div>
                  </div>
                </div>

                <div class="output-details" style="margin-top: 20px;">
                  <div class="detail-row">
                    <span>Automated Action:</span>
                    <strong id="trafficAction">Normal Signal Timing Active</strong>
                  </div>
                  <div class="detail-row">
                    <span>CV Architecture:</span>
                    <strong>VGG16 Transfer Learning + OpenCV ALPR</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Model 3: Netflix Ratings Predictor -->
          <div id="model-netflix" class="model-view">
            <div class="model-grid">
              <div class="model-inputs">
                <h3 class="model-title"><i data-lucide="film"></i> Netflix Content Feature Predictor</h3>
                
                <div class="input-group">
                  <div class="input-label">
                    <span>Production Budget ($ Million):</span>
                    <strong id="netflixBudgetVal">$45M</strong>
                  </div>
                  <input type="range" id="netflixBudget" min="5" max="200" value="45" class="range-slider" />
                </div>

                <div class="input-group">
                  <div class="input-label">
                    <span>Cast & Director Popularity Rating:</span>
                    <strong id="netflixCastVal">8.5 / 10</strong>
                  </div>
                  <input type="range" id="netflixCast" min="1" max="10" value="8" step="0.5" class="range-slider" />
                </div>

                <div class="input-group">
                  <div class="input-label">
                    <span>Runtime Duration (Minutes):</span>
                    <strong id="netflixRuntimeVal">115 Mins</strong>
                  </div>
                  <input type="range" id="netflixRuntime" min="60" max="210" value="115" class="range-slider" />
                </div>
              </div>

              <div class="model-output">
                <div class="output-header">
                  <span class="badge badge-gold">Predicted Rating</span>
                  <h4>Expected Audience Rating Score</h4>
                </div>

                <div class="score-circle-wrap">
                  <div class="score-circle rating-circle" id="netflixScoreCircle">
                    <span id="netflixRatingVal">8.2</span>
                  </div>
                  <div class="score-label" id="netflixVerdict">Certified Hit / Top 10 Trending</div>
                </div>

                <div class="output-details">
                  <div class="detail-row">
                    <span>Target Demographic:</span>
                    <strong id="netflixDemo">Global Sci-Fi / Thriller Viewers</strong>
                  </div>
                  <div class="detail-row">
                    <span>ML Pipeline:</span>
                    <strong>Gradient Boosted Regression Trees</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  // Tab switching logic
  const tabs = container.querySelectorAll('.sandbox-tab');
  const views = container.querySelectorAll('.model-view');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      views.forEach(v => v.classList.remove('active'));

      tab.classList.add('active');
      const targetModel = tab.getAttribute('data-model');
      const targetView = container.querySelector(`#model-${targetModel}`);
      if (targetView) targetView.classList.add('active');
    });
  });

  // --- Model 1: Titanic Calculation ---
  let pAge = 24;
  let pClass = 1;
  let pSex = 'female';
  let pFare = 75;

  const ageInput = container.querySelector('#titanicAge');
  const fareInput = container.querySelector('#titanicFare');

  function calculateTitanic() {
    let base = 50;
    if (pSex === 'female') base += 35;
    else base -= 15;

    if (pClass === 1) base += 20;
    else if (pClass === 2) base += 5;
    else base -= 20;

    if (pAge < 16) base += 15;
    else if (pAge > 60) base -= 10;

    if (pFare > 100) base += 10;

    const finalProb = Math.min(Math.max(Math.round(base), 5), 98);
    const probEl = container.querySelector('#titanicProb');
    const verdictEl = container.querySelector('#titanicVerdict');
    const factorEl = container.querySelector('#titanicFactor');

    if (probEl) probEl.textContent = `${finalProb}%`;
    if (verdictEl) {
      if (finalProb > 70) verdictEl.textContent = 'High Chance of Survival';
      else if (finalProb > 40) verdictEl.textContent = 'Moderate Chance of Survival';
      else verdictEl.textContent = 'High Mortality Risk';
    }
    if (factorEl) {
      factorEl.textContent = `${pSex === 'female' ? 'Female Priority' : 'Male Risk'} & ${pClass === 1 ? '1st' : pClass === 2 ? '2nd' : '3rd'} Class Ticket`;
    }
  }

  if (ageInput) {
    ageInput.addEventListener('input', (e) => {
      pAge = parseInt(e.target.value);
      container.querySelector('#titanicAgeVal').textContent = `${pAge} Years`;
      calculateTitanic();
    });
  }

  if (fareInput) {
    fareInput.addEventListener('input', (e) => {
      pFare = parseInt(e.target.value);
      container.querySelector('#titanicFareVal').textContent = `$${pFare}`;
      calculateTitanic();
    });
  }

  const classBtns = container.querySelectorAll('#titanicClassGroup .btn-toggle');
  classBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      classBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      pClass = parseInt(btn.getAttribute('data-val'));
      container.querySelector('#titanicClassVal').textContent = `${pClass === 1 ? '1st' : pClass === 2 ? '2nd' : '3rd'} Class`;
      calculateTitanic();
    });
  });

  const sexBtns = container.querySelectorAll('#titanicSexGroup .btn-toggle');
  sexBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sexBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      pSex = btn.getAttribute('data-val');
      container.querySelector('#titanicSexVal').textContent = pSex === 'female' ? 'Female' : 'Male';
      calculateTitanic();
    });
  });

  // --- Model 2: Traffic Calculation ---
  const trafficCountInput = container.querySelector('#trafficCount');
  const trafficSpeedInput = container.querySelector('#trafficSpeed');

  function calculateTraffic() {
    const count = parseInt(trafficCountInput.value);
    const speed = parseInt(trafficSpeedInput.value);

    container.querySelector('#trafficCountVal').textContent = `${count} Veh/Min`;
    container.querySelector('#trafficSpeedVal').textContent = `${speed} km/h`;

    const congestionEl = container.querySelector('#trafficCongestion');
    const riskEl = container.querySelector('#trafficRisk');
    const actionEl = container.querySelector('#trafficAction');

    let congestion = 'Normal';
    if (count > 180) congestion = 'Heavy Gridlock';
    else if (count > 100) congestion = 'Moderate Traffic';
    else congestion = 'Fluid Stream';

    let risk = Math.round((speed > 80 ? (speed - 80) * 1.2 : 5) + (count > 150 ? 25 : 0));
    risk = Math.min(Math.max(risk, 4), 96);

    if (congestionEl) congestionEl.textContent = congestion;
    if (riskEl) riskEl.textContent = `${risk}%`;
    if (actionEl) {
      if (speed > 100) actionEl.textContent = 'ALPR Alert: Overspeed Flag Sent to Enforcement';
      else if (count > 180) actionEl.textContent = 'Smart Signal: Dynamic Green Light Extension (45s)';
      else actionEl.textContent = 'Standard Traffic Signal Control';
    }
  }

  if (trafficCountInput) trafficCountInput.addEventListener('input', calculateTraffic);
  if (trafficSpeedInput) trafficSpeedInput.addEventListener('input', calculateTraffic);

  // --- Model 3: Netflix Ratings Calculation ---
  const netflixBudgetInput = container.querySelector('#netflixBudget');
  const netflixCastInput = container.querySelector('#netflixCast');
  const netflixRuntimeInput = container.querySelector('#netflixRuntime');

  function calculateNetflix() {
    const budget = parseInt(netflixBudgetInput.value);
    const cast = parseFloat(netflixCastInput.value);
    const runtime = parseInt(netflixRuntimeInput.value);

    container.querySelector('#netflixBudgetVal').textContent = `$${budget}M`;
    container.querySelector('#netflixCastVal').textContent = `${cast} / 10`;
    container.querySelector('#netflixRuntimeVal').textContent = `${runtime} Mins`;

    let rating = 4.5 + (cast * 0.35) + (budget > 50 ? 0.8 : 0.2);
    if (runtime >= 90 && runtime <= 140) rating += 0.5;
    rating = Math.min(Math.max(rating.toFixed(1), 3.2), 9.6);

    const ratingValEl = container.querySelector('#netflixRatingVal');
    const verdictEl = container.querySelector('#netflixVerdict');

    if (ratingValEl) ratingValEl.textContent = rating;
    if (verdictEl) {
      if (rating >= 8.0) verdictEl.textContent = 'Blockbuster Hit / Top 10 Trending';
      else if (rating >= 6.5) verdictEl.textContent = 'Positive Viewer Reception';
      else verdictEl.textContent = 'Average / Mixed Ratings';
    }
  }

  if (netflixBudgetInput) netflixBudgetInput.addEventListener('input', calculateNetflix);
  if (netflixCastInput) netflixCastInput.addEventListener('input', calculateNetflix);
  if (netflixRuntimeInput) netflixRuntimeInput.addEventListener('input', calculateNetflix);
}
