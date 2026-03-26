document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const btnLoad = document.getElementById('btn-load');
    const loadStatus = document.getElementById('load-status');
    const inputDataDir = document.getElementById('data-dir');
    
    const step2Card = document.getElementById('step-2');
    const inputQuery = document.getElementById('query');
    const btnGenerate = document.getElementById('btn-generate');
    const inputFramework = document.getElementById('framework');
    const generateStatus = document.getElementById('generate-status');
    
    const resultsArea = document.getElementById('results-area');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    const tcRenderArea = document.getElementById('tc-render-area');
    const scriptRenderArea = document.getElementById('script-render-area');
    const btnDownloadTc = document.getElementById('btn-download-tc');
    const btnDownloadScript = document.getElementById('btn-download-script');
    
    // State
    let generatedTestCases = "";
    let generatedScript = "";
    let scriptExtension = ".py";

    // --- Helpers ---
    function setStatus(element, message, type = 'info', isLoading = false) {
        let iconHtml = '';
        if (isLoading) {
            iconHtml = '<div class="spinner"></div>';
        } else if (type === 'success') {
            iconHtml = '<i class="fa-solid fa-circle-check"></i>';
        } else if (type === 'error') {
            iconHtml = '<i class="fa-solid fa-circle-exclamation"></i>';
        } else {
            iconHtml = '<i class="fa-solid fa-circle-info"></i>';
        }
        
        element.innerHTML = `${iconHtml} <span class="status-${type}">${message}</span>`;
    }

    function clearStatus(element) {
        element.innerHTML = '';
    }

    function downloadFile(content, filename, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    // --- Event Listeners ---

    // 1. Load Documents
    btnLoad.addEventListener('click', async () => {
        const dataDir = inputDataDir.value.trim();
        if (!dataDir) return;

        btnLoad.disabled = true;
        setStatus(loadStatus, 'Loading and processing documents...', 'info', true);
        
        try {
            const response = await fetch('/api/load', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ dataDir })
            });
            
            const data = await response.json();
            
            if (response.ok && data.success) {
                setStatus(loadStatus, data.message, 'success');
                // Enable Step 2
                step2Card.classList.remove('disabled');
                inputQuery.disabled = false;
                btnGenerate.disabled = false;
                btnLoad.classList.remove('pulse-glow');
            } else {
                setStatus(loadStatus, data.error || 'Failed to load documents.', 'error');
            }
        } catch (error) {
            setStatus(loadStatus, `Network error: ${error.message}`, 'error');
        } finally {
            btnLoad.disabled = false;
        }
    });

    // 2. Generate
    btnGenerate.addEventListener('click', async () => {
        const query = inputQuery.value.trim();
        const framework = inputFramework.value;
        
        if (!query) {
            inputQuery.focus();
            return;
        }

        btnGenerate.disabled = true;
        resultsArea.classList.add('hidden');
        setStatus(generateStatus, 'Generating test cases and scripts using AI...', 'info', true);
        
        try {
            const response = await fetch('/api/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query, framework })
            });
            
            const data = await response.json();
            
            if (response.ok && data.success) {
                clearStatus(generateStatus);
                
                // Set data
                generatedTestCases = data.test_cases;
                generatedScript = data.script;
                scriptExtension = data.extension;
                
                // Render Markdown
                tcRenderArea.innerHTML = marked.parse(generatedTestCases);
                scriptRenderArea.textContent = generatedScript;
                
                // Clear any previous evaluation
                document.getElementById('eval-render-area').innerHTML = "";
                clearStatus(document.getElementById('eval-status'));
                
                // Update specific tab titles if needed
                tabBtns[1].textContent = `Automation Script (${framework})`;
                
                // Show results
                resultsArea.classList.remove('hidden');
            } else {
                setStatus(generateStatus, data.error || 'Failed to generate.', 'error');
            }
        } catch (error) {
            setStatus(generateStatus, `Network error: ${error.message}`, 'error');
        } finally {
            btnGenerate.disabled = false;
        }
    });

    // 2.5 Evaluation Logic
    document.getElementById('btn-run-eval').addEventListener('click', async () => {
        const query = inputQuery.value.trim();
        const evalStatus = document.getElementById('eval-status');
        const evalArea = document.getElementById('eval-render-area');
        const btn = document.getElementById('btn-run-eval');

        btn.disabled = true;
        setStatus(evalStatus, 'Evaluating quality and syntax...', 'info', true);
        evalArea.innerHTML = "";

        try {
            const response = await fetch('/api/evaluate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    query: query,
                    test_cases: generatedTestCases,
                    script: generatedScript
                })
            });
            const data = await response.json();
            if (response.ok && data.success) {
                clearStatus(evalStatus);
                evalArea.innerHTML = marked.parse(data.report);
            } else {
                setStatus(evalStatus, data.error || 'Evaluation failed.', 'error');
            }
        } catch (error) {
            setStatus(evalStatus, error.message, 'error');
        } finally {
            btn.disabled = false;
        }
    });

    // 3. Tabs Logic
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active to clicked
            btn.classList.add('active');
            document.getElementById(btn.dataset.target).classList.add('active');
        });
    });

    // 4. Download Buttons
    btnDownloadTc.addEventListener('click', () => {
        downloadFile(generatedTestCases, 'test_cases.md', 'text/markdown');
    });

    btnDownloadScript.addEventListener('click', () => {
        downloadFile(generatedScript, `test_script${scriptExtension}`, 'text/plain');
    });

    // --- Innovation Suite Logic ---

    // Tabs
    const innTabBtns = document.querySelectorAll('.inn-tab');
    const innTabContents = document.querySelectorAll('.inn-content');
    innTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            innTabBtns.forEach(b => b.classList.remove('active'));
            innTabContents.forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(btn.dataset.target).classList.add('active');
        });
    });

    // Multimodal
    document.getElementById('btn-inn-multimodal').addEventListener('click', async () => {
        const fileInput = document.getElementById('inn-image');
        const query = document.getElementById('inn-query').value.trim();
        const framework = document.getElementById('framework').value;
        const statusEl = document.getElementById('status-multimodal');
        const resEl = document.getElementById('res-multimodal');
        const btn = document.getElementById('btn-inn-multimodal');
        
        if (!fileInput.files[0] || !query) {
            setStatus(statusEl, 'Please provide both an image and a query.', 'error');
            return;
        }

        btn.disabled = true;
        setStatus(statusEl, 'Analyzing UI Mockup...', 'info', true);
        resEl.textContent = "";

        const formData = new FormData();
        formData.append('image', fileInput.files[0]);
        formData.append('query', query);
        formData.append('framework', framework);

        try {
            const response = await fetch('/api/generate_multimodal', {
                method: 'POST',
                body: formData
            });
            const data = await response.json();
            if (response.ok && data.success) {
                clearStatus(statusEl);
                resEl.textContent = data.script;
            } else {
                setStatus(statusEl, data.error || 'Failed.', 'error');
            }
        } catch (error) {
            setStatus(statusEl, error.message, 'error');
        } finally {
            btn.disabled = false;
        }
    });

    // Auto Heal
    document.getElementById('btn-inn-heal').addEventListener('click', async () => {
        const broken_script = document.getElementById('inn-broken-script').value.trim();
        const error_log = document.getElementById('inn-error-log').value.trim();
        const new_dom = document.getElementById('inn-new-dom').value.trim();
        const statusEl = document.getElementById('status-healing');
        const resEl = document.getElementById('res-healing');
        const btn = document.getElementById('btn-inn-heal');
        
        if (!broken_script || !error_log || !new_dom) {
            setStatus(statusEl, 'All fields required.', 'error');
            return;
        }

        btn.disabled = true;
        setStatus(statusEl, 'Healing script. Please wait...', 'info', true);
        resEl.textContent = "";

        try {
            const response = await fetch('/api/heal_script', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ broken_script, error_log, new_dom })
            });
            const data = await response.json();
            if (response.ok && data.success) {
                clearStatus(statusEl);
                resEl.textContent = data.script;
            } else {
                setStatus(statusEl, data.error, 'error');
            }
        } catch (error) {
            setStatus(statusEl, error.message, 'error');
        } finally {
            btn.disabled = false;
        }
    });

    // Synthetic Data
    document.getElementById('btn-inn-synthetic').addEventListener('click', async () => {
        const business_rules = document.getElementById('inn-rules').value.trim();
        const statusEl = document.getElementById('status-synthetic');
        const resEl = document.getElementById('res-synthetic');
        const btn = document.getElementById('btn-inn-synthetic');
        
        if (!business_rules) {
            setStatus(statusEl, 'Rules required.', 'error'); return;
        }

        btn.disabled = true;
        setStatus(statusEl, 'Generating data...', 'info', true);
        resEl.textContent = "";

        try {
            const response = await fetch('/api/generate_data', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ business_rules })
            });
            const data = await response.json();
            if (response.ok && data.success) {
                clearStatus(statusEl);
                resEl.textContent = data.data;
            } else {
                setStatus(statusEl, data.error, 'error');
            }
        } catch (error) {
            setStatus(statusEl, error.message, 'error');
        } finally {
            btn.disabled = false;
        }
    });

    // API Chaos
    document.getElementById('btn-inn-chaos').addEventListener('click', async () => {
        const api_spec = document.getElementById('inn-api-spec').value.trim();
        const statusEl = document.getElementById('status-chaos');
        const resEl = document.getElementById('res-chaos');
        const btn = document.getElementById('btn-inn-chaos');
        
        if (!api_spec) {
            setStatus(statusEl, 'API Spec required.', 'error'); return;
        }

        btn.disabled = true;
        setStatus(statusEl, 'Generating Chaos Fuzzer...', 'info', true);
        resEl.textContent = "";

        try {
            const response = await fetch('/api/chaos_api', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ api_spec })
            });
            const data = await response.json();
            if (response.ok && data.success) {
                clearStatus(statusEl);
                resEl.textContent = data.script;
            } else {
                setStatus(statusEl, data.error, 'error');
            }
        } catch (error) {
            setStatus(statusEl, error.message, 'error');
        } finally {
            btn.disabled = false;
        }
    });
});
