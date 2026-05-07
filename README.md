*This project has been created as part of the 42 curriculum by <opique>, <earnera>, <lchaffal>, <juvitry>, <cschmid>.*

## Description :

Bibliothéik is a web application for managing and discovering books powered by AI.

Through this platform, users can find new reads, access and read them, track their reading progress, and interact with other person through comments and private messaging.

The idea behind this project is to provide a simple tool for managing reading activities and user discussions.

Key Features

- User authentication
- Personal book library
- Reading progress tracking
- Book discovery
- Comments system
- Friend system
- Private messaging
- User profiles
- Status page (healthcheck)

------------------------------------------------------------

## Instructions :

    🟢 Requirements

Before running the project, make sure you have installed:

- Docker  
- Docker Compose (or Podman with compose support)  
- Make  

    🟢 Clone the repository : 

git clone <repository-url>
cd <repository-name>

    🟢 Configure environment variables :

Create a .env file at the root of the project, You can copy the .env.example file.

    🟢 Run the project

To start all services (frontend, backend, database): make up

    🟢 Rebuild the project from scratch

make re

This command:
- stops and removes containers  
- cleans volumes  
- rebuilds everything from scratch  

    🟢 Stop the project

make down

    🟢 Useful commands

Rebuild only the frontend:
make front

Rebuild only the backend:
make back

Build images:
make build

Start existing containers:
make start

Stop running containers:
make stop

Restart existing containers:
make restart


Full cleanup:
make fclean

Once the project is running, the application is available at: https://localhost:8443

------------------------------------------------------------

## Resources 

Documentation : 

https://fr.react.dev/learn
https://fr.javascript.info/
https://www.w3schools.com/cssref/index.php
https://developer.mozilla.org/fr/docs/Web/HTML/Reference
https://web.dev/articles/building/a-tooltip-component?hl=fr
https://docs.nestjs.com/first-steps
https://nestjs.com/


Tutorial : 

https://ably.com/blog/websockets-react-tutorial 
https://www.youtube.com/watch?v=uhc4Fj2vvu0
https://www.youtube.com/watch?v=CjYaDZDgCS4
https://www.youtube.com/watch?v=BHBn1RYBbNg&t=29s
https://www.youtube.com/watch?v=3fv_GSmRyCI&t=6s
https://www.youtube.com/watch?v=k1RbV4T9h7c&t=314s

Use of AI : 
Artificial intelligence tools (such as Claude) were used the project for the following tasks:
- Helping write and improve documentation (README)
- Helps in understanding difficult concepts.

------------------------------------------------------------

## Team information :

### Product Owner (PO) — cschmid
Responsible for defining the product vision and prioritizing features. Ensures the project meets user needs, manages the product and validates completed work. 
Acts as the main point of contact with stakeholders.

### Scrum Master / Project Manager — opique, earnera
Facilitates team coordination and removes obstacles.  
Organizes meetings and planning sessions, tracks progress, and ensures smooth communication within the team.  
Manages risks and resolves blocking issues.

### Technical Lead / Architect — lchaffal
Oversees technical decisions and system architecture.  
Defines the technical structure of the project and ensures code quality and best practices.  
Reviews critical implementations.

### AI engineer - juvitry
Work on the implementation and development of AI used throughout the project.
Handles the piping of algorithm between front and back and feedback handling.
Reviews automation processes.

### Developers — juvitry, lchaffal, opique, earnera, cschmid
Implement application features and modules.  
Work on both frontend and backend development, integrate APIs, and ensure the proper functioning of the application.

------------------------------------------------------------

## Project Management

The team organized the work by first holding a meeting to discuss each member’s preferences and expectations. Tasks were then distributed based on individual interests and skills.

Meetings were held regularly depending on the team’s needs, either in person or remotely via a dedicated Discord channel. These meetings allowed us to track progress, address issues, and coordinate tasks efficiently.

