# Security

Please report security problems privately, not in a public issue.

Use GitHub's private vulnerability reporting: on this repository, open the **Security** tab and select **Report a vulnerability**. Describe the problem and how to reproduce it.

You'll get a reply within 7 days. Confirmed problems are fixed and released as soon as possible, and you'll be credited in the release notes unless you'd rather not be.

## What SubUsage does

SubUsage reads the usage figures Claude Code reports, runs one command to read your computer's time zone (`Get-Date -Format 'zzz'` on Windows, `date +%z` elsewhere), and sends nothing over the network. See the README's "What SubUsage runs and sends" section.
