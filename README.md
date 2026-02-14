# React Resume Site

This project is a React-based resume website hosted on GitHub Pages. It features a responsive design, certification badges, and a downloadable resume option.

## Implemented Features

### 1. Resume Layout

- **Two-Column Design**: A responsive layout with a dark sidebar for quick info (Skills, Contact) and a main area for detailed content (Experience, Education).
- **Responsive**: Stacks into a single column on mobile devices.
- **Styling**: Used CSS variables for consistent theming (Blue & Slate palette).

### 2. Certifications

- **Badge Components**: Created a reusable `CertBadge` component.
- **Integration**: Added placeholders for "Azure Developer Associate" and "Power Platform Fundamentals" linking to MS Learn.

### 3. Functionality

- **Download/Print**: The "Download Resume" button triggers the browser's print dialog, allowing users to save as PDF.

## Deployment

The project is configured for **GitHub Pages**.

### Steps to Deploy:

1.  Ensure you are logged into GitHub in your terminal (if not, `gh auth login` or standard git credentials).
2.  Run the deployment script:
    ```bash
    npm run deploy
    ```
    This will build the project and push the `dist` folder to the `gh-pages` branch.
3.  Go to your GitHub Repository Settings -> Pages, and ensure the source is set to `gh-pages` branch.

## Development

1. Install dependencies:
   ```bash
   npm install
   # On Windows PowerShell if errors occur:
   npm.cmd install
   ```
2. Run locally:
   ```bash
   npm run dev
   # On Windows PowerShell:
   npm.cmd run dev
   ```
3. Build for production:
   ```bash
   npm run build
   # On Windows PowerShell:
   npm.cmd run build
   ```

## Troubleshooting

### "Failed to install playwright: $HOME environment variable is not set"

If you encounter this error on Windows when trying to use browser-based tools or extensions:

1. Open a terminal.
2. Run the following command to set the `HOME` variable:
   ```powershell
   setx HOME "%USERPROFILE%"
   ```
3. Restart your IDE (VS Code) to apply the changes.