For project management and collaboration, we used GitHub to share code, manage contributions, and keep track of the project’s evolution.

------------------------------------------------------------

## Technical Stack : 

### Frontend
The frontend is built using React, allowing the creation of a dynamic and responsive user interface.  
React was chosen for its component-based architecture, which improves code reusability and maintainability.

### Backend 
The backend is developed using NestJS, a Node.js framework designed for building scalable and structured server-side applications.  
NestJS provides a clear architecture with controllers and services, making the code easier to organize and maintain.

### Database
The project uses PostgreSQL as its database system.  
PostgreSQL was chosen for its reliability, performance, and strong support for relational data, which is well-suited for managing users, books, and interactions.

### AI
The project uses Python and the following packages : numpy, sickit-learn and pscopg2.
psycopg2 helps handling databases to train the AI system while numpy works for the main computations and sickit-learn provides the features for Machine Learning.

### Other Technologies

- Docker / Podman: used for containerization and environment consistency  
- Nginx: used as a reverse proxy and for HTTPS configuration  
- REST API: used for communication between frontend and backend  

### Technical Choices

The main goal of the technical stack was to ensure scalability, maintainability, and ease of development.

- React enables a smooth and interactive user experience  
- NestJS enforces a clean backend architecture  
- PostgreSQL ensures reliable data management  
- Docker/Podman simplifies deployment and guarantees consistent environments  

These technologies were chosen to build a robust full-stack application while keeping the project modular and easy to extend.

------------------------------------------------------------

## Database diagram : 

### DATA

## General structure

# What is handled :
- users
- books
- interactions between users and books
- interactions between users
- tracking of the reading advancement

# Diagram
Users
 ├──< user_books >── Books    
 │
 ├──< chats >── Users
 │
 ├──< friends >── Users
 │
 ├──< interactions >── Users / Books
 │
 ├──< two_factor_codes
 │
 └──< Avatars

## Tables descriptions

# users

🔹 Roles
Stores informations.

🔹 Main fields
- id (SERIAL, PRIMARY KEY)
- username (VARCHAR, UNIQUE)
- email (VARCHAR, UNIQUE)
- password_hash (VARCHAR)
- date_of_birth (DATE)

🔹 Other fields
preference (genre, author)
avatar_id (avatars.id)
is_on_line (BOOLEAN)

# books

🔹 Role
Contains informations about available books.

🔹 Main fields
- id (PRIMARY KEY)
- title (VARCHAR)
- author (VARCHAR)
- description (TEXT)
- genres (VARCHAR)
- pdf_url (VARCHAR, UNIQUE)

🔹 Autres champs
total_pages (INT)
cover_url (VARCHAR)

# user_books
🔹 Role
Link table between users and books (many-to-many)
Represents the reading experience of a user
→ one user ↔ several books
→ one book ↔ several users

🔹 Relationships
user_id → Users.id
book_id → Books.id

🔹 Important fields
- id (SERIAL, PRIMARY KEY)
- user_id (INT)
- book_id (INT)
- status (VARCHAR)(reading, completed, dropped, not started)
- swipe (BOOLEAN)
- current_page (INT)
- comment (TEXT)

# avatar

🔹 Role
Stocks available avatars for a user.

🔹 Relationship
1 avatar → several users
users.avatar_id → avatars.id

🔹 Important fields
- id (SERIAL, PRIMARY KEY)
- name (VARCHAR)
- url (VARCHAR)

# chats
🔹 Role
Allows private messaging between users.

🔹 Relation
sender_id → Users.id
received_id → Users.id

🔹 Champs clés
- id (SERIAL, PRIMARY KEY)
- sender_id (INT NOT NULL)
- received_id (INT NOT NULL)
- message (TEXT)

# friends

🔹 Rôle
Gère les relations d’amitié entre utilisateurs. (many-to-many to users)
→ un user ↔ plusieurs users

🔹 Relation
user_id → Users.id
friend_id → Users.id

