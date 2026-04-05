# AGENTS.md

This file provides guidance for AI agents working with this codebase.

---

## Project Overview

This is a frontend application built with **React** and **Vite**. It uses a component-based architecture and is designed for fast development with hot module replacement (HMR) and optimized production builds.

- **Framework:** React 18+
- **Build Tool:** Vite
- **Language:** JavaScript / TypeScript (adjust as needed)
- **Package Manager:** npm / pnpm / yarn (adjust as needed)

---

## Build and Test Commands

| Task | Command |
|---|---|
| Install dependencies | `npm install` |
| Start dev server | `npm run dev` |
| Build for production | `npm run build` |
| Preview production build | `npm run preview` |
| Run linter | `npm run lint` |
| Run tests | `npm run test` |
| Run tests with coverage | `npm run test:coverage` |

> The dev server runs at `http://localhost:5173` by default.

---

## Project Structure

```
├── public/               # Static assets served as-is
├── src/
│   ├── assets/           # Images, fonts, and other assets (processed by Vite)
│   ├── components/       # Reusable UI components
│   │   └── ComponentName/
│   │       ├── index.jsx
│   │       └── ComponentName.module.css
│   ├── hooks/            # Custom React hooks
│   ├── pages/            # Page-level components (one per route)
│   ├── services/         # API calls and external integrations
│   ├── store/            # Global state (Zustand / Redux / Context)
│   ├── utils/            # Pure utility/helper functions
│   ├── App.jsx           # Root component and routing setup
│   └── main.jsx          # Application entry point
├── index.html            # HTML entry point (handled by Vite)
├── vite.config.js        # Vite configuration
└── AGENTS.md
```

---

## Code Style Guidelines

### General

- Use **functional components** exclusively — no class components.
- Prefer **named exports** over default exports for components, except for page-level components.
- Keep components **small and focused** — if a component exceeds ~150 lines, consider splitting it.
- Avoid inline styles; use **CSS Modules**, a utility framework (e.g. Tailwind), or a styling library.

### Naming Conventions

| Element | Convention | Example |
|---|---|---|
| Components | PascalCase | `UserCard.jsx` |
| Hooks | camelCase with `use` prefix | `useAuthState.js` |
| Utilities | camelCase | `formatDate.js` |
| Constants | UPPER_SNAKE_CASE | `MAX_RETRIES` |
| CSS classes | kebab-case or camelCase (CSS Modules) | `.card-header` |

### React Patterns

- Use `const` arrow functions for components:
  ```jsx
  const MyComponent = ({ title }) => {
    return <h1>{title}</h1>;
  };
  ```
- Destructure props in the function signature.
- Use the `key` prop correctly in lists — prefer stable IDs over array indices.
- Avoid unnecessary `useEffect` — derive state when possible instead.
- Co-locate state as close as possible to where it is used.

### Imports Order

1. React and React-related imports
2. Third-party libraries
3. Internal modules (components, hooks, utils)
4. Styles

```jsx
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { UserCard } from '@/components/UserCard';
import styles from './Page.module.css';
```

---

## Testing Instructions

- Tests live next to the files they test: `Component.test.jsx` alongside `Component.jsx`.
- Use **Vitest** as the test runner and **React Testing Library** for component tests.
- Prefer testing **user behavior** over implementation details.
- Aim for high coverage on utility functions and critical business logic.

### Running Tests

```bash
# Run all tests once
npm run test

# Watch mode during development
npm run test -- --watch

# Coverage report
npm run test:coverage
```

### Test Structure Example

```jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MyComponent } from './MyComponent';

describe('MyComponent', () => {
  it('renders the title correctly', () => {
    render(<MyComponent title="Hello" />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });

  it('calls onClick when button is clicked', async () => {
    const handleClick = vi.fn();
    render(<MyComponent onClick={handleClick} />);
    await userEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledOnce();
  });
});
```

---

## Security Considerations

### Environment Variables

- **Never** hardcode API keys, tokens, or secrets in source files.
- Use `.env` files for environment-specific configuration.
- Only variables prefixed with `VITE_` are exposed to the client bundle:
  ```
  VITE_API_BASE_URL=https://api.example.com
  ```
- Add `.env.local` and `.env.*.local` to `.gitignore`.
- Treat every `VITE_` variable as **publicly readable** — never put secrets there.

### API Communication

- Validate and sanitize all data received from external APIs before rendering.
- Use HTTPS endpoints exclusively.
- Implement proper error boundaries to prevent sensitive error details from leaking to users.

### Dependency Management

- Audit dependencies regularly: `npm audit`
- Keep dependencies up to date and review changelogs for breaking or security changes.
- Avoid installing packages with excessive or unnecessary permissions.
- Prefer well-maintained, widely-used libraries over obscure alternatives.

### Rendering

- Never use `dangerouslySetInnerHTML` unless absolutely necessary — and if used, always sanitize the input with a library like `DOMPurify`.
- Avoid exposing internal application state or error stack traces in the UI.

### Auth (if applicable)

- Store tokens in `httpOnly` cookies when possible, not in `localStorage`.
- Implement route guards to protect authenticated pages.
- Always log out properly and invalidate tokens server-side on logout.

---

## Additional Notes for Agents

- When modifying components, check for existing tests and update them accordingly.
- When adding new dependencies, justify the addition and check bundle size impact.
- Prefer editing existing utilities over creating new ones for similar functionality.
- Do not modify `vite.config.js` without understanding the impact on aliases, plugins, and the build output.
- If unsure about a pattern used in the codebase, follow the existing conventions rather than introducing new ones.
