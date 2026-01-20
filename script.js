/* SwimFit Pro interactivity */
(function() {
  const strokeSelect = document.getElementById('strokeSelect');
  const levelSelect = document.getElementById('levelSelect');
  const goalSelect = document.getElementById('goalSelect');
  const exerciseList = document.getElementById('exerciseList');
  const planForm = document.getElementById('planForm');
  const planOutput = document.getElementById('planOutput');

  const EXERCISES = {
    freestyle: {
      mobility: [
        { title: 'Band Shoulder Flexion', desc: 'Open lats and maintain overhead position.', reps: '2×12', load: 'Light band', video: 'https://www.youtube.com/embed/YSxHifyI6s8' },
        { title: 'Thoracic Rotation on Floor', desc: 'Improve rotation for breathing and alignment.', reps: '2×10/side', load: 'Bodyweight', video: 'https://www.youtube.com/embed/t5cijJJq-l8' },
        { title: 'Ankle Dorsiflexion Rock', desc: 'Better kick efficiency via ankle mobility.', reps: '2×15', load: 'Bodyweight', video: 'https://www.youtube.com/embed/KEuTmuD22q4' },
      ],
      strength: [
        { title: 'Single-Arm DB Row', desc: 'Lat strength for catch and pull.', reps: '3×8/arm', load: 'Moderate', video: 'https://www.youtube.com/embed/XQqr4hKN24w' },
        { title: 'Incline Push-Up', desc: 'Shoulder-friendly pressing for stability.', reps: '3×10', load: 'Bodyweight', video: 'https://www.youtube.com/embed/aClxtmIIG00' },
        { title: 'Romanian Deadlift', desc: 'Posterior chain for body alignment.', reps: '3×8', load: 'Moderate', video: 'https://www.youtube.com/embed/ScVe6C-KNaU' },
      ],
      power: [
        { title: 'Med Ball Chest Pass', desc: 'Develop entry speed and connection.', reps: '4×6', load: '3–5kg', video: 'https://www.youtube.com/embed/mJlMEq4SQdg' },
        { title: 'Box Jump (Low)', desc: 'Elastic power without overload.', reps: '4×5', load: 'Low box', video: 'https://www.youtube.com/embed/NBY9-kTuHEk' },
      ],
      core: [
        { title: 'Dead Bug', desc: 'Anti-extension core control for streamline.', reps: '3×8/side', load: 'Bodyweight', video: 'https://www.youtube.com/embed/4XLEnwUr1d8' },
        { title: 'Side Plank', desc: 'Lateral stability for balanced rotation.', reps: '3×30s/side', load: 'Bodyweight', video: 'https://www.youtube.com/embed/K2VljzCC16g' },
      ],
      conditioning: [
        { title: 'Assault Bike Intervals', desc: 'Breathing control and pacing.', reps: '6×:30 on/:30 off', load: 'Z3', video: 'https://www.youtube.com/embed/lDu0G3wnPGE' },
      ],
    },
    backstroke: {
      mobility: [
        { title: 'Wall Shoulder Opener', desc: 'Anterior tissue length for neutral shoulders.', reps: '2×12', load: 'Bodyweight', video: 'https://www.youtube.com/embed/hfJFxVHW2CE' },
        { title: 'T-Spine Foam Roll', desc: 'Thoracic extension for arm recovery.', reps: '2×45s', load: 'Foam roller', video: 'https://www.youtube.com/embed/b8Nww0fxzs8' },
      ],
      strength: [
        { title: 'Face Pull', desc: 'Scapular retraction for stable recovery.', reps: '3×12', load: 'Light', video: 'https://www.youtube.com/embed/rep-qVOkqgk' },
        { title: 'Hip Thrust', desc: 'Glute drive for body position.', reps: '3×10', load: 'Moderate', video: 'https://www.youtube.com/embed/LM8XHLYJoYs' },
        { title: 'Bird Dog Row', desc: 'Posterior chain + anti-rotation.', reps: '3×8/side', load: 'Light', video: 'https://www.youtube.com/embed/wiFNA3sqjCA' },
      ],
      power: [
        { title: 'Med Ball Overhead Throw', desc: 'Backstroke arm speed and rhythm.', reps: '4×6', load: '3–5kg', video: 'https://www.youtube.com/embed/vXckQfHdJ4Y' },
      ],
      core: [
        { title: 'Hollow Hold', desc: 'Maintain body line against extension.', reps: '3×30–40s', load: 'Bodyweight', video: 'https://www.youtube.com/embed/LlDNef_Ztsc' },
        { title: 'Reverse Crunch', desc: 'Lower abs for hip control.', reps: '3×12', load: 'Bodyweight', video: 'https://www.youtube.com/embed/hyZlJcmR3RQ' },
      ],
      conditioning: [
        { title: 'RowErg Spikes', desc: 'Posterior drive similar to pull.', reps: '8×:20 on/:40 off', load: 'Z4', video: 'https://www.youtube.com/embed/4WGYhA-QyC4' },
      ],
    },
    breaststroke: {
      mobility: [
        { title: 'Hip Adductor Rockbacks', desc: 'Hip abduction/adduction range for kick.', reps: '2×10/side', load: 'Bodyweight', video: 'https://www.youtube.com/embed/XY9G-lMdY_A' },
        { title: 'Ankle Eversion Band', desc: 'Ankle control for whip kick.', reps: '2×12/side', load: 'Light band', video: 'https://www.youtube.com/embed/h8EQy7bEF_8' },
      ],
      strength: [
        { title: 'Goblet Squat', desc: 'Leg drive and posture maintenance.', reps: '3×8', load: 'Moderate', video: 'https://www.youtube.com/embed/MeIiIdhvXT4' },
        { title: 'Cable Adduction', desc: 'Adductor strength for kick power.', reps: '3×12/side', load: 'Light–Moderate', video: 'https://www.youtube.com/embed/siKDjNVqxSE' },
        { title: 'Push-Up', desc: 'Upper body rhythm and support.', reps: '3×10', load: 'Bodyweight', video: 'https://www.youtube.com/embed/IODxDxX7oi4' },
      ],
      power: [
        { title: 'Jump Squat (Low)', desc: 'Explosive hip/knee extension.', reps: '4×6', load: 'Bodyweight', video: 'https://www.youtube.com/embed/A-cFYWvaHr0' },
        { title: 'Med Ball Slam', desc: 'Timing and explosive snap.', reps: '4×6', load: '3–5kg', video: 'https://www.youtube.com/embed/joOJvsGBDeQ' },
      ],
      core: [
        { title: 'Pallof Press', desc: 'Anti-rotation core for symmetrical pull.', reps: '3×12/side', load: 'Light', video: 'https://www.youtube.com/embed/AH_QZLm_0-s' },
        { title: 'Stir the Pot', desc: 'Whole-core endurance.', reps: '3×10/dir', load: 'Swiss ball', video: 'https://www.youtube.com/embed/L38wT1QXhS4' },
      ],
      conditioning: [
        { title: 'SkiErg Tempo', desc: 'Upper-body endurance and timing.', reps: '12×:30 on/:30 off', load: 'Z2–Z3', video: 'https://www.youtube.com/embed/kihn77_TgS8' },
      ],
    },
    butterfly: {
      mobility: [
        { title: 'Lat Foam Roll + Reach', desc: 'Length for overhead recovery.', reps: '2×45s', load: 'Foam roller', video: 'https://www.youtube.com/embed/dNilld-M8lg' },
        { title: 'Hip Hinge Prep', desc: 'Groove hinge for undulation power.', reps: '2×12', load: 'Bodyweight', video: 'https://www.youtube.com/embed/1-6JbG3sJ_Y' },
      ],
      strength: [
        { title: 'Romanian Deadlift', desc: 'Posterior chain power base.', reps: '3×8', load: 'Moderate', video: 'https://www.youtube.com/embed/ScVe6C-KNaU' },
        { title: 'Chest-Supported Row', desc: 'Upper back endurance for pull.', reps: '3×10', load: 'Moderate', video: 'https://www.youtube.com/embed/dIhMN1D_6Mk' },
        { title: 'Landmine Press', desc: 'Scap-friendly pressing for rhythm.', reps: '3×8/side', load: 'Moderate', video: 'https://www.youtube.com/embed/kTuMxtCTfRY' },
      ],
      power: [
        { title: 'Broad Jump', desc: 'Horizontal power for undulation.', reps: '4×5', load: 'Bodyweight', video: 'https://www.youtube.com/embed/PUWWparallxh4' },
        { title: 'Med Ball Scoop Toss', desc: 'Hip-driven explosive patterning.', reps: '4×6', load: '3–5kg', video: 'https://www.youtube.com/embed/g4F4MrJ98LY' },
      ],
      core: [
        { title: 'Arch-Hollow Roll', desc: 'Dynamic control front to back.', reps: '3×8', load: 'Bodyweight', video: 'https://www.youtube.com/embed/hCGFBu9x6NY' },
        { title: 'Weighted Plank', desc: 'Isometric strength for stability.', reps: '3×30–45s', load: 'Light plate', video: 'https://www.youtube.com/embed/pvIjsG5Svck' },
      ],
      conditioning: [
        { title: 'Bike Sprint Pyramid', desc: 'Power endurance and recovery.', reps: '10×:15/:45', load: 'Z4 bursts', video: 'https://www.youtube.com/embed/lDu0G3wnPGE' },
      ],
    }
  };

  function renderExercises() {
    const stroke = strokeSelect.value;
    const level = levelSelect.value; // reserved for future progression
    const goal = goalSelect.value;

    const data = EXERCISES[stroke];
    const cards = [];

    const orderBias = goal === 'mobility' ? ['mobility', 'core', 'strength', 'power', 'conditioning']
                      : goal === 'power' ? ['power', 'strength', 'core', 'mobility', 'conditioning']
                      : goal === 'endurance' ? ['conditioning', 'core', 'strength', 'mobility', 'power']
                      : ['strength', 'power', 'mobility', 'core', 'conditioning'];

    orderBias.forEach(cat => {
      if (!data[cat]) return;
      data[cat].forEach(ex => {
        cards.push(cardHTML({
          title: ex.title,
          desc: ex.desc,
          meta: `${capitalize(stroke)} · ${capitalize(cat)} · ${levelLabel(level)}`,
          reps: ex.reps,
          load: ex.load,
          video: ex.video,
        }));
      });
    });

    exerciseList.innerHTML = cards.join('');
  }

  function cardHTML({ title, desc, meta, reps, load, video }) {
    return `
      <article class="card exercise">
        ${video ? `<div class="video-container"><iframe src="${video}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>` : ''}
        <div class="meta">${meta}</div>
        <div class="title">${title}</div>
        <div class="desc">${desc}</div>
        <div class="meta">Prescription: ${reps} · Load: ${load}</div>
      </article>
    `;
  }

  function levelLabel(level) {
    return level === 'beginner' ? 'Base' : level === 'intermediate' ? 'Build' : 'Peak';
  }
  function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  function sample(arr, n) {
    const a = [...arr];
    const out = [];
    while (a.length && out.length < n) {
      const i = Math.floor(Math.random() * a.length);
      out.push(a.splice(i, 1)[0]);
    }
    return out;
  }

  function buildPlan({ stroke, level, goal, days }) {
    const db = EXERCISES[stroke];
    const workouts = [];

    const vol = level === 'beginner' ? { str: '2–3×8–10', pow: '3×5–6', core: '3×30–40s' }
               : level === 'intermediate' ? { str: '3–4×6–8', pow: '4×5–6', core: '3×40–50s' }
               : { str: '4×5–6', pow: '4–5×4–6', core: '4×45–60s' };

    const bias = goal === 'mobility' ? ['mobility','core','strength','power']
               : goal === 'power' ? ['power','strength','core','mobility']
               : goal === 'endurance' ? ['conditioning','core','strength','mobility']
               : ['strength','power','core','mobility'];

    for (let d = 0; d < days; d++) {
      const dayFocus = bias[d % bias.length];
      const warmup = sample(db.mobility, 2);
      const main = [];
      if (dayFocus === 'strength' || dayFocus === 'power') {
        main.push(...sample(db.strength, 2));
        main.push(...sample(db.power, 1));
      } else if (dayFocus === 'mobility') {
        main.push(...sample(db.mobility, 2));
        main.push(...sample(db.strength, 1));
      } else if (dayFocus === 'conditioning') {
        main.push(...sample(db.conditioning, 1));
        main.push(...sample(db.strength, 1));
      } else {
        main.push(...sample(db.strength, 2));
      }
      const finisher = sample(db.core, 2);

      workouts.push({
        title: `Day ${d+1}: ${capitalize(dayFocus)}`,
        warmup, main, finisher, vol,
      });
    }
    return workouts;
  }

  function renderPlan(workouts) {
    const html = workouts.map(w => `
      <div class="workout">
        <h4>${w.title}</h4>
        <span class="label">Warm-up</span>
        <ul>
          ${w.warmup.map(x => `<li>${x.title} — ${x.reps}</li>`).join('')}
        </ul>
        <span class="label">Main Set</span>
        <ul>
          ${w.main.map(x => `<li>${x.title} — ${(x.reps || w.vol.str)}</li>`).join('')}
        </ul>
        <span class="label">Core / Finisher</span>
        <ul>
          ${w.finisher.map(x => `<li>${x.title} — ${(x.reps || w.vol.core)}</li>`).join('')}
        </ul>
      </div>
    `).join('');
    planOutput.innerHTML = html;
  }

  // Events
  if (strokeSelect) strokeSelect.addEventListener('change', renderExercises);
  if (levelSelect) levelSelect.addEventListener('change', renderExercises);
  if (goalSelect) goalSelect.addEventListener('change', renderExercises);

  if (planForm) {
    planForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const stroke = document.getElementById('planStroke').value;
      const level = document.getElementById('planLevel').value;
      const goal = document.getElementById('planGoal').value;
      const days = parseInt(document.getElementById('planDays').value, 10) || 3;
      const workouts = buildPlan({ stroke, level, goal, days });
      renderPlan(workouts);
      try { localStorage.setItem('swimfit:lastPlan', JSON.stringify({ stroke, level, goal, days, workouts })); } catch {}
    });
  }

  // Initial render + restore last plan
  (function init() {
    // Only render exercises if on exercises page
    if (exerciseList) {
      renderExercises();
    }
    
    // Only restore plan if on planner page
    if (planOutput) {
      try {
        const last = JSON.parse(localStorage.getItem('swimfit:lastPlan') || 'null');
        if (last && Array.isArray(last.workouts)) {
          document.getElementById('planStroke').value = last.stroke;
          document.getElementById('planLevel').value = last.level;
          document.getElementById('planGoal').value = last.goal;
          document.getElementById('planDays').value = last.days;
          renderPlan(last.workouts);
        }
      } catch {}
    }
  })();
})();
