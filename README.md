# SubUsage

**Never get caught out by your Claude limits again.**

SubUsage puts your Claude plan usage right where you work: live, colour-coded green, amber and red, with exact reset times in your own time zone. One glance, zero guesswork.

```
● Session 63% · Sun 12:40am   ● Week 13% · Sun 9:00pm
```

- **Both limits at once:** your current session (the 5-hour window) and this week (the 7-day window), each with how much you've used and when it resets.
- **Traffic lights:** green under 50%, amber from 50%, red from 80%. You know where you stand before you start a big task.
- **Always in view:** a one-line bar just above the message box, plus a small widget beside the chat that you can minimise or expand.
- **Live:** updates whenever your usage moves by a whole percent, and checks again every minute.
- **Your time zone:** reset times follow your computer's clock, including daylight-saving changes.
- **Free and open source** under the MIT licence.

> [!WARNING]
> **Subscription plans only.** SubUsage shows the usage limits of a Claude subscription (Pro, Max, Team, Enterprise). If you use Claude Code with a pay-per-use API key, there are no such limits to show, and the widget and bar stay empty.

> [!NOTE]
> **Built on an early-access feature.** SubUsage is a Claude Code mod. Anthropic describes the mod interface as early access that *may change between releases without notice*, so a Claude Code update could stop SubUsage working until a fixed version is released. Updates arrive automatically when you install from the Claude directory.

## Install

**From a shell (recommended):** run this in PowerShell, Terminal or any command line. It installs SubUsage for Claude Code everywhere it runs, including the Code tab of the Claude desktop app.

```
claude plugin install subusage --marketplace SubUsage/subusage
```

You need [Git](https://git-scm.com) installed, and Claude Code's command-line tool, so that `claude` is recognised as a command.

**Inside a terminal session of Claude Code:**

```
/plugin install subusage --marketplace SubUsage/subusage
```

**From the Claude plugin directory:** in the Claude app, click **+** next to the message box, then **Plugins**, search for **SubUsage**, and add it.

Then start a new session and send any message. The SubUsage widget opens on its own, and the bar appears above the message box after Claude's first reply.

**Installed successfully?** You'll see a bar like this just above the message box:

![The SubUsage bar above the message box, showing Session 3% resetting Sun 5:40am and Week 20% resetting Sun 9:00pm, both in green](assets/bar-example.png)

## Using it

- If you close the widget, type `/subusage` to bring it back.
- Numbers appear after Claude's first reply in a session, because Claude reports your usage with each reply. Usage from your other devices shows up after your next reply here.

## What SubUsage runs and sends

SubUsage is a Claude Code mod: one readable file, [`hooks/register.tsx`](hooks/register.tsx), with no compiled or hidden code.

**What it sends, and where:** nothing, anywhere. SubUsage makes no network requests and has no analytics or tracking. It stores only the latest usage figures, in Claude Code's own session state on your computer, so the bar can redraw.

**What it reads:** the usage figures Claude Code already reports for your session: the percentage used and the reset time of your 5-hour and 7-day limits. Nothing else from your conversations is read.

**Which programs it runs, and why:** one command, to learn your computer's time zone so reset times show in your local time instead of UTC. The command only prints your UTC offset, such as `+01:00`.

- On macOS and Linux: `date +%z`
- On Windows, where there is no `date` command: `powershell -NoProfile -NonInteractive -Command "Get-Date -Format 'zzz'"`

It runs when a session starts and once an hour after that, to pick up daylight-saving changes. Both commands are written out in full in the code.

**What each hook does:**

- `session.start`: adds the `/subusage` command, reads your time zone, loads the current usage figures, and opens the widget.
- `session.measure`: updates the figures whenever Claude Code reports that your usage has moved.
- `command.run`: reopens the widget when you type `/subusage`.
- `ui.render` (widget): draws the widget beside the chat.
- `ui.render` (above the prompt): draws the one-line bar above the message box.

## Support

Found a bug or have an idea? [Open an issue](https://github.com/SubUsage/subusage/issues). For security problems, see [SECURITY.md](SECURITY.md).

### Thank you for supporting SubUsage

SubUsage is free, and always will be. If it's saved you from hitting a limit mid-task, a tip via [paypal.me/SubUsage](https://paypal.me/SubUsage) is hugely appreciated and helps keep it updated. Thank you!

---

*SubUsage is an independent project and is not made by, endorsed by or affiliated with Anthropic. Claude is a trademark of Anthropic.*
