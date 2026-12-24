<h1 align="center">Maintenance</h1>

**[Industrial maintenance app](plant/README.md)** · Run `node plant/server.mjs --demo` with Node.js 24 and open [the sample plant](http://127.0.0.1:4389/). The SQLite app includes equipment, recurring work, spares and Workflow handoffs. The facilities walkthrough below runs separately.

<p align="center"><strong>A shift board for facilities teams</strong><br>
See what needs attention, who’s handling it, and what’s ready to hand over.</p>

<p align="center">
  <img alt="Interactive prototype" src="https://img.shields.io/badge/Interactive-prototype-116f62?style=flat-square&labelColor=153840">
  <img alt="Works offline" src="https://img.shields.io/badge/Works-offline-116f62?style=flat-square&labelColor=153840">
  <img alt="No sign-in required" src="https://img.shields.io/badge/Sign--in-none-116f62?style=flat-square&labelColor=153840">
</p>

<p align="center">
  <strong><a href="demo.html?raw=true">Download the interactive demo</a></strong> &nbsp; · &nbsp;
  <a href="docs/overview.pdf">One-page overview (PDF)</a> &nbsp; · &nbsp;
  <a href="#try-a-morning-shift">60-second tour</a>
</p>

![North Yard shift board showing five work orders and an urgent pump leak awaiting assignment](docs/board.png)

## Try a morning shift

Open the downloaded **demo.html** in a browser. If the browser shows code, save the page as **demo.html** or use **Download raw file** on the [demo file](demo.html). No installation or account required.

<img align="right" width="285" src="docs/assignment.png" alt="Mobile view of pump P-204 assigned to Jo Patel with the Mark complete button">

Water is collecting under a cooling pump at North Yard. The next production run starts soon. A dock door also needs attention, and two routine jobs are due this morning.

1. **Triage the queue.** Select **Cooling pump leak**. Check the asset number, location, and 08:30 deadline.
2. **Hand off the job.** Choose **Jo Patel**, then **Assign & start work**. The order now shows who owns it.
3. **Close the loop.** Once the repair is confirmed in this scenario, select **Mark complete**. The open count drops from four to three.
4. **Review the shift.** Choose **Done** to see the pump repair alongside the generator test. Reopen the order if the leak returns.

<br clear="right">

## What would your team need at handover?

| Role | Try this in the demo |
| --- | --- |
| Shift lead | Use **Open** to see which jobs still need attention before lunch. |
| Technician | Select **Air filter replacement** to find the unit ID and where the spare filters are stored. |
| Facilities manager | Review **Done** and check who handled each job. |

**Demo scope** · North Yard, its staff, and all five orders are fictional. Changes stay in the current tab. Refresh or select **Reset demo** to start over. This prototype has no shared database, live equipment connection, or dispatch notifications.

[Download the demo](demo.html?raw=true) · [Share the PDF](docs/overview.pdf) · [Presenter notes](docs/presenter.md)


[Ask Qwen locally with Ollama](QWEN.md)
