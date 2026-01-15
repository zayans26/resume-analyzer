// Entry point for the Azure Functions Node worker.
// Importing the files causes app.http(...) registrations to run.
import './functions/resumesGet';
import './functions/resumesPost';
import './functions/jobsGet';
import './functions/jobsPost';
