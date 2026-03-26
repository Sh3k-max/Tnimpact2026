const API_BASE = "http://localhost:5000/api";

export const loadDocs = async (dataDir = "data/input") => {
  const response = await fetch(`${API_BASE}/load`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ dataDir }),
  });
  return await response.json();
};

export const uploadDocs = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  const response = await fetch(`${API_BASE}/upload`, {
    method: "POST",
    body: formData,
  });
  return await response.json();
};

export const generateTests = async (query, framework = "Selenium Python", uiContext = "") => {
  const response = await fetch(`${API_BASE}/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, framework, uiContext }),
  });
  return await response.json();
};

export const evaluateTests = async (query, testCases, script) => {
  const response = await fetch(`${API_BASE}/evaluate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, test_cases: testCases, script }),
  });
  return await response.json();
};

export const healScript = async (broken, error, doc) => {
  const response = await fetch(`${API_BASE}/heal_script`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ broken_script: broken, error_log: error, new_dom: doc }),
  });
  return await response.json();
};

export const chatWithCopilot = async (query, testCases = "") => {
  const response = await fetch(`${API_BASE}/copilot`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, test_cases: testCases }),
  });
  return await response.json();
};

export const multimodalGen = async (query, imageFile, framework = "Selenium Python") => {
  const formData = new FormData();
  formData.append("query", query);
  formData.append("image", imageFile);
  formData.append("framework", framework);
  const response = await fetch(`${API_BASE}/multimodal`, {
    method: "POST",
    body: formData,
  });
  return await response.json();
};

export const healBrokenScript = async (broken, error, doc) => {
  const response = await fetch(`${API_BASE}/heal_script`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ broken_script: broken, error_log: error, new_dom: doc }),
  });
  return await response.json();
};

export const generateSyntheticData = async (rules) => {
  const response = await fetch(`${API_BASE}/generate_data`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ business_rules: rules }),
  });
  return await response.json();
};

export const runChaosApi = async (spec) => {
  const response = await fetch(`${API_BASE}/chaos_api`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ api_spec: spec }),
  });
  return await response.json();
};
