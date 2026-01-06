-- SQL schema for the AI Resume Analyzer
--
-- Run these statements against your Azure SQL Database to create the
-- required tables.  Each table uses a UNIQUEIDENTIFIER as the primary key
-- and stores JSON/text fields in NVARCHAR(MAX) columns.

CREATE TABLE Resumes (
  Id UNIQUEIDENTIFIER NOT NULL PRIMARY KEY,
  Title NVARCHAR(200) NOT NULL,
  Content NVARCHAR(MAX) NOT NULL,
  CreatedUtc DATETIME2 NOT NULL
);

CREATE TABLE Jobs (
  Id UNIQUEIDENTIFIER NOT NULL PRIMARY KEY,
  Title NVARCHAR(200) NOT NULL,
  Content NVARCHAR(MAX) NOT NULL,
  CreatedUtc DATETIME2 NOT NULL
);

CREATE TABLE Analyses (
  Id UNIQUEIDENTIFIER NOT NULL PRIMARY KEY,
  ResumeId UNIQUEIDENTIFIER NOT NULL,
  JobId UNIQUEIDENTIFIER NOT NULL,
  OverallScore FLOAT NULL,
  SkillMatchScore FLOAT NULL,
  MissingSkills NVARCHAR(MAX) NULL,
  Strengths NVARCHAR(MAX) NULL,
  Improvements NVARCHAR(MAX) NULL,
  RawAiResponse NVARCHAR(MAX) NULL,
  CreatedUtc DATETIME2 NOT NULL,
  CONSTRAINT FK_Analyses_Resumes FOREIGN KEY (ResumeId) REFERENCES Resumes(Id),
  CONSTRAINT FK_Analyses_Jobs FOREIGN KEY (JobId) REFERENCES Jobs(Id)
);

CREATE INDEX IX_Analyses_ResumeJob ON Analyses(ResumeId, JobId);