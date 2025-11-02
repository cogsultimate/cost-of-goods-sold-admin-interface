# 📈 Ultimate Cost of Goods (COGS) UI: Recursive Costing Template for Manufacturers

This repository presents the **Ultimate Cost of Goods (COGS) UI Demo**, an open-source template designed for developers. It serves as a **robust boilerplate** to integrate powerful COGS calculation logic, specifically engineered to address the complex costing challenges faced by **small and mid-sized manufacturers**.

If your manufacturing clients are struggling with **manual recursive costing in spreadsheets**, battling **untraceable breaking changes**, or facing **team collaboration hurdles** in their **cost of goods** calculations, this solution offers a scalable, auditable, and accurate alternative.

This UI provides a **quick-start template** to understand the integration logic, enabling you to seamlessly incorporate precise, auditable **Cost of Goods Sold (COGS)** calculations directly into your clients' ERP or accounting systems. It allows you to get your customers up and running quickly with a functional interface while you prepare a more complex, tailored integration.

---

## ✨ Features

*   **Multi-level BOMs:** Accurately cost products with deep, nested structures.
*   **Complex Recipes & WIP:** Manage intricate manufacturing processes and their impact on COGS.
*   **Full Auditability:** Track changes to product structures, material costs, and overheads.
*   **CSV Export:** Easily export cost data.
*   **Preview Mode:** See composition cost calculations before committing changes.
*   **Configurable Costing:** Leverage product surcharges, composition applied overheads, and custom processes.

---

## 🚀 Live Demo

Just want to see recursive costing in action?

The live application is deployed and allows you to test with sample data without needing an API key.

➡️ **Try the Live Demo Here:** https://ultimate-cogs.pages.dev/

---

## 📸 Screenshots

![home](screenshot-home.png)

![prices](screenshot-prices.png)

---

## 🔑 API Integration

This UI acts as a simple wrapper for a COGS calculation API. By default, it's configured to work with the **Ultimate Cost of Goods Calculator API** available on RapidAPI. The `worker/server.js` acts as a proxy, handling API calls and adding authorization headers. This architecture makes it adaptable for integration with other COGS backends or even a self-hosted solution.

### Using the Ultimate COGS API (RapidAPI)

To use the Ultimate COGS API in a production environment for accurate calculations, you require a key.

1.  **Get Your API Key:** [RapidAPI Subscription Management](https://rapidapi.com/cogsultimate/api/ultimate-cost-of-goods-calculator/pricing)
2.  **API Documentation:** https://rapidapi.com/cogsultimate/api/ultimate-cost-of-goods-calculator

---

## 🛠️ Installation and Local Development

### Prerequisites

-   npm >= 6.14
-   docker compose >= 3.3
-   A cloned version of this repository

### API Key Setup

-   Edit `worker/.env` to set your RapidAPI key (e.g., `RAPIDAPI_KEY=YOUR_API_KEY_HERE`).

### Local Installation

1.  Navigate into the `ui/` directory: `cd ui/`
2.  Install dependencies and build the React project: `npm install && npm run build`
3.  Return to the main path: `cd ..`
4.  Start the Docker containers: `docker-compose up`
5.  Open your browser at `http://localhost:3800`

---

## 📝 Project Structure

This section outlines the key files and component structure for easy navigation.

### Component Structure

-   `worker/server.js`: A NodeJS proxy that handles API calls, adding authorization headers. This is where you'd modify the API endpoint if you're integrating a different COGS backend.
-   `ui/`: The React project containing the front-end application.

### Key Libraries Used

-   React
-   Tailwind CSS

---

## 🤖 AI-Assisted Development & Vibe Coding

This project was developed with significant assistance from **Gemini 2.5 Flash**, leveraging its capabilities for code generation, problem-solving, and documentation.

In the spirit of collaborative and iterative development, this project also embraces and encourages **vibe coding**. We believe in the power of intuitive, flow-state programming, where creativity and rapid iteration are prioritized. You'll find more details about the AI agents involved and our development philosophy in the `AGENTS.md` file.

---

## 🛣️ Roadmap

We have exciting plans for the future development of this UI and the underlying API:

*   **Version Tagging:** Implement versioning for product structures to enable comparison and "what-if" analysis.
*   **Bulk Importing:** Tools for bulk importing product data, BOMs, and costs.
*   **ETL Integrations:** A collection of Extract, Transform, Load (ETL) processes to integrate with a wide range of market-standard ERP and accounting software.
*   **Enhanced Reporting:** More advanced reporting and visualization options for COGS data.

---

## 💡 Professional Services & Customization

While this UI is open-source, we understand that resource constraints or unique business requirements may prevent some teams from self-integrating or building a custom interface.

If you lack internal development capacity or require a tailored, private UI / ETL integration for your ERP (like Odoo or QBO), **the core team behind the Ultimate COGS API is available for consultation and custom implementation services.**

Please reach out to us at cogsultimate@gmail.com to discuss your specific needs.

---

## 🤝 Contributions and Feedback

This project is open-source, and we welcome contributions from the community! Whether it's bug reports, feature suggestions, or code contributions, your input is valuable.

*   **Bug Reports & Feature Requests:** Please open an issue on GitHub.
*   **Code Contributions:**
    1.  Fork the repository.
    2.  Create a new branch (`git checkout -b feature/your-feature-name`).
    3.  Make your changes and ensure tests pass (if applicable).
    4.  Commit your changes (`git commit -m 'feat: Add new feature X'`).
    5.  Push to your branch (`git push origin feature/your-feature-name`).
    6.  Open a Pull Request, describing your changes in detail.

---

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for more details.