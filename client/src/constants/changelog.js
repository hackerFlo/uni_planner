// CURRENT_VERSION is compared against localStorage 'uniPlanner.lastSeenVersion'.
// Bump CURRENT_VERSION only on the FIRST push of each Watchtower window (04:00–04:00 local time).
// Subsequent pushes in the same window append features to the top entry instead of bumping.
// This way every Watchtower deploy maps to exactly one version.
// Versioning: X.Y — increment Y for regular updates, bump X (reset Y to 0) for big releases.
// Add a new entry to CHANGELOG (newest first) on first push of a window; append to top entry otherwise.
export const CURRENT_VERSION = '6.4';

// icon: 'purple' | 'green' | 'amber' | 'blue' | 'rose'
// Each feature needs: icon, name, desc, and a 24×24 SVG path string (stroke icons).
export const CHANGELOG = [
  {
    version: '6.4',
    date: '2026-12-03',
    title: 'Agent avatars',
    features: [
      {
        icon: 'purple',
        name: 'Each agent shows its own face',
        desc: "Tasks an agent created or moved can now show that agent's own picture in the activity marker, so you can tell your agents apart at a glance. Agents without a picture keep the usual marker.",
        svgPath: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
      },
      {
        icon: 'green',
        name: 'Security updates',
        desc: 'Updated underlying libraries to close newly published security issues.',
        svgPath: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
      },
    ],
  },
  {
    version: '6.3',
    date: '2026-11-25',
    title: 'Quote fix',
    features: [
      {
        icon: 'rose',
        name: 'Hiding a quote just works',
        desc: 'Hiding the daily quote no longer fails with "Planner changed" after you edited something else. The planner catches up and hides the quote in one go.',
        svgPath: 'M5 13l4 4L19 7',
      },
    ],
  },
  {
    version: '6.2',
    date: '2026-11-16',
    title: 'Tidier task cards',
    features: [
      {
        icon: 'purple',
        name: 'Everything lines up',
        desc: 'The AI marker now sits on the same line as the checkbox and tags, cards with and without it are the same height, and the card buttons and phone header line up with the rest of the planner.',
        svgPath: 'M4 6h16M4 12h16M4 18h16',
      },
      {
        icon: 'amber',
        name: 'Calmer card headers',
        desc: 'The list and time tags sit closer together, the repeat icon moves to the right edge next to the AI marker, and the time tag no longer gets cut off in narrow day columns.',
        svgPath: 'M4 6h16M4 12h10M4 18h16',
      },
    ],
  },
  {
    version: '6.1',
    date: '2026-11-15',
    title: 'Agent marker tooltip fix',
    features: [
      {
        icon: 'rose',
        name: 'Agent marker tooltips show in full',
        desc: 'Hovering the AI marker on a task now shows its tooltip above everything else, instead of cutting it off at the edge of the card.',
        svgPath: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z',
      },
    ],
  },
  {
    version: '6.0',
    date: '2026-11-14',
    title: 'Agent accounts, AI list suggestions and a smoother planner',
    features: [
      {
        icon: 'purple',
        name: 'A login of its own for your AI agent',
        desc: 'Browser-based agents can sign in with their own email and password and work on your planner in a simple agent view. Their changes carry the same agent marker as MCP changes. Set it up under Settings > Agents.',
        svgPath: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
      },
      {
        icon: 'blue',
        name: 'AI list suggestions for new tasks',
        desc: 'Optional: while you type a new task, a small AI model picks the list it most likely belongs to. Only the title, note and list names are sent, and only after you turn it on in Settings.',
        svgPath: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
      },
      {
        icon: 'green',
        name: 'Smoother drag and drop',
        desc: 'Cards glide straight into place, never flash back in their old day, and keep even spacing. Dragging on the phone home-screen app now lands where your finger is.',
        svgPath: 'M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4',
      },
      {
        icon: 'amber',
        name: 'A calmer start',
        desc: 'Opening or reloading the planner shows a loading preview shaped exactly like your board, in your chosen theme from the first frame. Settings are grouped into sections that start closed.',
        svgPath: 'M4 6h16M4 12h16M4 18h7',
      },
      {
        icon: 'rose',
        name: 'Security and reliability fixes',
        desc: 'Updated dependencies, stricter input checks and automatic recovery from editing conflicts and lost preference profiles. Undo with Cmd/Ctrl+Z now also works with Caps Lock on.',
        svgPath: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
      },
    ],
  },
  {
    version: '5.3',
    date: '2026-10-12',
    title: 'Clearer planning weeks and reliable agent connections',
    features: [
      {
        icon: 'blue',
        name: 'Planning follows your account timezone',
        desc: 'Today, week navigation and task assignment use your saved account timezone, including midnight and daylight-saving changes.',
        svgPath: 'M12 8v4l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
      },
      {
        icon: 'amber',
        name: 'Keep the current planning window focused',
        desc: 'The sidebar shows your backlog and assignments from the previous, current and next week. Unfinished, non-archived tasks assigned before the previous Monday are permanently removed during maintenance. Completed, archived, future and unassigned tasks are preserved, and recurring series continue.',
        svgPath: 'M8 2v4m8-4v4M3 10h18M3 4h18v18H3z',
      },
      {
        icon: 'green',
        name: 'More reliable agent connections',
        desc: 'Connection settings display saved permissions, preserve your selections after failures and prevent duplicate submissions. Oversized agent responses now roll back task maintenance safely.',
        svgPath: 'M10 13a5 5 0 007 0l3-3a5 5 0 00-7-7l-2 2M14 11a5 5 0 00-7 0l-3 3a5 5 0 007 7l2-2',
      },
    ],
  },
  {
    version: '5.2',
    date: '2026-10-02',
    title: 'Balanced dropdown spacing',
    features: [
      {
        icon: 'purple',
        name: 'Balanced dropdown spacing',
        desc: 'Dropdown arrows in the item form now have the same inset from the right edge as the text has from the left edge.',
        svgPath: 'M6 9l6 6 6-6',
      },
    ],
  },
  {
    version: '5.1',
    date: '2026-10-01',
    title: 'Reliable updates and clearer sign-in recovery',
    features: [
      {
        icon: 'green',
        name: 'Keep the planner running after updates',
        desc: 'Fixed container startup failures and made the website reconnect automatically when the backend container is replaced. Both containers must now pass startup checks before an update is published.',
        svgPath: 'M20 7l-8 10-4-4M4 4h16v16H4z',
      },
      {
        icon: 'blue',
        name: 'Recover from an expired Access session',
        desc: 'When your Cloudflare Access session expires, the planner shows a persistent Reload notice so you can sign in again. Normal application sign-in errors keep their own messages.',
        svgPath: 'M20 11a8 8 0 10-2 6M20 4v7h-7',
      },
      {
        icon: 'purple',
        name: 'More reliable account changes',
        desc: 'Password and account changes now check that the session and credentials are still current before saving, including when two requests overlap. Dependency security updates are included.',
        svgPath: 'M12 3l8 4v5c0 5-8 9-8 9s-8-4-8-9V7l8-4zM9 12l2 2 4-4',
      },
      {
        icon: 'green',
        name: 'Smoother planner loading and synchronization',
        desc: 'Reduced repeated loading and unnecessary redraws. Expected refresh cancellations no longer show a sync error, and real failures stay visible until the planner recovers.',
        svgPath: 'M20 11a8 8 0 10-2 6M20 4v7h-7',
      },
      {
        icon: 'purple',
        name: 'Stricter agent request checks',
        desc: 'Tightened validation for agent requests while keeping access tied to the authorized account and its selected permissions.',
        svgPath: 'M12 3l8 4v5c0 5-8 9-8 9s-8-4-8-9V7l8-4zM9 12l2 2 4-4',
      },
    ],
  },
  {
    version: '5.0',
    date: '2026-09-30',
    title: 'Your planner, ready for an assistant',
    features: [
      {
        icon: 'purple',
        name: 'Connect an assistant to your planner',
        desc: 'A new Settings section manages a revocable MCP connection. Once the server is configured and enabled, a connected assistant can work with planner tasks, lists, exams, notes, quotes, preferences, and more using the same account rules as the website.',
        svgPath: 'M10 13a5 5 0 007.07 0l2-2a5 5 0 00-7.07-7.07l-1.15 1.14M14 11a5 5 0 00-7.07 0l-2 2a5 5 0 007.07 7.07l1.14-1.14',
      },
      {
        icon: 'blue',
        name: 'See when an assistant changed a task',
        desc: 'Tasks created or rescheduled through MCP show a small marker beside the checkbox. Hover or focus it to see when the change happened. Editing the task yourself or clicking the marker clears it.',
        svgPath: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 8v4l3 2',
      },
      {
        icon: 'green',
        name: 'Choose your assistant marker',
        desc: 'Appearance settings offer three marker styles: fuzzy dots, a simple ring, or the original robot.',
        svgPath: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 8a4 4 0 100 8 4 4 0 000-8z',
      },
    ],
  },
  {
    version: '4.1',
    date: '2026-09-08',
    title: 'Two small things that were saying the wrong thing',
    features: [
      {
        icon: 'blue',
        name: 'Escape twice throws the draft away',
        desc: 'Closing an item form with something typed into it asks "Discard your changes?" first. Pressing Escape again used to dismiss that question and put you back in the form, so the same key meant close and then meant do not close. It now answers the question instead: the first Escape asks, the second discards. Keep editing is still there for backing out.',
        svgPath: 'M9 9l6 6m0-6l-6 6M4 6h16a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1z',
      },
      {
        icon: 'green',
        name: 'The week scrollbar is a phone thing now',
        desc: 'The bar under the seven columns shows up on a phone screen only, where the week is a swipe carousel and the thumb is the one sign that there is more of it past the edge. On a desktop the week is paged with Prev and Next and a trackpad swipes the columns directly, so the bar was a line under the board earning nothing.',
        svgPath: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
      },
    ],
  },
  {
    version: '4.0',
    date: '2026-09-06',
    title: 'Copies, dividers, and a week you can scroll',
    features: [
      {
        icon: 'purple',
        name: 'Copy a card instead of moving it',
        desc: 'Hold Option (Alt on Windows) while dragging and the card is copied rather than moved -- from the sidebar onto a day, or from one day to another. A "Copy" label appears on the card while you hold it, so you always know which of the two you are about to do. Handy for a chore that has to happen three times this week but is not on a schedule. Ctrl+Z removes the copy again.',
        svgPath: 'M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2M10 20h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z',
      },
      {
        icon: 'blue',
        name: 'A line to break up a day',
        desc: 'Hold Option and click the + button on a day to drop in a divider -- a plain rule that says everything below this is the evening. It appears at the bottom of the column and drags into place like a card, between days too. Hover it for the trashcan; Ctrl+Z brings it back.',
        svgPath: 'M4 12h16M7 6h10M7 18h10',
      },
      {
        icon: 'green',
        name: 'The week says when there is more of it',
        desc: 'On a narrow window the seven days ran off the edge with nothing to show for it. There is now a scrollbar underneath, which appears only when the columns actually overflow and does not fade away while it is there. Drag the thumb, or click the track to page across.',
        svgPath: 'M9 8l-4 4 4 4m6-8l4 4-4 4M3 20h18',
      },
      {
        icon: 'amber',
        name: 'Take a task off its day from the sidebar',
        desc: 'The button that clears the day from a task only existed in the week view. It now sits on the sidebar card too, left of the pencil, on any task that has a day -- so you can unschedule something without hunting for it in the planner first.',
        svgPath: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2zM10 14l4 4m0-4l-4 4',
      },
      {
        icon: 'rose',
        name: 'Every shortcut, written down',
        desc: 'The app has quietly grown a set of gestures -- undo, shake to undo on a phone, typing -> for an arrow, :name: for an emoji, and now the two above. Settings has a Shortcuts section listing all of them, with the right keys for your platform.',
        svgPath: 'M8 7h.01M12 7h.01M16 7h.01M8 11h.01M12 11h.01M16 11h.01M8 15h8M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1z',
      },
      {
        icon: 'purple',
        name: 'Longer quotes fit',
        desc: 'The daily quote was given a fixed slice of the header, so a long one was cut off mid-sentence even on a wide screen where there was room to spare. It now takes whatever width the header can actually give it.',
        svgPath: 'M7 8h10M7 12h6M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
      },
    ],
  },
  {
    version: '3.1',
    date: '2026-08-22',
    title: 'One word when an update lands',
    features: [
      {
        icon: 'blue',
        name: 'One notice when an update lands',
        desc: 'A new version used to announce itself twice, in two colours, saying the same thing both times. It now says it once, and no longer in the amber normally reserved for something going wrong -- a new version is not a fault. Reloading from that message also clears the old cached app, so you always land on the new version.',
        svgPath: 'M4 4v6h6M20 20v-6h-6M20 9A8 8 0 006.3 5.3M4 15a8 8 0 0013.7 3.7',
      },
    ],
  },
  {
    version: '3.0',
    date: '2026-08-21',
    title: 'A quote a day, and a calmer board',
    features: [
      {
        icon: 'purple',
        name: 'A motivational quote each day',
        desc: 'A new quote sits at the top of the planner every day, drawn at random from 191 to start with. Every quote is shown once before any of them comes round again. Click an author to read about them on Wikipedia.',
        svgPath: 'M7 8h10M7 12h6M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
      },
      {
        icon: 'blue',
        name: 'Quotes on your terms',
        desc: 'Hover a quote to hide it for good or to put quotes away until tomorrow. Hidden by mistake? The message that appears has an Undo, and Settings can bring every hidden quote back at once. You can also switch quotes off entirely.',
        svgPath: 'M10 14L21 3m0 0v7m0-7h-7M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6',
      },
      {
        icon: 'green',
        name: 'Bring your own quotes',
        desc: 'Settings takes a CSV of your own quotes and adds them to the rotation. Upload the same file twice and nothing is duplicated -- anything already in your library is simply skipped.',
        svgPath: 'M12 4v12m0-12l-4 4m4-4l4 4M4 20h16',
      },
      {
        icon: 'amber',
        name: 'A quieter week view',
        desc: 'Empty days no longer say "Nothing planned" -- an empty column speaks for itself. The eye that reveals completed items now appears when you hover a day, the way the note button already did, so the headers stay clean.',
        svgPath: 'M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.5 12C3.7 7.9 7.5 5 12 5s8.3 2.9 9.5 7c-1.2 4.1-5 7-9.5 7s-8.3-2.9-9.5-7z',
      },
      {
        icon: 'rose',
        name: 'One task list again',
        desc: 'Tasks planned for another week no longer sit in a section of their own. The sidebar is a single list: everything unassigned first, then everything you have scheduled, whichever week it falls in.',
        svgPath: 'M4 6h16M4 12h16M4 18h16',
      },
      {
        icon: 'purple',
        name: 'Updates arrive even after a sign-in expires',
        desc: 'The app could get stuck on an old version once its sign-in ran out: it kept answering with its own saved copy of the page, so the sign-in screen never appeared, so the update could never download -- each problem holding the other in place. The page is now always fetched fresh, so an expired sign-in takes you straight to the sign-in screen and the next update installs by itself.',
        svgPath: 'M12 3l7 4v5c0 4.4-3 8.3-7 9-4-.7-7-4.6-7-9V7l7-4zM9 12l2 2 4-4',
      },
      {
        icon: 'blue',
        name: 'This window reads right in dark mode',
        desc: 'The soft fade at the bottom of this list was always painted white, so on a dark background it showed up as a pale smear across the text. It now takes the colour of whichever theme you are using.',
        svgPath: 'M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z',
      },
      {
        icon: 'amber',
        name: 'The update check knows what it is looking at',
        desc: 'Settings reported "GitHub could not be reached" whenever it could not find a published version -- even though it had reached GitHub perfectly well. It now reads the version history directly, so it finds the newest version whether or not a release was ever announced, and if something really is unreachable it says so only then.',
        svgPath: 'M4 12a8 8 0 0114-5.3M20 12a8 8 0 01-14 5.3M18 4v3h-3M6 20v-3h3',
      },
      {
        icon: 'green',
        name: 'Finished work shows as cards',
        desc: 'Revealing the completed items on a day used to show a plain list of struck-through lines. They now appear as the same cards as everything else, only faded, the way a task planned for another week already looks in the sidebar. Clicking the tick on a finished card puts it back on the board unfinished.',
        svgPath: 'M9 12l2 2 4-4M6 4h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2z',
      },
    ],
  },
  {
    version: '2.6',
    date: '2026-08-19',
    title: 'Updates that actually arrive',
    features: [
      {
        icon: 'purple',
        name: 'Updates reach you',
        desc: 'The app could quietly keep running an old version for days, because the file that carries an update was being cached along the way. Browsers are now told never to hold on to it, and if a page is still running an outdated version it says so and offers a Reload.',
        svgPath: 'M21 2v6h-6M3 12a9 9 0 0115-6.7L21 8M3 22v-6h6M21 12a9 9 0 01-15 6.7L3 16',
      },
      {
        icon: 'amber',
        name: 'Sign-in problems name themselves',
        desc: 'When the security gate in front of the app expires mid-session, you now get a message saying exactly that with a Reload button, instead of a generic failure that blamed the server.',
        svgPath: 'M12 16v-4M12 8h.01M22 12a10 10 0 11-20 0 10 10 0 0120 0z',
      },
      {
        icon: 'blue',
        name: 'Backups actually contain everything',
        desc: 'The backup file you can download in Settings was quietly leaving out your day notes, and repeating tasks came back as ordinary one-off items. Both are now included, so a restore returns the planner you actually had.',
        svgPath: 'M4 7c0-1.66 3.58-3 8-3s8 1.34 8 3M4 7v10c0 1.66 3.58 3 8 3s8-1.34 8-3V7M4 7c0 1.66 3.58 3 8 3s8-1.34 8-3M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3',
      },
      {
        icon: 'green',
        name: 'Repeating tasks stop disappearing',
        desc: 'A repeating task quietly stopped generating new copies once you ticked off its first occurrence, so after a couple of weeks it simply vanished. Completing an occurrence no longer ends the series — only deleting it does.',
        svgPath: 'M17 2l4 4-4 4M3 11V9a4 4 0 014-4h14M7 22l-4-4 4-4M21 13v2a4 4 0 01-4 4H3',
      },
      {
        icon: 'blue',
        name: 'Restoring a backup works again',
        desc: 'Any backup larger than a few dozen tasks was rejected on upload, and the error blamed the file rather than the size limit that caused it. Real backups now restore.',
        svgPath: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3',
      },
      {
        icon: 'purple',
        name: 'Dark mode, and a planner that fits you',
        desc: 'Settings now carries an Appearance section: dark, light or follow-your-system, a compact card density, and a reduce-motion switch. Public holidays are no longer fixed to one region — pick your country and state, or turn them off.',
        svgPath: 'M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z',
      },
      {
        icon: 'green',
        name: 'See what you finished',
        desc: 'Every day column has an eye toggle that reveals the tasks you completed on that day, listed underneath. Creating an item from a day column can also tick it off immediately, so you can record something you have already done.',
        svgPath: 'M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7zM15 12a3 3 0 11-6 0 3 3 0 016 0z',
      },
      {
        icon: 'amber',
        name: 'The planner stops showing yesterday',
        desc: 'Left open overnight, the app kept highlighting the wrong day and froze every exam countdown at whatever it was when you opened it. It now keeps up on its own, and a task parked on a week you can no longer reach is listed rather than silently hidden.',
        svgPath: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
      },
      {
        icon: 'rose',
        name: 'Signing out is per device',
        desc: 'Logging out used to leave the session valid for another week, so a copied session stayed usable. It now ends properly — and only on the device you signed out from, so your phone and your laptop are independent.',
        svgPath: 'M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1',
      },
      {
        icon: 'green',
        name: 'Holidays that stay put',
        desc: 'Public holidays were fetched straight from an outside service every time, so they silently disappeared whenever it was unreachable or you were offline. The app now keeps its own copy, so once a year has been loaded it stays available — including holidays that fall on a weekend.',
        svgPath: 'M8 7V3m8 4V3M3 11h18M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
      },
      {
        icon: 'amber',
        name: 'Check for updates yourself',
        desc: 'Settings now shows which version you are running and whether a newer one exists, with a button to install it right away instead of waiting for the nightly update.',
        svgPath: 'M12 4v12m0 0l-4-4m4 4l4-4M4 20h16',
      },
      {
        icon: 'blue',
        name: 'Smoother on a phone',
        desc: 'Pull down to refresh in the installed app, and a slim progress bar across the top shows when something is still loading.',
        svgPath: 'M4 4v5h5M20 20v-5h-5M4 9a9 9 0 0114.65-3.36L20 7M20 15a9 9 0 01-14.65 3.36L4 17',
      },
    ],
  },
  {
    version: '2.5',
    date: '2026-08-18',
    title: 'Staying signed in',
    features: [
      {
        icon: 'purple',
        name: 'Signing in sticks',
        desc: 'Logging in no longer flashes the planner and bounces you straight back to the login screen. Your session is now kept correctly whether you open the app over the internet or on your home network.',
        svgPath: 'M5 11h14v10H5zM8 11V7a4 4 0 018 0v4',
      },
      {
        icon: 'amber',
        name: 'Errors say what went wrong',
        desc: 'If the server is unreachable or busy, you now get a message telling you so instead of being quietly returned to the login screen as though you had been signed out.',
        svgPath: 'M12 9v4m0 4h.01M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z',
      },
      {
        icon: 'blue',
        name: 'Simpler summary email',
        desc: 'The daily summary email no longer carries an "Open Uni Planner" button. Open the app from your bookmark or home-screen icon instead.',
        svgPath: 'M4 5h16v14H4zM4 7l8 6 8-6',
      },
      {
        icon: 'rose',
        name: 'Failures no longer pass unnoticed',
        desc: 'A refresh that fails no longer empties your planner without a word, and an edit that could not be saved now tells you instead of vanishing. Messages also name the real cause — an expired Cloudflare Access sign-in now says so and offers a reload, rather than claiming the server is down.',
        svgPath: 'M18 8a6 6 0 00-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0',
      },
      {
        icon: 'green',
        name: 'You can see which version you are running',
        desc: 'The sign-in screen now shows the version and build at the bottom, so you can tell at a glance whether an update has arrived. When a new version has been installed in the background, a notice appears with a Reload button instead of updating invisibly.',
        svgPath: 'M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82zM7 7h.01',
      },
    ],
  },
  {
    version: '2.4',
    date: '2026-06-23',
    title: 'Fixes & security',
    features: [
      {
        icon: 'purple',
        name: 'Account security hardening',
        desc: 'Changing your password now signs you out on your other devices, alongside behind-the-scenes safeguards that keep your tasks and exams private to your account.',
        svgPath: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
      },
      {
        icon: 'green',
        name: 'Recurring tasks stay put',
        desc: 'Repeating tasks — including weekday and weekend repeats — no longer disappear from the planner after a couple of weeks. They now stay filled in across the weeks you can see.',
        svgPath: 'M17 2l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3',
      },
    ],
  },
  {
    version: '2.3',
    date: '2026-06-22',
    title: 'Mobile drag tweaks',
    features: [
      {
        icon: 'blue',
        name: 'Drag cards from anywhere on mobile',
        desc: 'On phones you can now drag a card by touching anywhere on it, just like on desktop. The separate drag grip has been removed.',
        svgPath: 'M7 11l5-5 5 5M7 13l5 5 5-5',
      },
      {
        icon: 'green',
        name: 'Drop on any day on mobile',
        desc: 'Dragging a task onto the week now drops it on whichever day is under your finger — previously on phones only the first and last visible days would accept it.',
        svgPath: 'M12 3v12m0 0l-4-4m4 4l4-4M4 19h16',
      },
    ],
  },
  {
    version: '2.2',
    date: '2026-05-18',
    title: 'Undo everywhere & polish',
    features: [
      {
        icon: 'purple',
        name: 'Undo for exams',
        desc: 'Adding, editing, or deleting an exam now joins the existing 30-second shake-to-undo window — give your phone a shake (or hit ⌘Z on desktop) to revert.',
        svgPath: 'M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6',
      },
      {
        icon: 'green',
        name: 'Edits save when you close',
        desc: 'Closing the edit modal (Esc, backdrop click, or the ✕) now saves your changes automatically instead of discarding them.',
        svgPath: 'M5 13l4 4L19 7',
      },
      {
        icon: 'amber',
        name: 'Click-drag on backdrop keeps modal open',
        desc: 'If you mousedown inside a modal and release on the backdrop, the modal stays open. Only a clean click on the backdrop closes it.',
        svgPath: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
      },
      {
        icon: 'rose',
        name: 'Arrow shortcuts',
        desc: 'Type -> or <- in a title or description and it auto-converts to → or ←.',
        svgPath: 'M17 8l4 4m0 0l-4 4m4-4H3',
      },
    ],
  },
  {
    version: '2.1',
    date: '2026-05-17',
    title: 'Rich notes & polish',
    features: [
      {
        icon: 'purple',
        name: 'Rich text in task notes',
        desc: 'Task descriptions now support bold (Cmd/Ctrl+B), italic (Cmd/Ctrl+I), and bullet lists — just type "- " at the start of a line to start a list. Formatting is preserved on cards and in the archive.',
        svgPath: 'M4 7h16M4 12h10M4 17h16',
      },
      {
        icon: 'amber',
        name: 'Checkbox & hover polish',
        desc: 'The complete-task checkbox has a chunkier checkmark with a subtle scale on hover and tap. Task titles also no longer shift when you hover a card to reveal the edit/delete actions.',
        svgPath: 'M5 13l4 4L19 7',
      },
      {
        icon: 'blue',
        name: 'No accidental zoom',
        desc: 'Pinch-to-zoom on mobile and Cmd/Ctrl + scroll / +/- on desktop are now disabled, so the layout stays put while you plan.',
        svgPath: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7',
      },
    ],
  },
  {
    version: '2.0',
    date: '2026-05-16',
    title: 'Exams',
    features: [
      {
        icon: 'purple',
        name: 'Track upcoming exams',
        desc: 'A new Exams module lets you add, edit, and delete upcoming exams with a date. The navbar shows the next exam at a glance with a live "X days" countdown, turning rose-coloured when it\'s within a week.',
        svgPath: 'M22 10L12 5 2 10l10 5 10-5zM6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5',
      },
      {
        icon: 'rose',
        name: 'Exam days highlighted on the planner',
        desc: 'Days with an exam scheduled now appear with a soft rose tint in the weekly planner, so you can spot them at a glance alongside today and public holidays.',
        svgPath: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
      },
      {
        icon: 'blue',
        name: 'Backups now include exams',
        desc: 'Downloading a backup captures all your todos AND exams in a single file. Restoring brings both back — existing items are still never duplicated, and older backup files (without exams) keep working as before.',
        svgPath: 'M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3',
      },
      {
        icon: 'green',
        name: 'Smarter tooltips on truncated notes',
        desc: 'Day-note tooltips now only appear when the text is actually cut off — no more redundant hover popups on short notes that already fit.',
        svgPath: 'M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z',
      },
    ],
  },
  {
    version: '1.6',
    date: '2026-05-15',
    title: 'Tag alignment polish',
    features: [
      {
        icon: 'blue',
        name: 'Consistent tag order',
        desc: 'Tags on task rows now always appear in the same order: recurrence icon, then time, then weekday — regardless of which combination is present.',
        svgPath: 'M3 6h18M3 12h18M3 18h18',
      },
      {
        icon: 'blue',
        name: 'Tags aligned across task rows',
        desc: 'The time, recurrence, and day chips on task cards are now vertically centred relative to each other and pinned to the right edge, so they line up consistently across all rows regardless of content.',
        svgPath: 'M4 6h16M4 12h16M4 18h16',
      },
      {
        icon: 'rose',
        name: 'Security improvements',
        desc: 'Several server-side hardening measures were applied to improve input validation, error handling, and request processing.',
        svgPath: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
      },
      {
        icon: 'green',
        name: 'Performance & code quality improvements',
        desc: 'Database queries, server scheduling, and React rendering have all been tuned for lower overhead. Error messages from failed network requests are now surfaced as in-app notifications rather than silently dropped.',
        svgPath: 'M13 10V3L4 14h7v7l9-11h-7z',
      },
    ],
  },
  {
    version: '1.5',
    date: '2026-05-14',
    title: 'Weekday & weekend recurrence',
    features: [
      {
        icon: 'blue',
        name: 'No stray icons behind open dialogs',
        desc: 'Cards behind an open edit dialog, settings panel, or other modal no longer reveal their hover icons or tooltips when you move the mouse across them.',
        svgPath: 'M5 13l4 4L19 7',
      },
      {
        icon: 'blue',
        name: 'Daily email icons now render in Gmail',
        desc: 'The completed-task checkmark and the "Coming up" arrow now display correctly in Gmail (web and iOS). Already-completed tasks are also no longer listed in the "Coming up" section, so the email always reflects your actual state.',
        svgPath: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
      },
      {
        icon: 'green',
        name: 'Weekday and weekend repeat options',
        desc: 'Tasks can now repeat "Every weekday (Mon–Fri)" or "Every weekend (Sat–Sun)" — handy for habits that follow your work schedule or leisure days.',
        svgPath: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
      },
      {
        icon: 'rose',
        name: 'Choose what to delete for recurring tasks',
        desc: 'Deleting a recurring task now asks whether to remove just that one occurrence or all past and future instances — no more accidental cascade or stranded copies.',
        svgPath: 'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16',
      },
    ],
  },
  {
    version: '1.4',
    date: '2026-05-08',
    title: 'Emoji & UI polish',
    features: [
      {
        icon: 'blue',
        name: 'Daily summary counts cross-day completions',
        desc: 'Tasks you complete today now appear in the "Completed today" email section even if they were assigned to a different day. Fixes a timezone-related window where some completions near midnight could be missed.',
        svgPath: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
      },
      {
        icon: 'purple',
        name: 'Full emoji set',
        desc: 'The emoji picker now includes all iOS-supported emoji — flags, food, travel, objects, and more. Type `:` in any task field to search by name.',
        svgPath: 'M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
      },
      {
        icon: 'green',
        name: 'Auto-convert :name: shortcuts',
        desc: 'Type a complete shortcode like `:burger:` or `:rocket:` and it instantly becomes the emoji — no picker needed. Works in title and description fields.',
        svgPath: 'M13 10V3L4 14h7v7l9-11h-7z',
      },
      {
        icon: 'amber',
        name: 'Slower tooltip delay',
        desc: 'Tooltips now wait a little longer before appearing, so they stay out of the way during normal navigation.',
        svgPath: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
      },
      {
        icon: 'blue',
        name: 'Cleaner mobile planner cards',
        desc: 'Tap an assigned task on mobile to edit it; long-press still drags. The action buttons in the edit form are now compact icons on phones to save space.',
        svgPath: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
      },
      {
        icon: 'blue',
        name: 'Mobile-friendly todo cards',
        desc: 'Tap a todo on mobile to open it. The edit form now has bigger buttons for Mark complete, Unassign, and Delete. Tooltips no longer linger on touch.',
        svgPath: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
      },
      {
        icon: 'green',
        name: 'New tasks land at the bottom',
        desc: 'Tasks created with the + button on a planner day now consistently appear at the bottom of that day\'s list.',
        svgPath: 'M19 14l-7 7m0 0l-7-7m7 7V3',
      },
      {
        icon: 'blue',
        name: 'Cleaner desktop edit dialog',
        desc: 'The Mark complete, Unassign, and Delete buttons inside the edit dialog are now hidden on desktop — use the card\'s hover actions instead. Mobile keeps the in-form buttons.',
        svgPath: 'M4 6h16M4 12h10M4 18h7',
      },
      {
        icon: 'rose',
        name: 'Signups disabled',
        desc: 'New accounts can no longer be registered. Existing accounts continue to work as normal.',
        svgPath: 'M12 15v2m0 0v.01M4.93 4.93l14.14 14.14M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
      },
      {
        icon: 'blue',
        name: 'Tooltip overlap fix',
        desc: 'Tooltips no longer pop up over modals and dialogs when the underlying button is hidden by an overlay.',
        svgPath: 'M5 13l4 4L19 7',
      },
    ],
  },
  {
    version: '1.3',
    date: '2026-05-08',
    title: 'Update popup improvements',
    features: [
      {
        icon: 'purple',
        name: 'Better update notifications',
        desc: 'The update popup now shows all releases you missed since your last visit — not just the most recent one. A scroll indicator lets you know when there is more to read.',
        svgPath: 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9',
      },
    ],
  },
  {
    version: '1.2',
    date: '2026-05-08',
    title: 'Bug fixes',
    features: [
      {
        icon: 'blue',
        name: 'Email delivery fix',
        desc: 'Daily summary emails now send reliably even when the server restarts at the scheduled time (e.g. during a Watchtower update).',
        svgPath: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
      },
    ],
  },
  {
    version: '1.1',
    date: '2026-05-08',
    title: 'Bug fixes',
    features: [
      {
        icon: 'rose',
        name: 'Server crash fix',
        desc: 'Fixed a crash loop that prevented the server from starting after the first Docker deploy.',
        svgPath: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
      },
    ],
  },
  {
    version: '1.0',
    date: '2026-05-07',
    title: 'New version installed overnight',
    features: [
      {
        icon: 'purple',
        name: 'Custom to-do lists',
        desc: 'Create, rename, recolor, and reorder your lists from settings. Each list gets its own color to keep things organized.',
        svgPath: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2',
      },
      {
        icon: 'amber',
        name: 'Recurring tasks',
        desc: 'Set a task to repeat daily, weekly, or at any custom interval. Upcoming instances are created automatically.',
        svgPath: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15',
      },
      {
        icon: 'blue',
        name: 'Daily email summary',
        desc: 'Receive a recap of everything you completed each day. Set your preferred time and address in settings.',
        svgPath: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
      },
      {
        icon: 'green',
        name: 'Backup & restore',
        desc: 'Export all your todos as a JSON file and restore from any previous backup — existing items are never duplicated.',
        svgPath: 'M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4',
      },
      {
        icon: 'rose',
        name: 'Undo with ⌘Z',
        desc: 'Made a mistake? Press ⌘Z (or Ctrl+Z) within 30 seconds to undo any change — completion, deletion, or reorder.',
        svgPath: 'M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6',
      },
    ],
  },
];
