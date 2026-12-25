import type { ReactNode } from "react";
import { TsumuLayout, TsumuSection } from "./TsumuLayout";

// The same text as PRIVACY.md in the Tsumu repository: change both together.

const B = ({ children }: { children: ReactNode }) => (
  <strong className="text-secondary">{children}</strong>
);

const C = ({ children }: { children: ReactNode }) => (
  <code className="text-green break-words">{children}</code>
);

const List = ({ children }: { children: ReactNode }) => (
  <ul className="my-3 first:mt-0 last:mb-0 flex flex-col gap-2 list-disc pl-5">{children}</ul>
);

const SECTIONS: { heading: string; body: ReactNode }[] = [
  {
    heading: "Summary",
    body: (
      <List>
        <li>Tsumu is a browser extension that measures the time you spend in the language you are learning.</li>
        <li>Your data is stored in your browser. Nothing is sent to Tsumu's developer. There is no Tsumu account or server, and no analytics or tracking.</li>
        <li>To work on YouTube, Tsumu sends YouTube the IDs of videos you open and, with <B>Hide non-target videos</B> on, of videos YouTube shows you.</li>
        <li>On other sites, Tsumu asks the site whether it is a Jellyfin server and looks for videos.</li>
        <li>Steam, Anki, Migaku and Sync (your own Google Drive) are off until you turn them on.</li>
      </List>
    ),
  },
  {
    heading: "What is stored in your browser",
    body: (
      <>
        <List>
          <li><B>Watch history:</B> site, video ID, title, channel or series, picture, language, times and length. On sites other than YouTube and Netflix, also the page address.</li>
          <li><B>What you add:</B> manual timers and entries, saved timestamps, videos to mine (with the same details as your watch history), and videos you switched off.</li>
          <li><B>Video languages:</B> those you pick and those Tsumu detects, including for YouTube videos you were only shown while <B>Hide non-target videos</B> was on.</li>
          <li><B>Channels:</B> names and picture addresses.</li>
          <li><B>Settings and working data:</B> your preferences, including languages set per channel; the last category you used; where you moved Tsumu's button on each site; recent statistics; which window each tab is in; and a list of deleted items, kept about 90 days.</li>
          <li><B>Steam:</B> your API key (not encrypted), SteamID64, the games you count or never count, and a running game that is paused or waiting for your decision.</li>
          <li><B>Anki and Migaku:</B> your options, Anki's address, the decks and languages you chose in Anki, and how far each deck was read. Reviews are kept in your history under the deck's name.</li>
          <li><B>Sync:</B> Google's sign-in token, your Google account's email, and the names, times and fingerprints of the synced files, with the time and any error of the last sync.</li>
        </List>
        <p>Pictures are kept as addresses, except on Twitch and on other sites that give no picture, where Tsumu keeps a small still of the video.</p>
      </>
    ),
  },
  {
    heading: "What is read on pages",
    body: (
      <List>
        <li><B>YouTube, Netflix, Twitch and Jellyfin:</B> the video's details, language and playback. Tracking is automatic. Tsumu also listens for the timestamp key you chose; other keys are ignored.</li>
        <li><B>Any other site:</B> Tsumu recognises a video by its title, address, length and a tiny sample of one frame. Until the Jellyfin check is answered, it also sees the addresses of files the page loads. It does not track a video until you press its button, but one you tracked before resumes by itself. While tracking, it also reads the page's address, picture and language, and the video's audio and subtitle languages.</li>
        <li><B>Migaku</B> (<C>study.migaku.com</C>): once you turn it on, Tsumu opens a temporary copy of Migaku's database in your browser about once a minute, and after Migaku uploads reviews. It uses only deck names and languages, and when and for how long cards were answered.</li>
      </List>
    ),
  },
  {
    heading: "Outside services",
    body: (
      <>
        <p>If a service below doesn't say how to stop it, the only way is to disable Tsumu.</p>
        <List>
          <li><B>YouTube, for video details:</B> for each video you open, and repeatedly while tracking it, Tsumu sends the video ID to YouTube's search and public pages, or asks for the channel by its handle. After some updates it also does this once for videos in your history. These requests carry no cookies. Switching a video off stops the repeated ones.</li>
          <li><B>YouTube, for Hide non-target videos:</B> while you browse YouTube, Tsumu sends the IDs of videos shown to you, even if you don't open them, without cookies. This is on by default once you choose a target language. Turn off <B>Hide non-target videos</B> to stop it.</li>
          <li><B>Picture servers</B> (YouTube, Netflix, Twitch, Steam, your Jellyfin server or another site you tracked): the popup and dashboard load pictures from them, as any page would. For YouTube, the request includes the video ID and your YouTube cookies, so YouTube can link it to your account. Delete the item from Tsumu to stop it.</li>
          <li><B>The site you are on, to check for Jellyfin:</B> on every site except YouTube, Netflix and Twitch, Tsumu requests <C>/System/Info/Public</C> without cookies, usually once per site in each tab. It keeps the answer in that site's storage until you close the tab.</li>
          <li><B>Your Jellyfin server:</B> Tsumu asks it for the playing video's details, as your signed-in user.</li>
          <li><B>Steam</B> (<C>api.steampowered.com</C>): Tsumu sends your API key and SteamID64 to ask for your running game, name, picture and game list. It does this about every half minute while the browser is open, and when you use Steam features in Tsumu. To look up a game's name and pictures it sends only the app ID. <B>Disconnect Steam</B> stops all of this and deletes the key, the ID and your game lists.</li>
          <li><B>Anki</B> (AnkiConnect, on your computer): Tsumu asks for your deck list and, every few seconds, for the review log of the decks you chose. It uses only when and for how long cards were answered. Nothing leaves your computer. Turn off Anki to stop it.</li>
          <li><B>Google</B> (<C>accounts.google.com</C>, <C>googleapis.com</C>): Tsumu sends the sign-in, your account's email to renew it, and the Sync files below. It syncs about every 15 minutes, after a session ends, when you open Tsumu or the browser, and when you press <B>Sync now</B>. Turn off Sync to stop it.</li>
        </List>
        <p>Tsumu makes no requests of its own to Netflix, Twitch or Migaku, apart from pictures. You sign in to Steam and Google on their own pages, so Tsumu never sees those passwords. Steam returns your ID through an address that does not exist (<C>tsumu.invalid</C>), which Tsumu reads from the tab before closing it. Each service's own privacy policy covers what it keeps.</p>
      </>
    ),
  },
  {
    heading: "Sync and exported files",
    body: (
      <>
        <p>Sync can reach only Tsumu's private folder in your Google Drive (<C>drive.appdata</C>), nothing else there.</p>
        <List>
          <li><B>Included</B>, in Sync and in <B>Export Data</B>: your history, what you add, video languages, channels, preferences, deleted items, and your Steam, Anki and Migaku choices.</li>
          <li><B>Never included:</B> your Steam key and SteamID64, Anki's address, how far decks were read, and Google's token and email. Sync also leaves out sessions still running.</li>
        </List>
        <p>The files are plain text that Tsumu does not encrypt. Your Google account protects the ones in Drive.</p>
      </>
    ),
  },
  {
    heading: "Permissions",
    body: (
      <List>
        <li><B><C>storage</C>:</B> keep your data in the browser.</li>
        <li><B><C>alarms</C>:</B> keep tracking alive and run the Steam, Anki and Sync checks.</li>
        <li><B><C>tabs</C>:</B> see tab addresses to know which video is open and when you leave it, reopen videos and the dashboard, and finish the Steam sign-in.</li>
        <li><B><C>windows</C></B> (Chrome): bring the right window forward, and end tracking when one closes.</li>
        <li><B>YouTube and Netflix:</B> read video details, show the language badge and make the YouTube requests above.</li>
        <li><B><C>api.steampowered.com</C>:</B> Steam. Not used until you connect it.</li>
        <li><B><C>127.0.0.1</C> and <C>localhost</C>:</B> Anki. Not used until you turn it on.</li>
        <li><B><C>identity</C> and <C>www.googleapis.com</C>:</B> Sync. Asked for when you press <B>Connect</B>, except that Firefox grants <C>identity</C> at install. Firefox also asks you to agree to send browsing activity, which goes to your Drive.</li>
        <li><B>Access to all sites:</B> read pages as described above, including Twitch and Migaku.</li>
      </List>
    ),
  },
  {
    heading: "Your choices",
    body: (
      <List>
        <li><B>Export, import or delete:</B> in Settings. <B>Delete All Data</B> erases everything in this browser and turns Sync off, but leaves the copy in your Drive. Uninstalling also erases everything in this browser.</li>
        <li><B>One video:</B> switch it off from its badge, or clear the language you picked.</li>
        <li><B>Turn off Sync:</B> deletes the token and email from this browser. Your data stays here and in Drive. Tsumu keeps the access you gave it in Google until you remove it in your Google account.</li>
        <li><B>Delete cloud copy:</B> deletes the Drive files and turns Sync off on this device. Disconnect your other devices first, or they will upload their data again. You can also delete the files in Google Drive under <B>Settings, Manage apps</B>.</li>
      </List>
    ),
  },
  {
    heading: "Contact",
    body: (
      <a href="mailto:adrephos@gmail.com" className="text-green hover:underline">
        adrephos@gmail.com
      </a>
    ),
  },
];

export const PrivacyPage = () => (
  <TsumuLayout
    page="privacy"
    title="Privacy Policy"
    meta="Last updated: 2026-12-25"
    lead="What the Tsumu browser extension stores, reads and sends, and how to stop it."
  >
    {SECTIONS.map(({ heading, body }) => (
      <TsumuSection key={heading} heading={heading}>
        {body}
      </TsumuSection>
    ))}
  </TsumuLayout>
);
