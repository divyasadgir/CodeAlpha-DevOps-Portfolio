# CodeAlpha Internship – Task 4
## Web Server Using Docker

### Project Overview
This project demonstrates how to build and deploy a static website using Docker and the Nginx web server.

The website is packaged into a lightweight Docker image and deployed inside a container, making it easy to run in a consistent environment.

### Technologies Used
- HTML5
- CSS3
- JavaScript
- Docker
- Docker Desktop
- Nginx (Alpine Linux)

### Features
- Responsive and modern website design.
- Lightweight Nginx web server.
- Docker-based deployment.
- Automated container health checks.
- Easy setup and execution.
- Static website hosting.

### Project Structure

```text
Task4_Docker_WebServer/
│
├── Dockerfile
├── index.html
├── style.css
├── script.js
├── README.md
│
└── screenshots/
```

### Docker Implementation

**1. Build Docker Image**

```bash
docker build -t codealpha-docker-webserver:1.0 .
```

**2. Run Docker Container**

```bash
docker run -d --name codealpha-webserver -p 8081:80 codealpha-docker-webserver:1.0
```

**3. Check Running Containers**

```bash
docker ps
```

**4. Access the Website**

Open your browser and visit:

http://localhost:8081

**5. Check Container Health**

```bash
docker inspect --format='{{.State.Health.Status}}' codealpha-webserver
```

**6. View Container Logs**

```bash
docker logs codealpha-webserver
```

### Docker Configuration

The Dockerfile uses the official lightweight `nginx:alpine` image.

It:
- Copies the HTML, CSS and JavaScript files into the Nginx web directory.
- Exposes port 80.
- Configures a health check to monitor the web server.

### Verification Results

- Docker image built successfully.
- Nginx container started successfully.
- Website accessible through the browser.
- HTTP requests returned `200 OK`.
- CSS and JavaScript files loaded successfully.
- Container health status: `Healthy`.

### Screenshots

Project screenshots are available in the `screenshots/` folder.

### Internship Information

**Internship:** CodeAlpha  
**Task:** Task 4 – Web Server Using Docker  
**Project Type:** DevOps

---

*This project was developed as part of the CodeAlpha DevOps Internship.*
