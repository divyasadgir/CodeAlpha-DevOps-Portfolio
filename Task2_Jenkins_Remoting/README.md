\# Task 2: Jenkins Remoting Project



\## Project Overview

This project demonstrates how to configure Jenkins Remoting using a Jenkins Controller and a separate inbound Remote Agent running in Docker.



The Remote Agent connects to the Jenkins Controller and executes build jobs remotely.



\## Technologies Used

\- Jenkins

\- Docker Desktop

\- Jenkins Controller

\- Jenkins Inbound Agent

\- Java JDK 21

\- Windows PowerShell

\- Linux



\## Architecture

\- \*\*Jenkins Controller:\*\* Runs inside a Docker container.

\- \*\*Remote Agent:\*\* Runs in a separate Docker container.

\- \*\*Communication:\*\* Jenkins Remoting over TCP port 50000.

\- \*\*Agent Name:\*\* remote-agent-1

\- \*\*Agent Labels:\*\* linux, remote-agent, docker



\## Implementation Steps

1\. Installed and configured Docker Desktop.

2\. Pulled the Jenkins LTS Docker image.

3\. Created and started the Jenkins Controller container.

4\. Configured an inbound Remote Agent in Jenkins.

5\. Started the Remote Agent using the Jenkins inbound-agent Docker image.

6\. Successfully connected the Remote Agent to the Controller.

7\. Created a Freestyle Jenkins Job named `Remote-Agent-Test`.

8\. Restricted the job to the `remote-agent` label.

9\. Executed shell commands on the Remote Agent.

10\. Verified successful remote execution through Console Output.



\## Build Verification

\- \*\*Job Name:\*\* Remote-Agent-Test

\- \*\*Build Number:\*\* #1

\- \*\*Build Status:\*\* SUCCESS

\- \*\*Agent:\*\* remote-agent-1

\- \*\*Operating System:\*\* Linux



Console Output confirmed:



```text

Building remotely on remote-agent-1

Hello from Jenkins Remote Agent!

Finished: SUCCESS

```



\## Screenshots

Project screenshots are available in the `screenshots` folder.



\## Project Outcome

Successfully configured Jenkins Remoting and executed a build remotely on a Docker-based Linux Agent.



This project demonstrates practical knowledge of Jenkins Controller-Agent architecture, Docker containers, agent configuration, and remote build execution.



\## Author

CodeAlpha DevOps Internship Project

