# Pushing Synod to GitHub

This guide shows you how to push the Synod project to GitHub.

## Prerequisites

1. **GitHub Account** - Create one at https://github.com if you don't have one
2. **Git Installed** - Verify with `git --version`
3. **GitHub CLI (Optional)** - For easier authentication

## Method 1: Using Manus Dashboard (Easiest)

The Manus platform provides built-in GitHub integration:

### Steps

1. **Open Manus Dashboard**
   - Go to your Synod project in Manus
   - Click the **Settings** tab in the Management UI

2. **Navigate to GitHub Settings**
   - Look for the **GitHub** section in Settings
   - Click on it to expand

3. **Connect GitHub Account**
   - Click **Connect GitHub** or **Authorize**
   - You'll be redirected to GitHub to authorize Manus
   - Grant the necessary permissions
   - Return to Manus dashboard

4. **Export to GitHub**
   - Select the GitHub owner (your account or organization)
   - Enter a repository name (e.g., `synod-agent`)
   - Choose visibility (Public or Private)
   - Click **Export to GitHub**

5. **Verify**
   - Manus will create a new repository and push the code
   - You'll see a link to the GitHub repository
   - All files will be committed with a message like "Initial commit from Manus"

**That's it!** Your code is now on GitHub.

---

## Method 2: Manual Git Push (Advanced)

If you prefer to push manually or need more control:

### Step 1: Initialize Git Repository (if needed)

```bash
cd /home/ubuntu/synod-agent

# Check if git is already initialized
git status

# If not initialized, initialize it
git init
```

### Step 2: Configure Git User

```bash
# Set your Git identity
git config user.name "Your Name"
git config user.email "your.email@example.com"

# Verify configuration
git config --list
```

### Step 3: Create GitHub Repository

1. Go to https://github.com/new
2. Enter repository name: `synod-agent`
3. Add description: "Autonomous AI Agent Dashboard with dark futuristic theme"
4. Choose visibility (Public or Private)
5. **Do NOT** initialize with README, .gitignore, or license
6. Click **Create repository**

### Step 4: Add Remote and Push

```bash
cd /home/ubuntu/synod-agent

# Add the remote repository
git remote add origin https://github.com/YOUR_USERNAME/synod-agent.git

# Verify remote was added
git remote -v

# Stage all files
git add .

# Create initial commit
git commit -m "Initial commit: Synod autonomous AI agent dashboard

- Dark futuristic React frontend with cyan/pink neon accents
- Live agent console, monologue viewer, task input, plan viewer
- Status indicators and execution logs
- Python agent core with memory and logging
- WebSocket real-time streaming
- tRPC API with full type safety
- Comprehensive documentation"

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 5: Verify

1. Go to https://github.com/YOUR_USERNAME/synod-agent
2. Verify all files are there
3. Check the commit message

---

## Method 3: Using GitHub CLI (Recommended for Automation)

If you have GitHub CLI installed:

```bash
cd /home/ubuntu/synod-agent

# Authenticate with GitHub (first time only)
gh auth login

# Create a new repository on GitHub and push
gh repo create synod-agent --source=. --remote=origin --push

# Or if you already have a repository
git remote add origin https://github.com/YOUR_USERNAME/synod-agent.git
git push -u origin main
```

---

## Subsequent Pushes (After Initial Commit)

After the initial push, use these commands to update your repository:

```bash
# Check what changed
git status

# Stage changes
git add .

# Commit with a message
git commit -m "Update: Add new features or fix bugs"

# Push to GitHub
git push
```

### Example Workflow

```bash
# Make changes to files...

# Stage and commit
git add .
git commit -m "feat: Add Gemini LLM integration"

# Push
git push

# Or in one command
git add . && git commit -m "feat: Add Gemini LLM integration" && git push
```

---

## Useful Git Commands

```bash
# View commit history
git log --oneline

# View changes before committing
git diff

# View staged changes
git diff --staged

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1

# Create a new branch
git checkout -b feature/new-feature

# Switch branches
git checkout main

# Merge a branch
git merge feature/new-feature

# View all branches
git branch -a
```

---

## Authentication Methods

### HTTPS (Easiest for Beginners)

```bash
git remote add origin https://github.com/YOUR_USERNAME/synod-agent.git
git push -u origin main

# GitHub will prompt for credentials:
# Username: your-github-username
# Password: your-personal-access-token (NOT your password)
```

**To create a Personal Access Token:**
1. Go to https://github.com/settings/tokens
2. Click **Generate new token**
3. Select scopes: `repo` (full control of private repositories)
4. Click **Generate token**
5. Copy the token (you won't see it again)
6. Use as password when pushing

### SSH (More Secure)

```bash
# Generate SSH key (if you don't have one)
ssh-keygen -t ed25519 -C "your.email@example.com"

# Add SSH key to GitHub
# 1. Go to https://github.com/settings/keys
# 2. Click "New SSH key"
# 3. Paste your public key from ~/.ssh/id_ed25519.pub
# 4. Click "Add SSH key"

# Use SSH remote
git remote add origin git@github.com:YOUR_USERNAME/synod-agent.git
git push -u origin main
```

---

## Troubleshooting

### "fatal: not a git repository"

**Solution:**
```bash
cd /home/ubuntu/synod-agent
git init
```

### "fatal: 'origin' does not appear to be a 'git' repository"

**Solution:**
```bash
git remote add origin https://github.com/YOUR_USERNAME/synod-agent.git
```

### "fatal: The current branch main has no upstream branch"

**Solution:**
```bash
git push -u origin main
```

### "Authentication failed"

**Solutions:**
1. Check your GitHub username is correct
2. Use a Personal Access Token instead of password
3. For SSH, verify your SSH key is added to GitHub
4. Run `git config --list` to check configuration

### "Your branch is ahead of 'origin/main' by X commits"

**Solution:**
```bash
git push
```

### "Rejected (non-fast-forward)"

**Solution:**
```bash
# Pull latest changes first
git pull origin main

# Resolve any conflicts
# Then push
git push
```

---

## Best Practices

1. **Commit Often** - Make small, focused commits
2. **Write Good Messages** - Use clear, descriptive commit messages
3. **Use Branches** - Create branches for features/fixes
4. **Keep Secrets Safe** - Never commit API keys or passwords
5. **Use .gitignore** - Exclude node_modules, .env, etc.

### Example Commit Messages

```
feat: Add Gemini LLM integration to agent core
fix: Resolve WebSocket reconnection timeout issue
docs: Update README with setup instructions
style: Format code with prettier
refactor: Simplify agent routing logic
test: Add tests for agent memory system
chore: Update dependencies
```

---

## Next Steps

After pushing to GitHub:

1. **Add Collaborators**
   - Go to repository Settings → Collaborators
   - Add team members

2. **Set Up CI/CD**
   - Create `.github/workflows/` directory
   - Add GitHub Actions workflows for testing and deployment

3. **Create Releases**
   - Go to Releases → Create new release
   - Tag version (e.g., v1.0.0)
   - Add release notes

4. **Enable Discussions**
   - Go to Settings → Features
   - Enable Discussions for community interaction

5. **Add Topics**
   - Go to About (gear icon)
   - Add topics: `ai-agent`, `autonomous-agent`, `dashboard`, `react`, `python`

---

## Example GitHub Actions Workflow

Create `.github/workflows/test.yml`:

```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3
        with:
          node-version: '22'
          cache: 'pnpm'
      - run: pnpm install
      - run: pnpm test
      - run: pnpm check
```

---

## Support

For GitHub help: https://docs.github.com/
For Manus GitHub integration: https://help.manus.im

Happy coding! 🚀
