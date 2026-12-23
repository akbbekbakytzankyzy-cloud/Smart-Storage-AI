# Smart Storage Room Digital Model

[Room model](predefence.html) · [Download the offline demo](https://github.com/akbbekbakytzankyzy-cloud/Smart-Storage-AI/raw/refs/heads/main/predefence.html)

Open **predefence.html** locally in a browser. This standalone 3D simulation uses procedural geometry and a Canvas renderer. Drag the room to rotate, scroll to zoom and select one of five devices to inspect its readings. The separate industrial simulator is in index.html.

### Door terminal and mobile viewer

Open Door terminal to change test limits and fan control. Test high humidity and wait for the start-up check. Simulate missing feedback, then restore it. Acknowledge a water event and simulate drying. The warning clears after two dry samples. Cameras are linked illustrations, not video. Assistant answers use rules unless you explicitly request local AI and the browser already has a compatible model available.

Optional phone display for simulated data only: extract the repository ZIP, install Node.js and run `node room-relay.mjs` from the extracted folder. Open the Laptop link printed in the terminal. Open the Phone link on the same trusted private Wi-Fi network. Keep both URLs private. The viewer uses local HTTP, is read-only, and reports stale data after seven seconds. No push notifications or actual cameras. Stop with Ctrl+C. Do not expose these ports to the internet.

### Room demonstration

1. Start with Tenant change. Textiles accepts 58% RH. Switch to Paper records and wait for the next 2-second sample to confirm the deviation. Use Apply limits to change any of the three test profiles.
2. Select Brief spike. The fixed monitor flags one reading over 60% RH. The profile rule requires two consecutive readings. Use High humidity to demonstrate a sustained excursion.
3. Compare Probe mismatch, Fan feedback lost, Stale sample, Door opened, Leak input and High temperature. Fan feedback loss represents a completed start-up interval. Door opened starts at 95 seconds.
4. Export the session CSV before closing. Each row includes the scenario, time, limits, sensor values and both decisions. A profile switch or scenario selection also records an immediate sample. The data is synthetic and does not establish accuracy on hardware.

### Hardware integration planned

ESP32 → Mosquitto → FastAPI → SQLite → browser. Proposed topics: `storage/room1/telemetry`, `storage/room1/status`, `storage/room1/command`. Local control limits must remain on the controller. No hardware commands are sent by the simulator.

Graduation project: **AI-Assisted Embedded Smart Storage Room Automation System**.

[Download ZIP](https://github.com/akbbekbakytzankyzy-cloud/Smart-Storage-AI/archive/refs/heads/main.zip), extract and open **index.html** in a browser. The previous three-product thesis experiment is preserved in **lab.html**.

## Five-minute demonstration

1. Click a zone on the isometric site plan. The four areas start as raw materials, fabrication, assembly and dispatch. Rename them in Settings.
2. In Inventory select Raw materials, choose Steel coil → Move → Transfer and move 50 kg to Fabrication. The enterprise value stays at ₸8,388,700. An Issue of 10 kg from Fabrication then reduces the value by ₸3,400. Check Activity and export CSV.
3. Edit a daily use rate or lead time. Purchasing separates procurement from finished goods to produce. Change the planning horizon, labour assumptions and installation cost.
4. Choose a zone and simulate a visitor, leak, gas, smoke, flame or climate change. Room systems records estimated energy for explicit simulated time steps. Set the tariff and zone load in Settings.
5. Vision compares a manually selected label and measured mass for one unit. Compare one kg of steel with a deliberately incorrect label. This bench test leaves the ledger unchanged.

## Assumptions

Site and item names, stock, rates, loads and prices are fictional. Occupancy is the sum of rounded-up SKU quantities divided by units per location, calculated separately per zone. The map is a schematic. Days remaining = site quantity / assumed daily usage. Reorder flag = stock at or below lead-time demand plus reserve. Target quantity covers the planning horizon plus lead time and reserve. These calculations do not model bills of materials or supplier constraints.

This browser-local demo has no real access enforcement, physical sensors, emergency response, ERP integration or biometric identification. Keep data synthetic. Storage is per browser and origin.

## Optional services

Use Node 20+ to run `node server.mjs` inside the extracted folder. Open http://127.0.0.1:8787.

- **AI assistant**: choose Load language model. WebGPU and an initial external download of over 1 GB may be required. Qwen uses a browser-local snapshot including at most 30 SKUs. Check output against Purchasing. The deterministic briefing works without the model.
- **Telegram**: set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in the terminal environment before starting the server. Never commit secrets. Start the bot chat first. Room systems → Send test sends a real message. Enable Telegram forwards new simulated alert labels while the page is open. No retry queue. Keep the server on loopback.