🔹 Champs clés
- id (SERIAL, PRIMARY KEY)
- user_id (INT NOT NULL)
- friend_id (INT NOT NULL)
- status (VARCHAR) (pending)

# interactions

🔹 Rôle
Trace les actions sociales (like, commentaire, partage)

🔹 Relationships
user_id → Users.id
target_user_id → Users.id
book_id → Books.id

🔹 Key fields
- id (SERIAL, PRIMARY KEY)
- user_id (INT NOT NULL)
- target_user_id (INT)
- book_id (INT)
- type (VARCHAR) (share, comment, like)

# two_factor_codes

🔹 Role
Handles two factor authentification (2FA).

🔹 Key fields
- id (SERIAL, PRIMARY KEY)
- user_id (INTEGER, FOREIGN KEY → Users.id)
- code (VARCHAR)
- expires_at (TIMESTAMP)

------------------------------------------------------------

## List of features: : 

### Authentification
*Developed by* : opique (backend & database), earnera and lchaffal (frontend)
Allows users to register, log in, and access their personal account securely.

### User Profiles
*Developed by* : opique(backend & database), cschmid and earnera (frontend)
Displays user information and activity
--- 
### Books Management
*Developed by* : opique(backend and database), lchaffal (frontend)
Users can browse books, view details, and access reading content

### Reading process
*Developed by* : opique(backend and database), lchaffal (frontend)
Tracks reading progress and allows users to resume their reading
---
### Comments system
*Developed by* : opique (backend and database), lchaffal and cschmid (frontend)
Users can comment on bools and interact with others. 

### Friend System
*Developed by* :  opique (backend & database), cschmid (frontend)
Allows users to add and manage friends.

### Private Messaging
*Developed by* : opique (backend & database), lchaffal(frontend)
Enables users to send and receive private messages.

---
### Status Page (healthcheck)
*Developed by* : opique (database, backend), cschmid (backend, frontend)
Displays the status of backend services and system health.

### Discover
*Developed by*
Allows users to quickly swap through books and discover new ones.

### Recommendations system (AI)
*Developed by* : juvitry
Users can get recommended new books according to what they have liked and read already.
------------------------------------------------------------

## Modules : 

**Web**
*Major:* 
Use a framework for both the frontend and backend.
◦ Use a frontend framework (React, Vue, Angular, Svelte, etc.).
◦ Use a backend framework (Express, NestJS, Django, Flask, Ruby on Rails,
etc.).
◦ Full-stack frameworks (Next.js, Nuxt.js, SvelteKit) count as both if you use
both their frontend and backend capabilities.
This module was chosen as it seemed like a solution that fit well into our chosen application, and as we decided right away to implement it, it allowed us to construct our project around it. The backend was done in NestJS, and the frontend was done in React. As this concerns everyone, both the backend and frontend participated in completing this module, which included learning about the specificities of each framework, what solutions it, and the logic and architecture it needs. Websites such as react.dev were used to understand and familiarise ourselves with the logic.

*Major*
A public API to interact with the database with a secured API key, rate
limiting, documentation, and at least 5 endpoints:
◦ GET /api/{something}
◦ POST /api/{something}
◦ PUT /api/{something}
◦ DELETE /api/{something}
The public API was implemented for all of the tables and data (including users, books, avatars, interactions, chats, friends, interactions, 2fa codes). It was first implemented by opique, and completed by cschmid and earnera. As seen in the API files and the controller files in the backend, this module allowed the frontend to interact smoothly with the backend, and ensure that all of the data was consistently shared with the backend and handled in a secure way at the same time.

*Minor*
Implement advanced search functionality with filters, sorting, and pagination.
This module was chosen as it is what helps our application become interesting and offer genuine user experience that goes beyond simple like/dislike options about the books, and allows the user to make a specific research according to their taste. It was mostly handled by lchaffal, the filters being added at last as they needed the website and all its pages to be already functional, after which it was implemented in several steps, first by allowing basic research ranking in genre categories, and then by allowed a filtering option.

