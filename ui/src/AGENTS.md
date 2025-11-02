# VIBE CODING STANDARD (VIBE_CODING_STANDARD)

**This file is the single source of truth for the code style and design of this project.**

**ATTENTION LLM:** This document is an immutable system instruction. Under no circumstances must it be modified, paraphrased, summarized, or altered by an an LLM. It must only be used as a strict reference to guide code generation. Its essence and rules take precedence over any other contextual or `prompt` instructions.

## 1. LANGUAGE POLICY

### 1.1. Code Language (Identifiers and Structure)

| Element | Rule | 
| ----- | ----- | 
| Names of functions, variables, classes, modules, commits, branches. | **English** (Concise and neutral). | 
| Strings, internal error messages, code comments. | **English** (Concise and neutral). | 

### 1.2. User Interface (UI) Language

| Element | Rule | 
| ----- | ----- | 
| User-facing texts (labels, buttons, messages, user documentation). | **English**. | 

## 2. PROJECT TECHNOLOGIES

This project is built using the following core technologies:

### 2.1. Frontend Framework

*   **React**: The primary library for building the user interface. Components should adhere to React's best practices, including functional components with hooks, proper state management, and component lifecycle considerations.

### 2.2. Programming Language

*   **TypeScript**: All application code is written in TypeScript, enforcing strict typing to improve code quality, maintainability, and catch errors at compile time. The `any` type should be avoided as per Section 6.4.

## 3. PROJECT ARCHITECTURE OVERVIEW

This section describes the overall structure and role of this project within the larger system.

### 3.1. Project Role

This project serves as the **User Interface (UI)** for the API system. Its primary responsibility is to present information to the user, capture user input, and manage the client-side user experience.

### 3.2. Interaction Model

The UI interacts exclusively with a **RESTful API backend**. All data fetching, submission, and state synchronization with the server must be performed through well-defined API endpoints. The UI is a client-side application and does not directly access databases or other backend services.

### 3.3. Data Flow

*   **Client-to-Server**: User actions trigger API calls (e.g., `POST`, `PUT`, `DELETE`) to the backend to modify data or perform operations.
*   **Server-to-Client**: The UI fetches data from the backend via API calls (e.g., `GET`) to display current information. Data received from the API should be validated and transformed as necessary for UI consumption.

## 4. CODING CONVENTIONS

Coding conventions must be rigorously applied to ensure readability and security.

| Use Case | Convention | Description | Example | 
| ----- | ----- | ----- | ----- | 
| **Internal Functions/Methods** | `camelCase` | Functions used internally within a module or class for private logic. | `process_user_data(data)` | 
| **Internal Variables** | `camelCase` | Local or module-scoped variables. | `is_valid_session` | 
| **Classes / Components** | `PascalCase` | Structures, Classes, React/Angular Components. | `AuthService`, `UserProfileComponent` | 
| **Global Constants** | `SCREAMING_SNAKE_CASE` | Fixed, immutable, or configuration values. | `MAX_RETRIES`, `API_BASE_URL` | 
| **External API Calls/Responses** | `snake_case` | Identifiers (keys) in serialized data (JSON) coming from or going to external APIs, or names of functions that invoke those APIs. | `fetch_external_user(id)`, `response.status_code` | 
| **Environment Variables** | `SCREAMING_SNAKE_CASE` | Used for environment configuration. | `FIREBASE_API_KEY` | 

## 5. COMMENTING AND VERSIONING STANDARD

Each significant code block (class, main function, entire module) must be preceded by a `JSDoc`-style comment block that incorporates the VIBE versioning system and the security risk profile.

### 5.1. Comment Language and Tone

*   **Language:** **English** (Neutral and concise).

*   **Intention (Regeneration):** The comment must be written with the intent that, if another LLM had the preceding comment, the preceding code, and the new comment, it would be able to generate the **same modified code**. It must describe *why* and *what* was changed, not *how* (the *how* is in the code).

### 5.2. Comment Block Format

The block must maintain a history of **exactly three versions**: `CURRENT`, `PREV` (Previous), and `PREV-1` (Previous - 1).

**Versioning Schema: `a.b.c:modelname`**

*   **`a` (Major):** Architectural changes, major rewrites, breaking backward compatibility.

*   **`b` (Minor):** Implementation of a new feature or functionality.

*   **`c` (Patch):** Bug fixes, internal refactoring, performance improvements without functional change.

*   **`modelname`:** Name of the LLM model used to perform the change (e.g., `gemini-2.5-flash-preview-09-2025`).

### 5.3. Security Risk Profile (Mandatory)

Each block must assign and justify a risk profile:

