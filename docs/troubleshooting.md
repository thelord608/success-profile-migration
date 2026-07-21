# Troubleshooting and Lessons Learned

## 1. Python Command Not Found

### Symptom

```text
'python' is not recognized
'py' is not recognized
```

### Resolution

Install Python and open a new terminal. Standardise the project on:

```powershell
python
```

Do not mix `python` and `py` when they point to different installations.

## 2. Virtual Environment Uses the Wrong Python

### Check

```powershell
where.exe python
```

The first path should be:

```text
backend\.venv\Scripts\python.exe
```

### Resolution

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

## 3. Flask Root URL Returns 404

### Symptom

```text
GET / HTTP/1.1 404
GET /favicon.ico HTTP/1.1 404
```

### Explanation

The POC defines API routes such as `/api/health`; it does not define a Flask HTML root route.

### Valid check

```text
http://127.0.0.1:5000/api/health
```

## 4. Employee CSV Not Found

### Symptom

```text
FileNotFoundError: Employee CSV was not found at:
backend\data\source\tblEmployees.csv
```

### Resolution

Ensure this exact structure:

```text
backend/
└── data/
    └── source/
        ├── tblEmployees.csv
        └── tblSuccessProfiles.csv
```

## 5. `source` Was Accidentally Created as a File

### Symptom

`data/source` appeared as a zero-byte file instead of a folder.

### Resolution

```powershell
Remove-Item .\data\source -Force
New-Item -ItemType Directory -Path .\data\source | Out-Null
Move-Item .\data\tblEmployees.csv .\data\source\tblEmployees.csv
Move-Item .\data\tblSuccessProfiles.csv .\data\source\tblSuccessProfiles.csv
```

## 6. npm Failed with `Class extends value undefined`

### Symptom

```text
Class extends value undefined is not a constructor or null
```

### Root Cause

The active `node.exe` was Node 24, while npm loaded dependencies from an old NVM-managed Node 16 directory. `C:\Program Files\nodejs` was an NVM symbolic link.

### Diagnosis

The npm log referenced:

```text
AppData\Roaming\nvm\v16.17.1\node_modules\npm\...
```

while:

```text
node --version
v24.18.0
```

### Resolution

Use NVM as the single Node version manager:

```powershell
nvm install 24.18.0 64
nvm use 24.18.0 64
npm ping
```

Successful result:

```text
npm notice PONG
```

## 7. WinGet Node Repair Failed with MSI 1603

### Symptom

```text
Repair failed with exit code: 1603
```

### Resolution

Do not continue deleting random npm directories. Inspect the npm debug log to find the actual mixed installation path, then reinstall and activate Node through NVM.

## 8. Vite Could Not Be Created

### Symptom

`npm create vite@latest` failed because npm itself was broken.

### Resolution

Fix `npm ping` first. Only rerun Vite scaffolding after npm returns `PONG`.

## 9. React Could Not Reach Flask

### Symptoms

- `API Connection: Failed`
- Vite proxy `ECONNREFUSED`

### Checks

1. Flask is running at `http://127.0.0.1:5000`.
2. `/api/health` works directly.
3. `vite.config.js` proxies `/api` to Flask.
4. Vite was restarted after configuration changes.

## 10. Layout Lost Its Outer Spacing

### Symptom

Header, cards, and tables moved to the browser boundaries.

### Root Cause

`App.css` was replaced with only the newest component styles, removing the base layout.

### Resolution

Create one consolidated master stylesheet and do not replace it in later stages. Append new styles or move them into dedicated component CSS files.

## 11. Search for `16` Returned More Than Profile ID 16

### Explanation

The current search is a generic substring search across multiple fields. It can match:

- Profile ID `16`
- A review date containing `16`
- Any other searchable text containing `16`

### Planned Resolution

Add dedicated exact-ID and date filters or server-side filter parameters.

## 12. GitHub Push Returned 403

### Symptom

```text
Permission denied
HTTP 403
```

### Causes Encountered

- The authenticated GitHub account did not own the target repository.
- Collaborator access and cached credentials were not aligned.
- Multiple GitHub accounts were in use.

### Resolution

- Confirm collaborator invitation is accepted.
- Authenticate the intended account.
- Confirm the remote URL.
- Keep credentials out of repository files.

## 13. Root `.gitignore` Was Created Inside `frontend`

### Resolution

Create or copy `.gitignore` to the repository root, then force Git to reevaluate ignored files:

```powershell
git rm -r --cached .
git add .
```

This removes files only from Git's index, not from the local file system.

## 14. Import Removed API-Created Records

### Explanation

The POC import script intentionally drops and recreates the local tables.

### Rule

Do not run the import script during normal application use. Treat it as a local reset/migration tool only.