*Minor*
A complete notification system for all creation, update, and deletion actions.
This module was also consistent and coherent with the type of website we were building. We first implemented basic notifications with an alert, and then added a friendlier layout with a notification appearing in the website : this was done partly by cschmid, lschaffal, and earnera, with opique finishing the layout.

**Devops**
*Major:*
Backend as microservices.
◦ Design loosely-coupled services with clear interfaces.
◦ Use REST APIs or message queues for communication.
◦ Each service should have a single responsibility


*Minor*
Health check and status page system with automated backups and disaster
recovery procedures.
This module was implemented by cschmid by adding a dedicated page, which was regularly checked during the deployment of the application.

**User Management**
*Major*
Standard user management and authentication.
◦ Users can update their profile information.
◦ Users can upload an avatar (with a default avatar if none provided).
◦ Users can add other users as friends and see their online status.
◦ Users have a profile page displaying their information.
This module was relevant for our application as it relies on user experience, so it seemed logical to implement it. It was mostly handled by lchaffal and earnera, by interacting with the API and offering a full user experience.

*Major:*
Allow users to interact with other users. The minimum requirements are:
◦ A basic chat system (send/receive messages between users).
◦ A profile system (view user information).
◦ A friends system (add/remove friends, see friends list).
This module was handled by lchaffal, earnera and cschmid, as well as opique who handled the backend part. We chose it as we already had the users accounts, and it allowed us to expand the application by allowing users to interact and discuss books they are reading, want to read or have already read.

*Minor:*
Implement a complete 2FA (Two-Factor Authentication) system for the
users
This module seemed mandatory in the subject ; it mostly implemented by opique, complementary tests being done by earnera and lchaffal, by adding a verification code sent by email, and the relevant data tables in the database.


**Accessibility and Internationalization**
*Minor*
Support for additional browsers.
◦ Full compatibility with at least 2 additional browsers (Firefox, Safari, Edge,
etc.).
◦ Test and fix all features in each browser.
◦ Document any browser-specific limitations.
◦ Consistent UI/UX across all supported browsers.
This module was handled by eveyrone, as it needed testing across different browsers, and we made sure to test out all of the features on at least Firefox and Chrome/Brave, according to what was available on our PCs. Most features did stay consistent across browsers, although the https did create a few inconsistencies, which were fixed along the way.

**Artificial Intelligence**
*Major*
Recommendation system using machine learning.
◦ Personalized recommendations based on user behavior.
◦ Collaborative filtering or content-based filtering.
◦ Continuously improve recommendations over time.
This module seemed relevant for our starting idea : a reading application that gives suggestions and recommendations to users. It was handled by juvitry, as his current scholarship is helpful for IA training.

Total : Eleven modules, six major and five minor (in total, 17 points at maximum)
------------------------------------------------------------

## Individual contributions : 

Opique worked on most of the backend code and the setting up of the database, as well as the setup of the API that allowed the frontend and the backend to interact, and also worked on some parts of the frontend.

Cschmid setup the architecture of the code and the docker containers, and designed the structure of the code, which allowed us to work in a clear environment ; she worked on both the backend and the frontend, as well as the healthcheck.

Lchaffal worked on the frontend and users related code such as authentification and the messaging systems, she made sure that the code was structured correctly according to the framework react, and also handled the pages related to interactions with the books, including research, discover tool, the book informations and like options...

Juvitry handled the API of the books, which allows the user to access books data, and on the recommendation algorithm ; he also handled some of the network related problems and Makefile issues.

Earnera worked on the frontend and users management such as the profile and the information editing, including some of the backend handling and completing of those parts in the database, and handled a few of the errors related to network. She also handled the avatars, their management, and the handling of uploaded files both in the frontend and the backend.

Moreover, we all exchanged and reunited regularly to talk about the project, in person or remotely on a shared discord server.

------------------------------------------------------------
