# RenewConnect – Renewable Energy and Sustainable Community Portal

## Folder Structure
```text
RenewConnect/
├── backend/
│   ├── __init__.py
│   ├── database.py
│   ├── models.py
│   └── main.py
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── styles.css
│   └── js/
│       ├── data.js
│       └── app.js
├── docs/
│   └── PROJECT_REPORT_AND_VIVA.md
├── requirements.txt
└── README.md
```

## Run in VS Code (Windows PowerShell)
```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn backend.main:app --reload
```
Open **http://127.0.0.1:8000** in your browser.