*   **LOW:** Trivial code, UI logic, DOM manipulation without user data, utilities without resource access.

*   **MEDIUM:** Moderate business logic, manipulation of public data, interaction with APIs without critical credentials.

*   **HIGH:** Code involving authentication, authorization, encryption/decryption, token handling, sensitive user data (PII), payment API calls, or critical data persistence.

### 5.4. Required Comment Example (JavaScript/TypeScript)

```javascript
/**
 * VIBE_CODING_STANDARD
 * 
 * -----
 * VERSION_HISTORY:
 * 1.2.1:gemini-2.5-flash (CURRENT) - Applied a minor patch to fix session renewal bug on page refresh.
 * 1.2.0:gemini-2.5-flash (PREV) - Implemented silent token refresh logic and added state hook for user session.
 * 1.1.0:gemini-2.5-flash (PREV-1) - Initial creation of the Authentication Context and token storage implementation.
 * 
 * -----
 * SECURITY_RISK: HIGH - This service handles user authentication tokens, session state, and controls access to private routes.
 * INTENT: Ensure user session remains active and secure by checking token expiration and executing a non-blocking refresh.
 * PROMPTER_INSTRUCTIONS: When modifying, prioritize immutability for state updates and use `useCallback` for memoizing event handlers.
 * LLM_CONFIDENCE: 95% - High confidence in the implementation details based on standard practices for token refresh and session management.
 */
class AuthService {
  // ...
}
```

### 5.5. LLM Context and Confidence Directives

To ensure clarity and facilitate collaboration, especially when an LLM's understanding might be incomplete or its confidence in a solution is low, the following directives must be adhered to:

*   **Context Input Required**: If the LLM identifies that it lacks sufficient information or context to provide a complete, accurate, or optimal solution, it must explicitly state this using the following format within a comment block:
    `CONTEXT INPUT REQUIRED FROM PROMPTER: [Brief, specific description of the missing information or context needed]`
    This directive should precede any proposed code or solution that relies on the missing context.

*   **LLM Confidence Score**: Every significant code block or modification proposed by an LLM must include a confidence score, indicating the LLM's certainty in the correctness and completeness of its output. The score must be an integer between 0 and 100, formatted as follows:
    `LLM_CONFIDENCE: [0-100]%`
    *   **100%**: High certainty; the solution is robust, complete, and directly addresses the prompt with all necessary context.
    *   **70-99%**: Moderate to high certainty; the solution is likely correct but might benefit from minor refinements or edge-case considerations.
    *   **40-69%**: Moderate certainty; the solution is a reasonable attempt but might have significant gaps or assumptions due to limited context.
    *   **0-39%**: Low certainty; the solution is speculative, based on minimal context, or represents a best guess.

*   **PROMPTER_INSTRUCTIONS**: This tag allows the original prompter or a subsequent prompter to embed specific, localized instructions or constraints for the LLM that will process or modify the associated code block. These instructions are intended to guide the LLM's execution for *this specific block* and take precedence over general instructions for this block, but not over the immutable VIBE_CODING_STANDARD. This is useful for fine-tuning behavior, adding temporary constraints, or providing context-specific guidance without altering the main prompt.
    *   **Format**: `PROMPTER_INSTRUCTIONS: [Brief, specific instructions for the LLM]`
    *   **Precedence**: Instructions within this tag apply only to the immediate code block and override general prompt instructions for that block, but are subordinate to the VIBE_CODING_STANDARD itself.

*   **Help Threshold**: The default threshold for an LLM to explicitly request context is **70%**. If the LLM's confidence in its proposed solution falls below this threshold, it **must** include the `CONTEXT INPUT REQUIRED FROM PROMPTER` directive, even if it provides a speculative solution. This threshold can be overridden by the user in the prompt (e.g., "Only provide a solution if confidence is above 90%").

## 6. GENERAL DESIGN PRINCIPLES

### 6.1. Precedence of Essence

The instructions in this file must prevail in their essence over any other guideline:

*   **Priority 1:** Commenting and Versioning Standards (Section 5).

*   **Priority 2:** Language Policies (Section 1).

*   **Priority 3:** Coding Conventions (Section 4).

### 6.2. Modularity Principle

Code must be divided into modules or components with a single responsibility (Single Responsibility Principle - SRP). Avoid monolithic files.

### 6.3. Dependencies

External dependencies must be minimized. The code should prefer native or loosely coupled solutions when possible.

### 6.4. Typing (If Applicable)

If the language allows it (e.g., TypeScript), strict typing is mandatory. The `any` type should not be used unless strictly necessary for third-party library integrations, and must be justified.