// Vi använder en global räknare för att ge unika ID-kopplingar i bakgrunden,
// men den synliga numreringen på skärmen (1, 2, 3) sköts dynamiskt.
let uniqueIdCounter = 0;

// FUNKTION FÖR ATT RÄKNA OM OCH UPPDATERA NUMRERINGEN LIVE
function updateNumbering() {
    // Uppdatera jobbnumreringen till vänster
    const jobBlocks = document.querySelectorAll('#job-fields-container .dynamic-form-block');
    jobBlocks.forEach((block, index) => {
        const titleEl = block.querySelector('.block-number');
        if (titleEl) titleEl.innerText = `Jobb #${index + 1}`;
    });

    // Uppdatera utbildningsnumreringen till vänster
    const eduBlocks = document.querySelectorAll('#edu-fields-container .dynamic-form-block');
    eduBlocks.forEach((block, index) => {
        const titleEl = block.querySelector('.block-number');
        if (titleEl) titleEl.innerText = `Utbildning #${index + 1}`;
    });
}

// Funktion för att skapa live-uppdatering på fälten
function bindDynamicInput(inputId, viewId, defaultText) {
    const inputEl = document.getElementById(inputId);
    const viewEl = document.getElementById(viewId);
    if (inputEl && viewEl) {
        inputEl.addEventListener('input', () => {
            viewEl.innerText = inputEl.value.trim() === "" ? defaultText : inputEl.value;
        });
    }
}

// FUNKTION FÖR ATT LÄGGA TILL NYTT JOBB
function addNewJob() {
    uniqueIdCounter++;
    const id = uniqueIdCounter;

    // 1. Skapa input-fälten till vänster (notera klassen 'block-number')
    const formContainer = document.getElementById('job-fields-container');
    const formBlock = document.createElement('div');
    formBlock.className = 'dynamic-form-block';
    formBlock.id = `job-block-${id}`;
    formBlock.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
            <strong class="block-number" style="font-size: 0.85rem; opacity: 0.7;">Jobb</strong>
            <button type="button" class="btn-remove" onclick="removeJob(${id})">Ta bort</button>
        </div>
        <input type="text" id="input-job-title-${id}" placeholder="Yrkesroll / Titel">
        <input type="text" id="input-company-${id}" placeholder="Arbetsgivare / Företag">
        <div class="input-row">
            <input type="text" id="input-job-dates-${id}" placeholder="Period (t.ex. 2022 - 2024)">
            <input type="text" id="input-job-loc-${id}" placeholder="Ort">
        </div>
        <textarea id="input-job-desc-${id}" placeholder="Beskrivning av dina arbetsuppgifter..."></textarea>
    `;
    formContainer.appendChild(formBlock);

    // 2. Skapa motsvarande textblock på CV-papperet till höger
    const cvContainer = document.getElementById('cv-job-list');
    const cvBlock = document.createElement('div');
    cvBlock.className = 'cv-item';
    cvBlock.id = `cv-job-item-${id}`;
    cvBlock.innerHTML = `
        <div class="cv-item-header">
            <h4 id="view-job-title-${id}">Yrkesroll / Titel</h4>
            <span id="view-job-dates-${id}" class="cv-date">Period</span>
        </div>
        <div class="cv-item-sub">
            <span id="view-company-${id}" class="cv-institution">Företagsnamn</span>
            <span id="view-job-loc-${id}" class="cv-item-place">Ort</span>
        </div>
        <p id="view-job-desc-${id}" class="cv-item-desc">Beskrivning...</p>
    `;
    cvContainer.appendChild(cvBlock);

    // 3. Koppla ihop för Live Preview
    bindDynamicInput(`input-job-title-${id}`, `view-job-title-${id}`, 'Yrkesroll / Titel');
    bindDynamicInput(`input-company-${id}`, `view-company-${id}`, 'Företagsnamn');
    bindDynamicInput(`input-job-dates-${id}`, `view-job-dates-${id}`, 'Period');
    bindDynamicInput(`input-job-loc-${id}`, `view-job-loc-${id}`, 'Ort');
    bindDynamicInput(`input-job-desc-${id}`, `view-job-desc-${id}`, 'Beskrivning...');

    // Kör omindexeringen så siffran stämmer direkt
    updateNumbering();
}

// FUNKTION FÖR ATT TA BORT JOBB
function removeJob(id) {
    const formBlock = document.getElementById(`job-block-${id}`);
    const cvBlock = document.getElementById(`cv-job-item-${id}`);
    if (formBlock) formBlock.remove();
    if (cvBlock) cvBlock.remove();
    
    // Räkna omedelbart om alla kvarvarande jobbsiffror
    updateNumbering();
}

// FUNKTION FÖR ATT LÄGGA TILL NY UTBILDNING
function addNewEducation() {
    uniqueIdCounter++;
    const id = uniqueIdCounter;

    // 1. Skapa input till vänster
    const formContainer = document.getElementById('edu-fields-container');
    const formBlock = document.createElement('div');
    formBlock.className = 'dynamic-form-block';
    formBlock.id = `edu-block-${id}`;
    formBlock.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
            <strong class="block-number" style="font-size: 0.85rem; opacity: 0.7;">Utbildning</strong>
            <button type="button" class="btn-remove" onclick="removeEducation(${id})">Ta bort</button>
        </div>
        <input type="text" id="input-edu-title-${id}" placeholder="Utbildningsnamn / Program">
        <input type="text" id="input-school-${id}" placeholder="Skola / Universitet">
        <div class="input-row">
            <input type="text" id="input-edu-dates-${id}" placeholder="Period">
            <input type="text" id="input-edu-loc-${id}" placeholder="Ort">
        </div>
    `;
    formContainer.appendChild(formBlock);

    // 2. Skapa textblock på CV till höger
    const cvContainer = document.getElementById('cv-edu-list');
    const cvBlock = document.createElement('div');
    cvBlock.className = 'cv-item';
    cvBlock.id = `cv-edu-item-${id}`;
    cvBlock.innerHTML = `
        <div class="cv-item-header">
            <h4 id="view-edu-title-${id}">Utbildningsnamn / Program</h4>
            <span id="view-edu-dates-${id}" class="cv-date">Period</span>
        </div>
        <div class="cv-item-sub">
            <span id="view-school-${id}" class="cv-institution">Skola / Universitet</span>
            <span id="view-edu-loc-${id}" class="cv-item-place">Ort</span>
        </div>
    `;
    cvContainer.appendChild(cvBlock);

    // 3. Koppla ihop för Live Preview
    bindDynamicInput(`input-edu-title-${id}`, `view-edu-title-${id}`, 'Utbildningsnamn / Program');
    bindDynamicInput(`input-school-${id}`, `view-school-${id}`, 'Skola / Universitet');
    bindDynamicInput(`input-edu-dates-${id}`, `view-edu-dates-${id}`, 'Period');
    bindDynamicInput(`input-edu-loc-${id}`, `view-edu-loc-${id}`, 'Ort');

    // Kör omindexeringen så siffran stämmer direkt
    updateNumbering();
}

