# Software Requirements Specification for Lexica

## 1. Introduction

### 1.1 Purpose
The purpose of this Software Requirements Specification (SRS) document is to provide a comprehensive description of the functional and non-functional requirements for the Lexica application. Lexica is a web-based prompt engineering tool that leverages AI to optimize user prompts, supports file uploads for text extraction, and includes features for history management, reviews, and theming.

### 1.2 Scope
Lexica is a full-stack web application consisting of:
- A React-based frontend for user interaction
- A FastAPI-based backend for processing requests
- Integration with Ollama for AI-powered prompt optimization
- Support for file uploads with OCR and PDF text extraction
- Client-side storage for prompt history
- Admin authentication for history access
- Static reviews display
- Dark/light theme switching

The application is designed to be responsive and user-friendly, targeting users interested in AI prompt engineering.

### 1.3 Definitions, Acronyms, and Abbreviations
- AI: Artificial Intelligence
- API: Application Programming Interface
- CORS: Cross-Origin Resource Sharing
- HTTP: HyperText Transfer Protocol
- OCR: Optical Character Recognition
- PDF: Portable Document Format
- SRS: Software Requirements Specification
- UI: User Interface
- UX: User Experience

## 2. Overall Description

### 2.1 Product Perspective
Lexica operates as a standalone web application accessible through modern browsers. It interfaces with external services like Ollama for AI processing and uses local system tools for OCR. The application does not rely on external databases; all data is stored client-side using browser localStorage with basic encoding.

### 2.2 Product Functions
- **Prompt Input and Optimization**: Users can input raw prompts, which are sent to the backend for AI optimization using a predefined framework.
- **File Upload and Text Extraction**: Users can upload image files (PNG, JPG, JPEG) for OCR-based text extraction or PDF files for direct text extraction.
- **History Management**: Automatic saving of prompt interactions; admin users can view and clear history.
- **Authentication**: Password-based access to history features.
- **Theming**: Toggle between dark and light modes.
- **Reviews**: Display of user testimonials.
- **Navigation**: Responsive navbar with links to different sections.

### 2.3 User Characteristics
- **End Users**: General users with basic computer skills, no technical expertise required. They interact with the UI to input prompts and upload files.
- **Admin Users**: Users who know the admin password to access history management features.

### 2.4 Constraints
- **Browser Compatibility**: Requires modern browsers supporting ES6+ and Fetch API.
- **System Dependencies**: Backend requires Python 3, Ollama, Tesseract (for OCR), and system-installed fonts.
- **Network**: Requires internet for AI processing via Ollama.
- **Storage**: Limited to browser localStorage (typically 5-10MB).
- **Security**: No advanced encryption; basic base64 encoding for storage.

## 3. Specific Requirements

### 3.1 External Interface Requirements

#### 3.1.1 User Interfaces
The application features a glassmorphism-inspired UI with animations. Key screens include:
- **Hero Page**: Welcome message with "Start" button.
- **Demo Page**: Textarea for prompt input, file upload input, optimize button, output display.
- **History Page**: List of past prompts with input/output details (admin only).
- **Reviews Page**: Grid of user reviews.
- **Admin Login Page**: Password input form.
- **Navbar**: Navigation links, theme toggle.
- **Footer**: Static footer content.

#### 3.1.2 Hardware Interfaces
No specific hardware interfaces; standard web browser environment.

#### 3.1.3 Software Interfaces
- **Frontend**: React 17+, Axios for HTTP requests, Framer Motion for animations.
- **Backend**: FastAPI, Uvicorn, Python 3.8+.
- **AI Service**: Ollama API for chat completions.
- **OCR**: Pytesseract with Tesseract OCR engine.
- **PDF Processing**: pdfplumber for text extraction.
- **Storage**: Browser localStorage API.

#### 3.1.4 Communication Interfaces
- **API Endpoints**:
  - GET /: Health check
  - POST /generate: Prompt optimization
  - POST /upload: File upload and text extraction
- **Protocols**: HTTP/1.1, JSON payloads.
- **CORS**: Enabled for local development.

### 3.2 Functional Requirements

#### 3.2.1 Prompt Optimization (FR1)
- **Description**: Allow users to input raw prompts and receive optimized versions.
- **Inputs**: Raw prompt text (string).
- **Processing**: Send to backend, use Ollama with system prompt for 6-step framework optimization.
- **Outputs**: Optimized prompt text.
- **Preconditions**: Valid input text.
- **Postconditions**: Result displayed, added to history.

#### 3.2.2 File Upload and Text Extraction (FR2)
- **Description**: Extract text from uploaded files.
- **Inputs**: File (image or PDF).
- **Processing**: For images, use OCR; for PDFs, extract text directly.
- **Outputs**: Extracted text populated in input field.
- **Preconditions**: Supported file type.
- **Postconditions**: Text in textarea.

#### 3.2.3 History Storage (FR3)
- **Description**: Automatically save prompt interactions.
- **Inputs**: Prompt data (input, output, timestamp).
- **Processing**: Encode and store in localStorage.
- **Outputs**: Persistent history.

#### 3.2.4 History Display (FR4)
- **Description**: Display history for admins.
- **Inputs**: Admin authentication.
- **Processing**: Retrieve and decode history.
- **Outputs**: List of prompts.

#### 3.2.5 History Clearing (FR5)
- **Description**: Allow admins to clear history.
- **Inputs**: Clear command.
- **Processing**: Remove from storage.
- **Outputs**: Empty history.

#### 3.2.6 Authentication (FR6)
- **Description**: Password-based admin access.
- **Inputs**: Password.
- **Processing**: Check against hardcoded password.
- **Outputs**: Access granted/denied.

#### 3.2.7 Theme Switching (FR7)
- **Description**: Toggle UI theme.
- **Inputs**: Theme selection.
- **Processing**: Update CSS variables.
- **Outputs**: Theme applied.

#### 3.2.8 Reviews Display (FR8)
- **Description**: Show static reviews.
- **Inputs**: None.
- **Processing**: Render hardcoded reviews.
- **Outputs**: Review grid.

### 3.3 Performance Requirements
- **Response Time**: Prompt optimization < 30 seconds, file processing < 10 seconds.
- **Throughput**: Handle 1 concurrent user.
- **Resource Usage**: Minimal CPU/memory for local deployment.

### 3.4 Design Constraints
- **Architecture**: Client-server with REST API.
- **Frontend Framework**: React with hooks.
- **Backend Framework**: FastAPI with async support.
- **Styling**: CSS variables for theming.
- **Storage**: No server-side database.

### 3.5 Software System Attributes

#### 3.5.1 Security
- Basic authentication for admin features.
- CORS enabled for development.
- Data encoded in localStorage (not encrypted).

#### 3.5.2 Usability
- Intuitive navigation and forms.
- Responsive design for mobile/desktop.
- Loading indicators and error messages.

#### 3.5.3 Reliability
- Error handling for API failures.
- Graceful degradation for missing dependencies.

#### 3.5.4 Maintainability
- Modular component structure.
- Clear separation of concerns.

#### 3.5.5 Portability
- Cross-platform (macOS, Windows, Linux) with dependencies installed.

### 3.6 Other Requirements
- **Accessibility**: Basic support (alt texts, keyboard navigation).
- **Internationalization**: English language only.
- **Legal**: No specific legal requirements.