# Contributing Guide

Thank you for contributing to the Resume Builder project!

## Development Workflow

1. **Fork and Clone**
   ```bash
   git clone <your-fork-url>
   cd yt-GENAI
   ```

2. **Create a Branch**
   ```bash
   git checkout -b feat/your-feature-name
   ```

3. **Install Dependencies**
   ```bash
   # Frontend
   cd frontend && npm install
   
   # Backend
   cd backend && npm install
   ```

4. **Make Changes**
   - Write clean, readable code
   - Follow existing code style
   - Add tests for new features
   - Update documentation

5. **Test Your Changes**
   ```bash
   # Frontend
   cd frontend
   npm run lint
   npm run type-check
   npm test
   
   # Backend
   cd backend
   npm run lint
   npm test
   ```

6. **Commit Changes**
   ```bash
   git add .
   git commit -m "feat: add new feature"
   ```

7. **Push and Create PR**
   ```bash
   git push origin feat/your-feature-name
   ```

## Code Style

### Frontend
- Use TypeScript for type safety
- Follow React best practices
- Use functional components with hooks
- Separate concerns (UI, logic, services)
- Write meaningful component and variable names

### Backend
- Use async/await for asynchronous operations
- Handle errors properly
- Add input validation
- Write clear API documentation
- Follow RESTful conventions

## Testing Guidelines

- Write unit tests for utilities and hooks
- Write integration tests for API endpoints
- Aim for >80% code coverage
- Test edge cases and error scenarios

## Pull Request Process

1. Update README.md with details of changes if needed
2. Ensure all tests pass
3. Update documentation
4. Request review from maintainers
5. Address review comments
6. Squash commits if requested

## Commit Message Format

```
<type>: <subject>

<body>

<footer>
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting
- `refactor`: Code restructuring
- `test`: Tests
- `chore`: Maintenance

Example:
```
feat: add password strength indicator

- Added password strength calculation
- Added visual indicator component
- Added tests for strength calculation

Closes #123
```

## Questions?

Feel free to open an issue for any questions or concerns.
