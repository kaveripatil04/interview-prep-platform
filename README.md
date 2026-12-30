\# Interview Preparation Platform



A web app to practise interview questions by topic.



\## Features

\- Browse questions by topic

\- Write and save answers, and view answer history

\- Compare with model answers

\- Add new questions



\## Tech Stack

React, Spring Boot, Spring Data JPA, MySQL



\## How to Run

1\. Create the database using the SQL below.

2\. Set the DB\_PASSWORD environment variable and run InterviewprepApplication (port 8090).

3\. In the frontend folder, run npm install and npm run dev.



\## Database

```sql

CREATE DATABASE interview\_prep;

USE interview\_prep;

CREATE TABLE topics (

&#x20; id INT AUTO\_INCREMENT PRIMARY KEY,

&#x20; name VARCHAR(50) NOT NULL UNIQUE

);

CREATE TABLE questions (

&#x20; id INT AUTO\_INCREMENT PRIMARY KEY,

&#x20; topic\_id INT NOT NULL,

&#x20; difficulty ENUM('EASY','MEDIUM','HARD') NOT NULL,

&#x20; question\_text TEXT NOT NULL,

&#x20; model\_answer TEXT,

&#x20; FOREIGN KEY (topic\_id) REFERENCES topics(id)

);

CREATE TABLE answers (

&#x20; id INT AUTO\_INCREMENT PRIMARY KEY,

&#x20; question\_id INT NOT NULL,

&#x20; answer\_text TEXT NOT NULL,

&#x20; created\_at TIMESTAMP DEFAULT CURRENT\_TIMESTAMP,

&#x20; FOREIGN KEY (question\_id) REFERENCES questions(id)

);

```

