# AI Resume Analyzer (ATS-Style Application)

This repository contains the source code for the **AI Resume Analyzer**, a small applicant‑tracking simulation built with Azure services.  The goal is to accept resumes and job descriptions, score how well they match using the Gemini API, persist the results in a database and expose everything through a simple web interface.

## 📁 Repository Structure

The project uses a **monorepo** layout.  Each top‑level folder serves a specific purpose:

| Folder         | Purpose                                     |
|---------------|----------------------------------------------|
| `frontend/`    | React application deployed via Azure Static Web Apps.  This will contain the user interface for uploading resumes and job descriptions, running analyses and viewing dashboards. |
| `api/`         | Azure Functions app written in TypeScript.  This implements the REST API used by the frontend and contains the integration with Azure SQL Database and, later, the Gemini API. |
| `docs/`        | Architecture diagrams, SQL scripts, project specifications, notes and other documentation. |
| `.gitignore`   | Ensures that compiled files, secrets and environment configuration are not committed to source control. |

## ✅ Getting Started (Local Development)

These steps assume you’re working on **Windows 11** from Toronto (time‑zone `America/Toronto`).  If you’re using macOS or Linux you can adapt the commands accordingly.  All of the tools referenced below are available free of charge.

### 1. Install Prerequisites

1. **Git** – used to version your code and push to GitHub.  Download from [git‑scm.com](https://git-scm.com/) and run `git --version` to verify.
2. **Node.js LTS** – required for the React frontend, the Azure Functions runtime and the Static Web Apps CLI.  [Download Node.js](https://nodejs.org/) and verify with `node -v` and `npm -v`.  The Static Web Apps CLI currently only supports Node 16 and below【285613306504021†L54-L68】, so either install Node 16 or use `npx` to run the CLI without installing globally.
3. **Visual Studio Code (VS Code)** – the recommended editor.  Install the Azure Functions and Azure Static Web Apps extensions to simplify development.
4. **Azure CLI** – command‑line interface for interacting with Azure.  Install from [docs.microsoft.com](https://learn.microsoft.com/en-us/cli/azure/install-azure-cli) and verify with `az --version`.
5. **Azure Functions Core Tools** – lets you create and run Azure Functions locally.  For Windows, download the v4.x MSI installer from Microsoft’s site.  The installation guide shows that you should uninstall older versions first and choose the appropriate package for your OS【396181514184018†L88-L107】.  On macOS or Linux you can install via Homebrew or APT【396181514184018†L110-L171】.
6. **Azure Static Web Apps CLI** – optional but useful if you want to emulate the full stack locally.  Install globally with `npm install -g @azure/static-web-apps-cli`, or run it with `npx`.  The CLI requires Node 16 or below【285613306504021†L54-L68】 and exposes a `swa` command to start the emulator.  You can verify installation with `swa --version`【285613306504021†L69-L76】.

### 2. Create a Free Azure SQL Database

Azure provides an always‑free SQL Database offer.  Each subscription can host up to 10 General Purpose databases【594581618888997†L50-L55】.  Every free database includes a monthly allowance of **100,000 vCore‑seconds of compute** and **32 GB of data storage**【594581618888997†L50-L55】.  If you exceed the free limits you can choose to pause the database automatically or continue running for a charge【594581618888997†L80-L88】.

1. Sign in to the [Azure portal](https://portal.azure.com/) and navigate to **Azure SQL**.
2. When creating a new database, look for the banner labelled **“Want to try Azure SQL Database for free?”** and click **Apply offer**【594581618888997†L122-L125】.
3. Create a new resource group (for example `resumeAnalyzerRG`), pick a database name (e.g. `ResumeAnalyzerDb`) and create a new logical SQL server.  Record the server name, admin username and password – you’ll need them for your connection string.
4. On the **Networking** tab, enable firewall rules to allow your client IP address.  Set **Allow Azure services and resources to access this server** to **Yes**【594581618888997†L171-L173】.
5. Finish the wizard and wait for the deployment to complete.

You can create the tables using the scripts in [`docs/sql/schema.sql`](docs/sql/schema.sql).

### 3. Clone This Repository

```sh
git clone <your-fork-url>
cd resume-analyzer
```

The initial commit includes the backend scaffolding with four API endpoints (`POST /resumes`, `GET /resumes`, `POST /jobs`, `GET /jobs`) implemented in TypeScript.  You’ll complete the React frontend in the `frontend/` folder during Week 2.

### 4. Configure the API

#### 4.1 Environment variables

The API uses a connection string to connect to your Azure SQL Database.  **Do not commit secrets** to version control.  Instead, create a `local.settings.json` file inside the `api/` folder with the following structure:

```json
{
  "IsEncrypted": false,
  "Values": {
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    "FUNCTIONS_WORKER_RUNTIME": "node",
    "SQL_CONNECTION_STRING": "Server=tcp:<your-server>.database.windows.net,1433;Initial Catalog=<your-database>;Persist Security Info=False;User ID=<your-username>;Password=<your-password>;MultipleActiveResultSets=False;Encrypt=True;TrustServerCertificate=False;Connection Timeout=30;"
  }
}
```

The `local.settings.json` file is excluded from source control by default【396181514184018†L294-L297】, so it’s safe to store secrets there locally.  When deploying to Azure Functions, store the same key/value pairs in the **Application settings** section of your Function App.

#### 4.2 Install dependencies

From inside the `api/` folder run:

```sh
npm install
```

This will install the required packages: `@azure/functions`, `mssql` for SQL access and `uuid` for generating IDs.

#### 4.3 Run the API locally

Use the Azure Functions Core Tools to start the runtime in watch mode:

```sh
cd api
func start
```

The output should show the URLs for each endpoint (e.g. `http://localhost:7071/api/resumes`).  Test the endpoints using `curl`, Postman or your browser:

```sh
curl -X POST http://localhost:7071/api/resumes \
  -H "Content-Type: application/json" \
  -d '{"title":"My Resume","content":"C#, .NET, SQL Server"}'

curl http://localhost:7071/api/resumes
```

### 5. Roadmap

The project is divided into weekly milestones.  Week 1 focuses on getting the API and database working.  Weeks 2‑4 build out the frontend, integrate AI via the Gemini API, and add reporting and dashboards.  See `Project Requirements Document` in the assignment for details.

We hope this repository removes the friction of getting started so you can jump directly into implementing features.  Happy coding!