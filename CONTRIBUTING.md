# Contributing to Hindi Vyakaran

Thank you for your interest in contributing to Hindi Vyakaran! We welcome contributions from everyone. This document provides guidelines and instructions for contributing.

## 📋 Table of Contents
- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [How to Contribute](#how-to-contribute)
- [Development Guidelines](#development-guidelines)
- [Submitting Changes](#submitting-changes)
- [Reporting Issues](#reporting-issues)

---

## 📖 Code of Conduct

We are committed to providing a welcoming and inclusive environment for all contributors. Please:
- Be respectful and professional
- Welcome diverse perspectives
- Focus on constructive feedback
- Report inappropriate behavior to maintainers

---

## 🚀 Getting Started

### Prerequisites
- Node.js 14+
- npm 6+
- Git
- Basic knowledge of HTML/CSS/JavaScript

### Setup Development Environment

1. **Fork the Repository**
   - Click "Fork" on GitHub

2. **Clone Your Fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/Hindi-Vyakaran-cbse-icse-5-12-Adv..git
   cd Hindi-Vyakaran-cbse-icse-5-12-Adv.
   ```

3. **Add Upstream Remote**
   ```bash
   git remote add upstream https://github.com/mailsudhanarayanan-dot/Hindi-Vyakaran-cbse-icse-5-12-Adv..git
   ```

4. **Install Dependencies**
   ```bash
   npm install
   ```

5. **Run Development Server**
   ```bash
   npm run dev
   ```

---

## 🤝 How to Contribute

### Types of Contributions

1. **Content Contributions**
   - Add new grammar topics
   - Improve explanations
   - Add examples and exercises
   - Create practice problems

2. **Code Contributions**
   - Fix bugs
   - Add new features
   - Improve performance
   - Enhance UI/UX

3. **Documentation**
   - Improve README
   - Add usage examples
   - Create tutorials
   - Fix typos

4. **Testing**
   - Write test cases
   - Report bugs
   - Test across browsers
   - Validate functionality

### Finding Issues to Work On

- Check [Issues](https://github.com/mailsudhanarayanan-dot/Hindi-Vyakaran-cbse-icse-5-12-Adv./issues)
- Look for `good-first-issue` or `help-wanted` labels
- Comment on an issue to express interest

---

## 💻 Development Guidelines

### Code Style

- Use consistent indentation (2 spaces)
- Write meaningful variable names
- Add comments for complex logic
- Follow existing code patterns

### Commit Messages

Format: `<type>: <description>`

Examples:
```
feat: add new verb conjugation exercises
fix: correct typo in noun chapter
docs: update deployment guide
style: format CSS for consistency
refactor: simplify API endpoints
test: add health check tests
```

### Branch Naming

Format: `<type>/<description>`

Examples:
- `feature/add-sandhi-exercises`
- `bugfix/fix-modal-display`
- `docs/update-readme`

### File Structure

```
Hindi-Vyakaran-cbse-icse-5-12-Adv./
├── public/
│   ├── css/
│   ├── js/
│   └── index.html
├── docs/
│   ├── topics/
│   └── guides/
├── server.js
├── package.json
├── docker-compose.yml
└── README.md
```

---

## 📝 Submitting Changes

### Step-by-Step Process

1. **Create Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make Changes**
   - Make focused, meaningful commits
   - Keep commits small and logical
   - Write descriptive commit messages

3. **Test Your Changes**
   ```bash
   npm run dev
   npm run lint  # If available
   ```

4. **Update Documentation**
   - Update README if needed
   - Add comments to code
   - Document new features

5. **Sync with Upstream**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

6. **Push to Your Fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Create Pull Request**
   - Go to GitHub and click "Compare & pull request"
   - Fill in PR template:
     ```markdown
     ## Description
     Brief description of changes

     ## Type of Change
     - [ ] Bug fix
     - [ ] New feature
     - [ ] Breaking change
     - [ ] Documentation update

     ## Related Issues
     Fixes #issue_number

     ## Testing
     Describe testing performed

     ## Checklist
     - [ ] Code follows style guidelines
     - [ ] Self-review completed
     - [ ] Comments added for clarity
     - [ ] Documentation updated
     - [ ] No new warnings generated
     ```

### PR Review Process

- Maintainers will review your PR
- Respond to feedback and make requested changes
- Keep pushing to the same branch
- PR will be merged once approved

---

## 🐛 Reporting Issues

### Before Reporting

- Search existing issues
- Check the FAQ
- Verify the problem still exists

### Report Template

```markdown
## Description
Clear description of the issue

## Steps to Reproduce
1. Step one
2. Step two
3. Step three

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Environment
- OS: Windows/Mac/Linux
- Browser: Chrome/Firefox/Safari
- Node version: (if applicable)

## Screenshots
Add screenshots if applicable

## Additional Context
Any other context
```

---

## 📚 Content Guidelines

### Grammar Explanations

- Use clear, concise language
- Provide examples in both Hindi and English
- Include common mistakes
- Explain word order and structure
- Use consistent terminology

### Exercises

- Start with easy, progress to difficult
- Include answer keys
- Provide explanations for answers
- Test multiple concepts
- Be age-appropriate for grade level

### Examples

- Use real-world scenarios
- Include both formal and informal usage
- Show variations and exceptions
- Provide context for usage

---

## 🔍 Review Criteria

PRs will be evaluated on:

1. **Code Quality**
   - Follows guidelines
   - No unnecessary complexity
   - Proper error handling

2. **Functionality**
   - Works as intended
   - No breaking changes
   - Backward compatible

3. **Documentation**
   - Clear comments
   - Updated README/docs
   - Examples provided

4. **Testing**
   - Manually tested
   - Works across browsers
   - No console errors

5. **Content Accuracy**
   - Grammatically correct
   - Board-compliant
   - Age-appropriate

---

## 🎓 Learning Resources

- [Git Guide](https://git-scm.com/book/en/v2)
- [GitHub Flow](https://guides.github.com/introduction/flow/)
- [HTML/CSS](https://developer.mozilla.org/en-US/docs/Learn)
- [JavaScript](https://developer.mozilla.org/en-US/docs/Learn/JavaScript)
- [Express.js](https://expressjs.com/)

---

## 🏆 Contributors

Thank you to all our contributors! Check [Contributors](https://github.com/mailsudhanarayanan-dot/Hindi-Vyakaran-cbse-icse-5-12-Adv./graphs/contributors) to see everyone who has helped.

---

## ❓ Questions?

- Ask in Issues
- Email: mailsudhanarayanan@gmail.com
- Check existing discussions

---

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for contributing to Hindi Vyakaran! Together we're making Hindi education better! 🙏**
