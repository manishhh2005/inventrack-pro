# Project Submission Report

**Project Title:** InvenTrack Pro - Enterprise Inventory Management
**Course/Assignment:** Project Development & GitHub Collaboration

## Project Description
InvenTrack Pro is a complete, enterprise-grade Product Inventory Management System. It was built as a highly responsive Single Page Application using React and Tailwind CSS. The application aims to solve the complex issue of retail stock tracking by offering realistic data simulations, actionable visualizations, stock aging reports, and robust batch adjustments. It is built completely with a client-side architecture using local storage persistence, reducing the need for continuous server lookups and maximizing front-end performance.

## GitHub Workflow Followed
To ensure safe and tracked development, the team adhered to standard distributed version control practices via GitHub:
1. **Repository Setup:** The main repository was initialized on GitHub, with a clear `README.md` defining project bounds.
2. **Branching Strategy:** We utilized feature branching. For instance, the UI components were built on a `feature/ui-development` branch, while pipeline logic was pushed to a `feature/ci-pipeline` branch.
3. **Collaboration Structure:** Tasks were separated to avoid merge conflicts. Members reviewed each other's code locally.
4. **Integration & Merging:** Completed feature branches were merged back into the `main` branch to combine the final product.
5. **Continuous Integration (CI):** A GitHub Actions workflow (`.github/workflows/ci.yml`) was deployed. The CI hook automatically installs dependencies and builds the React project on every push and pull request to the `main` branch to verify code integrity and prevent broken commits.

## Contribution of Each Member
*   **[Your Name]:** Initialized the repository. Led the frontend UI/UX development including Tailwind configuration, modal setups, the interactive Recharts dashboard, and context-based state management structure.
*   **[Member 2 Name, if applicable]:** Handled the data simulation scripts mapping out 45 realistic products and 90-day movement histories. Assisted in branching strategies.
*   **[Member 3 Name, if applicable]:** Wrote the GitHub Actions CI pipeline, formatted the exported reporting functionalities (CSV/JSON), and drafted this final documentation.

*(Note: Replace bracketed text with your actual group member names prior to submission)*
