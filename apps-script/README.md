# Contact form receiver

Submissions go to the `Messages` tab of your Google Sheet and are mailed to you.
Each press of a contact button adds a row to the `Clicks` tab.

1. Create a Google Sheet. Open **Extensions > Apps Script** and paste `Code.gs`.
2. **Deploy > New deployment > Web app**. Execute as: **Me**. Who has access: **Anyone**.
3. Approve the permissions and copy the URL ending in `/exec`.
4. Put that URL in `CONTACT_ENDPOINT` in `site/contact.js`.
5. After any code change: **Deploy > Manage deployments > New version**.

The web app URL is public, so it accepts at most 20 messages and 200 clicks per hour.
