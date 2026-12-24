# Maintenance · Industrial plant desk

Track equipment, work orders, spares and downtime for one plant. Node.js 24 with built-in SQLite. No package installation, external fonts or hosted inference required.

## Try a shift

Run **Demo.cmd** on Windows or `node server.mjs --demo` and visit [the sample plant](http://127.0.0.1:4389/). Stop with Ctrl+C. Demo work disappears on exit and cannot send Workflow tasks.

1. Open the overdue press inspection. Issue one bearing and check that the cost increases by $18.50. Assign a technician, mark Complete, enter a note, minutes down and labor in cents. Look in History for the result.
2. Open Equipment and choose CV-02 on the floor map. Review the rising vibration readings and print a QR label. The QR opens that asset in the phone’s normal browser. A loopback demo label works only on the server machine.
3. Open Parts. Prepare a purchasing review for the low bearing stock. Inspect the draft in Business apps. Receive stock using a unique receipt line reference per SKU.
4. Register your own equipment. X increases to the right and Y downwards on the 3–97 schematic grid. Give each tag its own location. Move equipment from its service plan. Use the equipment list when labels overlap.

## Start a private pilot

Use a dedicated OS account and a protected local data folder. Run this in PowerShell from the extracted folder with Node 24 installed.

```powershell
$credential = Get-Credential -Message 'Choose a Maintenance user and a new 14+ character password'
$users = @{}
$users[$credential.UserName] = $credential.GetNetworkCredential().Password
$env:CMMS_USERS = $users | ConvertTo-Json -Compress
node server.mjs
```

Visit [Maintenance](http://127.0.0.1:4388/). For more users supply a JSON object mapping distinct usernames to passwords through the service environment. Names use 2–36 letters, digits, underscores, hyphens or periods. Keep secrets out of source control, logs and shared files. All users can edit all records, see Workflow data and send prepared tasks. Sessions expire after eight hours. Restart to change access. Use only with a small trusted team.

- CMMS_HOME defaults to .maintenance-desk under the server user's home. Set it outside repositories, shared publication folders and sync drives. Stop the server before copying the entire folder for backup. Test a copy with a separate home and port and all integrations disabled. Verify equipment counts and a completed order before recovery.
- CMMS_ZONE defaults to America/Chicago. CMMS_PORT defaults to 4388. For phones use a private HTTPS reverse proxy on the same host. Set CMMS_ORIGIN to the exact HTTPS origin without a trailing slash, preserve the public Host and Origin, and proxy to 127.0.0.1:4388. Restrict access to the plant network. Verify sign-in on a phone before printing permanent labels.
- SQLite holds one versioned JSON document per installation. Conflicting updates are rejected. Refresh and review before retrying. The full history loads into memory. Benchmark before expanding beyond a pilot.

## Put it on GoDaddy

This runs the app on [GoDaddy Node.js Hosting](https://www.godaddy.com/hosting/nodejs), so your team can open it over the internet. Records go in GoDaddy's MySQL database, because files saved on the host can be lost in an update.

1. In the [Node.js Hosting dashboard](https://setup.godaddy.com/nodejs), add an app. Connect this GitHub repository, or upload a ZIP of it without `node_modules`. Use the whole repository, not just this folder.
2. Turn on the MySQL database. GoDaddy passes its details to the app.
3. Add these secrets. The app doesn't start without the first one.

   | Secret | Value |
   | --- | --- |
   | CMMS_USERS | Each user and a password of 14 or more characters, such as `{"pat":"a long password only Pat knows"}` |
   | CMMS_ZONE | Your time zone, if it isn't America/Chicago |
   | CMMS_ORIGIN | The published https address without a trailing slash. Set it before printing QR labels |

4. Deploy, then open the preview address and sign in. If the app doesn't start and its log asks for the database's public key, run this in GoDaddy's database page, save the result as a secret named DB_PUBLIC_KEY, and deploy again:

   ```sql
   SHOW STATUS LIKE 'Caching_sha2_password_rsa_public_key';
   ```

5. Publish when you are happy with it. That needs a free app slot in a GoDaddy Web Hosting plan. Previews are removed after 30 days.

Before you rely on it:

- The preview and the published app share one database. A change in the preview is a change to the real records.
- Anyone on the internet can reach the sign-in page. Use long, unique passwords. Everyone who signs in can change every record.
- A restart or update signs everyone out. The records stay.
- Workflow handoffs need a Workflow that the host can reach over https. One on your own computer can't be reached. Local AI needs Ollama on the same computer, so **Ask Qwen** and local troubleshooting don't answer there.
- The hosted copy starts empty. Records from your own computer aren't moved across.
- Export the database from GoDaddy regularly. That is your backup.

Another host works the same way if it uses https and sets `PORT` and the `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` and `DB_PASSWORD` values.

## Connect Workflow

Configure [Workflow](https://github.com/bartytime4life/Workflow/blob/main/docs/setup.md) with its shared site folder and optional Sales export first. Use a dedicated non-viewer Workflow account with permission to create manual tasks. Supply these environment values to Maintenance before starting.

| Setting | Value |
| --- | --- |
| WF_URL | http://127.0.0.1:4370 on the same server or the exact private HTTPS origin |
| WF_SITE | The site identifier from site.json |
| WF_LOGIN and WF_PASSWORD | Dedicated Workflow account credentials from the service environment |

Confirm the site and login before starting. The database pins this pair at first configuration to protect retries. Preserve them across restores. Use **Business apps → Refresh Workflow** to read the six feeds, tasks and sales document chains. Refresh runs Workflow's own normal board reconciliation. Configure Workflow's HTTPS app URLs for phone links. Review missing and stale feeds there. A snapshot lasts until the next refresh or reload.

Enter a published order or document ID in a work order's Suite record ID field, save and refresh Workflow to see matching records. Prepare a draft from the order or low stock list. Review the frozen text before **Send to Workflow**. The task includes the Maintenance author and is created by the dedicated account. Retry the same draft after a timeout. Review the task number and refresh for status. Changed records require a new draft.

| Destination | Workflow duty | Review |
| --- | --- | --- |
| Purchasing Manager | buyer | Parts and sourcing |
| Shipping & Receiving | receiver | Arrival or shortage |
| Production Demand Desk | planner | Downtime and schedules |
| Sales | requester | Order commitments |
| Accounting | payables_clerk | Labor and material costs |
| Operations | site_admin | Exceptions |

These are manual review tasks. Each business app owns its transactions. No automatic ordering, receipt posting, journal entries, production changes, payments or machine commands. Closing a task and closing a work order are separate decisions. Maintenance stock changes only on local issue or receipt.

## Scheduling and local assistance

Opening or refreshing the desk and saving changes checks for due work in the next seven days. PM recurs from completion. Vibration readings use whole mm/s, one per date in increasing date order. A reading at the site limit triggers review. Three strictly rising readings project the limit from the first-to-last slope, rounded up to whole days within a year. A review remains open until completed. This is a simple trend estimate, with no sensor polling or failure probability. Have a qualified person choose equipment-specific limits and verify alerts.

Optional local analysis uses an already installed Ollama model on 127.0.0.1:11434. Use a local-only Ollama installation with cloud features disabled. Set CMMS_MODEL to the installed tag, for example qwen3:8b. Only an explicit request submits the selected machine name, symptoms, last five readings and up to five completed jobs. Answers are advisory and are never executed. Follow approved plant procedures and manufacturer guidance.

## Verification

Run `node --test`. The web hosting tests need `npm install` in the repository folder and a MySQL or MariaDB database they can empty, given as `TEST_MYSQL=mysql://user:password@127.0.0.1:3306/name`. MySQL 8 also needs its public key in `TEST_MYSQL_KEY`. To include the real Workflow integration test, set WORKFLOW_SOURCE to an absolute path to a trusted Workflow checkout before running tests. It creates a temporary fictional site and board, checks six feeds, retries each task and rejects a wrong site. It never needs real account credentials. Local AI tests use a simulated response.

For deployment acceptance, check phone and desktop layouts, scan a printed label over private HTTPS, verify a real local model response, test backup restoration and reconcile a fictional handoff in each configured app.

QR rendering uses the bundled QRCode sources from qrcode-terminal 0.12.0. See QR-LICENSE.txt for notices.
