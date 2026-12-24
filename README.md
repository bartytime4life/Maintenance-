<p align="center">
  <a href="#try-it-in-two-minutes"><img src="docs/images/banner.png" alt="Maintenance. What's due, who has it and what it cost. The shift overview is shown on a desktop with a work order open on a phone. Demo screens with fictional records." width="100%"></a>
</p>

<p align="center">
  <a href="https://github.com/bartytime4life/Maintenance-/actions/workflows/checks.yml"><img alt="Maintenance checks" src="https://github.com/bartytime4life/Maintenance-/actions/workflows/checks.yml/badge.svg?branch=main"></a>
  <img alt="Node.js 24 or newer" src="https://img.shields.io/badge/Node.js-24%2B-126855">
  <img alt="No packages needed on your own PC" src="https://img.shields.io/badge/packages_on_your_PC-none-126855">
  <img alt="Stage: pilot" src="https://img.shields.io/badge/stage-pilot-98440f">
</p>

<p align="center">
  <b><a href="#try-it-in-two-minutes">Try it</a></b> ·
  <b><a href="plant/README.md#start-a-private-pilot">Set up a pilot</a></b> ·
  <b><a href="#where-maintenance-fits-in-the-business-suite">The Business Suite</a></b> ·
  <b><a href="docs/facilities-demo.md">Facilities walkthrough</a></b> ·
  <b><a href="docs/overview.pdf">One-page overview</a></b>
</p>

# Maintenance

**“The press inspection was due two days ago. Who has it, and do we have the bearing?”** Open the order to see that Morgan has started. Issue the bearing from stock, record the downtime and close the job. The press then gets its next inspection date.

Maintenance helps a small plant keep track of its equipment, service plans, work orders and spare parts. Use it on its own, or connect it to [Workflow](https://github.com/bartytime4life/Workflow) to ask the purchasing, shipping, production and accounting teams for a review.

It runs on one computer that you control, or on [GoDaddy](plant/README.md#put-it-on-godaddy), and your team uses it from a browser.

## What it answers

| Question | Where to look | What you can do there |
| --- | --- | --- |
| **What needs doing this week?** | Overview | See open and overdue work, with who has each job |
| **When is this machine due?** | Equipment | Set a task that repeats after each completion, such as every 30 days |
| **Is something getting worse?** | Equipment | Record vibration by hand. Three rising readings project when they reach your limit and open a review |
| **Do we have the part?** | Parts | Issue it to a work order, or prepare a purchasing review when stock is low |
| **What has this machine cost us?** | History | Compare parts, labor and downtime for each machine |
| **Which machine am I looking at?** | Equipment | Print a QR label that opens the machine's record |

## See it work

| | |
| --- | --- |
| **A trend that needs a look**<br><img src="docs/images/equipment.png" alt="Transfer conveyor CV-02. Vibration readings of 3, 5 and 7 are rising toward the site limit of 10, and the app projects when to review it."> | **Parts and labor on the order**<br><img src="docs/images/work-order.png" alt="Scheduled inspection of the hydraulic press, assigned to Morgan. One bearing is issued at $18.50."> |
| **A review for another team**<br><img src="docs/images/business-apps.png" alt="A draft handoff to Purchasing for work order WO-0001, above the six business apps."> | **Cost and downtime by machine**<br><img src="docs/images/history.png" alt="History shows 45 minutes down and $78.50 for the hydraulic press."> |

<sub>All screens show the sample plant. Its machines, people and records are fictional.</sub>

## Try it in two minutes

You need [Node.js 24 or newer](https://nodejs.org) and no account. Nothing you do in the sample is kept.

1. [Download Maintenance](https://github.com/bartytime4life/Maintenance-/archive/refs/heads/main.zip) and extract the ZIP.
2. On Windows, open the **plant** folder and double-click **Demo.cmd**. Elsewhere, run `node plant/server.mjs --demo`.
3. Open [the sample plant](http://127.0.0.1:4389/) and select the overdue **Scheduled inspection** for the hydraulic press.
4. Issue one **Sealed bearing**. The total goes up by $18.50.
5. Set the status to **Complete**, add a repair note, downtime and labor, then save. Find the result under **History**.

## Run it for real

| You want | Do this |
| --- | --- |
| **To keep it on your own computer** | [Start a private pilot](plant/README.md#start-a-private-pilot). There are no packages to install. |
| **To open it from anywhere** | [Put it on GoDaddy](plant/README.md#put-it-on-godaddy). Records are kept in GoDaddy's MySQL database. |

## Where Maintenance fits in the Business Suite

<p align="center"><img src="docs/images/suite-map.png" alt="Maintenance sends review tasks to Workflow and reads back order records and task status. Workflow gives each task to the team for Purchasing Manager, Shipping and Receiving, Production Demand Desk, Sales, Accounting or Operations." width="860"></p>

You prepare a review, check the text and choose **Send to Workflow**. The other team decides what to do in its own app. Maintenance never places orders, posts receipts or bills, or changes the production plan.

| App | What it looks after |
| --- | --- |
| [Sales](https://github.com/bartytime4life/Sales) | Quotes and customer orders |
| [Production Demand Desk](https://github.com/bartytime4life/production-demand-desk) | What to build and buy, and when |
| [Purchasing Manager](https://github.com/bartytime4life/purchasing-manager) | Requests, suppliers, orders and stock |
| [Shipping & Receiving](https://github.com/bartytime4life/bartytime4life-Shipping---Receiving) | Arrivals and shipments at the dock |
| [Accounting](https://github.com/bartytime4life/Accounting) | Bills, invoices and the books |
| [Operations](https://github.com/bartytime4life/Operations) | Checking that the apps' records agree |
| [Workflow](https://github.com/bartytime4life/Workflow) | One task list for every team |
| [Central Storage Backup](https://github.com/bartytime4life/Business-Central-storage-Backup) | Backups and the Windows installer for the suite |

[Connect Workflow](plant/README.md#connect-workflow) when the other apps are running.

## Show it to a facilities team

The [facilities walkthrough](docs/facilities-demo.md) is a separate prototype in a single file. It follows a pump leak through one morning shift, with nothing to install.

**[Download the walkthrough](demo.html?raw=true)** · [Presenter notes](docs/presenter.md) · [One-page overview (PDF)](docs/overview.pdf)

## Guides

| Guide | Read it when |
| --- | --- |
| [Start a private pilot](plant/README.md#start-a-private-pilot) | You are setting it up, adding users, using phones or making a backup |
| [Put it on GoDaddy](plant/README.md#put-it-on-godaddy) | You want it on the web |
| [Connect Workflow](plant/README.md#connect-workflow) | You want to send reviews to the other teams |
| [Scheduling and local assistance](plant/README.md#scheduling-and-local-assistance) | You want to know how due dates, trends and the optional local AI work |
| [Ask Qwen](QWEN.md) | You want to ask a local AI model about text on the page |
| [Working across the suite](BUSINESS-SUITE.md) | You are changing something that another app reads |
| [Verification](plant/README.md#verification) | You are changing the code or accepting a pilot |

## Good to know before you choose it

- It is a pilot for one plant and a small, trusted team. Everyone who signs in can change every record.
- On your own computer, it only answers that computer until you set up private HTTPS for phones.
- On GoDaddy, anyone can reach the sign-in page, and it can't reach a Workflow that runs on your own computer.
- Backups are up to you: stop the app and copy its data folder, or export the database from GoDaddy. The Business Suite installer and Central Storage Backup don't include Maintenance yet.
- Nothing connects to your machines. People type in the readings, and a qualified person should set the limits and check each alert.
- Costs are in US dollars.