// FUNKTION FÖR ATT TA BORT UTBILDNING
function removeEducation(id) {
    const formBlock = document.getElementById(`edu-block-${id}`);
    const cvBlock = document.getElementById(`cv-edu-item-${id}`);
    if (formBlock) formBlock.remove();
    if (cvBlock) cvBlock.remove();
    
    // Räkna omedelbart om alla kvarvarande utbildningssiffror
    updateNumbering();
}

// Event listeners för knapparna
document.getElementById('add-job-btn').addEventListener('click', addNewJob);
document.getElementById('add-edu-btn').addEventListener('click', addNewEducation);

// Skapa ett första jobb-fält och utbildnings-fält direkt när sidan laddas
addNewJob();
addNewEducation();

// STATISKA FÄLT
function setupStaticPreview(inputId, viewId, defaultText) {
    const inputEl = document.getElementById(inputId);
    const viewEl = document.getElementById(viewId);
    if (inputEl && viewEl) {
        inputEl.addEventListener('input', () => {
            viewEl.innerText = inputEl.value.trim() === "" ? defaultText : inputEl.value;
        });
    }
}
setupStaticPreview('input-name', 'view-name', 'Ditt Namn');
setupStaticPreview('input-title', 'view-title', 'Din Yrkesroll');
setupStaticPreview('input-email', 'view-email', 'epost@adress.se');
setupStaticPreview('input-phone', 'view-phone', '070-123 45 67');
setupStaticPreview('input-location', 'view-location', 'Ort, Sverige');
setupStaticPreview('input-linkedin', 'view-linkedin', 'linkedin.com/in/dittnamn');
setupStaticPreview('input-about', 'view-about', 'Här kommer din profiltext att synas...');
setupStaticPreview('input-skills', 'view-skills', 'Dina kompetenser...');
setupStaticPreview('input-languages', 'view-languages', 'Svenska (Modersmål), Engelska (Flytande)');

// PDF EXPORT (ATS-VÄNLIG)
document.getElementById('download-btn').addEventListener('click', () => {
    const element = document.getElementById('cv-document');
    const opt = {
        margin:       [0.5, 0.5, 0.5, 0.5],
        filename:     'Professionellt-CV.pdf',
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, letterRendering: true, useCORS: true },
        jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
});