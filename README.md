\# TexasDentalHealth — Modern Dental Clinic Platform



TexasDentalHealth is a full-stack web application designed for dental practices to

manage appointments, monitor clinic health, and provide patients with a seamless,

user-friendly experience. This platform includes:



\- A responsive public website (HTML/CSS/JS)

\- A Node.js API backend for appointment and user data

\- A C++ metrics microservice for high-performance system reporting

\- A lightweight C-based health check service

\- Docker-based deployment support



---



\## Features Overview



\### Frontend (Public Website)

\- Clean, accessible HTML5 layout  

\- Organized CSS with dental-theme color palette  

\- Responsive components for mobile and desktop  

\- Pages include:  

&nbsp; - Home  

&nbsp; - Services  

&nbsp; - Appointments  

&nbsp; - Contact  

&nbsp; - Clinic Information  



---



\## Backend Architecture



\### \*\*1. C++ Metrics Microservice (`server.cpp`)\*\*

A high-performance metrics endpoint powered by \*\*pure Windows Winsock2\*\*, with \*no external dependencies\*.



\*\*Endpoints:\*\*

\- `GET /metrics` → returns clinic metrics in JSON  

\- `GET /health` → reports service status  



\*\*Use Cases:\*\*

\- Real-time dashboard monitoring  

\- System uptime \& appointment statistics  

\- Integration with Node.js or monitoring tools  



---



\### \*\*2. C Health Check Service (`health.c`)\*\*

Compact and efficient C service designed for availability checks.



\*\*Outputs JSON:\*\*

```json

{

&nbsp; "clinic": "TexasDentalHealth",

&nbsp; "status": "ok",

&nbsp; "time": 1732519284

}







Project Structure:



texasdentalhealth/

│── frontend/

│    ├── index.html

│    ├── services.html

│    ├── styles.css

│    └── script.js

│

│── backend/

│    └── node-api/

│         ├── server.js

│         ├── routes/

│         └── package.json

│

│── cpp-service/

│    ├── server.cpp

│    └── (compiled: server.exe)

│

│── c-service/

│    ├── health.c

│    └── (compiled: health.exe)

│

└── docker/

&nbsp;    ├── docker-compose.yml

&nbsp;    └── Dockerfiles



Compile Health Service:

$ gcc -Wall -g -std=c11 health.c -o health

$ ./health



Compile Metrics Service:

$ g++ -Wall -g -std=c++17 server.cpp -o server -lws2\_32

$ ./server



Server: http:localhost:8081



Run API:

$ cd backend/node-api

$ npm install

$ npm start







