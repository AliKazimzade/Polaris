<<<<<<< HEAD

# Polaris Event Registration API

A REST API built with Node.js, Express.js, and SQLite for managing events and participant registrations.

## Project Overview

This project provides a simple event registration system.

It allows users to:
- Create new events.
- Register participants for existing events.
- View event details and available seats.

The API uses SQLite to store event and registration data persistently.

## Technologies Used

- **Node.js** – JavaScript runtime used to run the backend.
- **Express.js** – Framework used to create HTTP routes and handle requests.
- **SQLite** – Database used to store events and registrations.
- **better-sqlite3** – Node.js package used to communicate with SQLite.





## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/AliKazimzade/Polaris.git
```

### 2. Navigate to the project folder

```bash
cd Polaris
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the server

```bash
node server.js
```

The server will run at:

http://localhost:3000

The SQLite database file (`polaris.db`) is created automatically when the application starts.




## API Endpoints

### 1. Create an Event

**Method:** POST

**Endpoint:** `/events`

Creates a new event.

**Request Body:**

```json
{
  "name": "Polaris Academy",
  "date": "2026-12-20",
  "capacity": 100
}
```

**Success Response:** `201 Created`

Returns the created event and its ID.

### 2. Register a Participant

**Method:** POST

**Endpoint:** `/events/:id/registrations`

Registers a participant for an existing event.

**Request Body:**

```json
{
  "name": "Ali",
  "email": "ali@example.com"
}
```

**Success Response:** `201 Created`

Returns a registration ID.

**Possible Errors:**
- `400 Bad Request` – Invalid or missing input.
- `404 Not Found` – Event does not exist.
- `409 Conflict` – Event is full or email is already registered.

### 3. Get Event Details

**Method:** GET

**Endpoint:** `/events/:id`

Returns event information, registration count, and available seats.

**Example Response:**

```json
{
  "id": 1,
  "name": "Polaris Academy",
  "date": "2026-12-20",
  "capacity": 100,
  "registered": 2,
  "availableSeats": 98
}
```

**Success Response:** `200 OK`



Əlavə suallara cavab 

### 1-İki nəfər tədbirin son boş yerinə eyni anda qeydiyyatdan keçməyə çalışarsa, nə baş verər? Yazdığınız kod bu vəziyyətdə necə işləyir?

Tutaq ki, tədbirdə yalnız bir boş yer qalıb və eyni anda iki istifadəçi qeydiyyatdan keçməyə çalışır. Bu halda hər iki sorğunun boş yer olduğunu görməsi və nəticədə tutumun aşılması riski var.

Bu problemin qarşısını almaq üçün layihədə SQLite Transactions və `BEGIN IMMEDIATE` mexanizmindən istifadə olunur.

Bu yanaşma boş yerlərin yoxlanılması və yeni qeydiyyatın verilənlər bazasına əlavə edilməsini vahid əməliyyat (Atomic Operation) daxilində həyata keçirir.

SQLite eyni anda yalnız bir yazma əməliyyatına icazə verdiyi üçün sorğular növbə ilə emal olunur. Beləliklə, son boş yerin iki fərqli istifadəçiyə verilməsinin qarşısı alınır.

Bundan əlavə, `UNIQUE(event_id, email)` məhdudiyyəti eyni istifadəçinin eyni tədbirə təkrar qeydiyyatdan keçməsinə mane olur.

### 2 - Tutaq ki, tədbir 100 000 nəfərlikdir və qeydiyyat açılan kimi bütün iştirakçılar bir dəqiqə ərzində qeydiyyatdan keçməyə çalışırlar. Sisteminizdə ilk olaraq hansı problem yarana bilər və bu problemi necə həll edərdiniz?

Sistemin bir dəqiqə ərzində 100.000 istifadəçidən gələn sorğuları qəbul etməsi üçün daha genişlənə bilən (Scalable) arxitekturaya ehtiyac var.

Hazırki nəzəri biliklərimə görə bu suala belə bir təklif verə bilərdim:

Rate limiting - Həddindən artıq sorğuların qarşısını almaq.
Keşləmə - Tez-tez tələb olunan tədbir məlumatlarını keşləyərək database yükünü azaltmaq.

Və ya gələn sorğuları bir-neçə server arasında bölüşdürə bilərik

Bu dəyişikliklər sistemin yükünü bölüşdürməyə, performansı artırmağa və yüksək trafik zamanı etibarlılığı qorumağa kömək edə bilər
=======
# Polaris
Polaris Academy proqramı üzrə seçim prosesinin ilkin mərhələsinin texniki tapşırığı
>>>>>>> 57f8f98b5fd7c091f520df73ea9cdbd9154e3aeb
