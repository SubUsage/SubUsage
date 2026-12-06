# SubUsage

Your Claude plan usage, live, at a glance, in traffic-light colours.

```
● Session 63% · Sun 12:40am   ● Week 13% · Sun 9:00pm
```

- **Current session** (the 5-hour window) and **This week** (the 7-day window), each with its % used and when it resets.
- **Traffic lights:** green under 50%, amber 50–79%, red 80% and over.
- **Two places:** a one-line bar just above the message box, and a small widget beside the chat (minimise or expand it as you like).
- **Live:** updates whenever your usage moves by a whole percent, and checks again every minute.
- **Your time zone:** reset times follow your computer's clock, including daylight-saving changes.

> [!WARNING]
> **Subscription plans only.** SubUsage reads the usage limits of a Claude subscription (Pro, Max, Team, Enterprise). If you use Claude Code with a pay-per-use API key there are no such limits to show, and the widget and bar stay empty.

> [!NOTE]
> **Built on an early-access feature.** SubUsage is a Claude Code mod. Anthropic describes the mod interface as early access that *may change between releases without notice*, so a Claude Code update could stop it working until a new version of SubUsage is released. When a fix is out you'll get an email with the new download; install it the same way (see Updating).

## Install

1. **Unzip** the download somewhere you'll keep it, for example your `Documents` folder. You'll get a folder called `subusage`. Don't delete it afterwards.
2. **Install it**, using whichever way you run Claude Code. Replace the example path with where your `subusage` folder actually is.

   **Claude desktop app:** click **+** next to the message box, then **Plugins**, then **Add marketplace**. Enter the full path of the `subusage` folder (for example `C:\Users\you\Documents\subusage`), then **Add plugin** and pick **subusage**.

   **Claude Code in a terminal**, at the prompt:

   ```
   /plugin install subusage --marketplace C:\Users\you\Documents\subusage
   ```

   Answer `y` to add the marketplace, then press Enter to install for your user.

   **From a shell (PowerShell, Terminal):**

   ```
   claude plugin install subusage --marketplace C:\Users\you\Documents\subusage
   ```

   On a Mac or Linux the path looks like `~/Documents/subusage`.

3. **Start a new session.** The SubUsage widget opens on its own, and the bar appears after Claude's first reply.

## Using it

- If you close the widget, type `/subusage` to bring it back.
- Numbers appear after Claude's first reply in a session: Claude reports your usage with each reply. Usage from your other devices shows up after your next reply here.

## Updating

Download the new zip, unzip it over your existing `subusage` folder (replacing the files), then run:

```
claude plugin update subusage
```

or, in the desktop app, remove SubUsage under **+ → Plugins** and add it again.

## Uninstalling

```
claude plugin uninstall subusage
```

or remove it under **+ → Plugins** in the desktop app, then delete the `subusage` folder.

## Help and refunds

If SubUsage doesn't work for you within 14 days of buying, reply to your receipt email for a refund.
