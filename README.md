# Smart Storage AI

[Download ZIP](https://github.com/akbbekbakytzankyzy-cloud/Smart-Storage-AI/archive/refs/heads/main.zip). Extract it and open index.html for the basic simulator. Session data stay in the browser. The camera, detection, access decisions, environmental controls, energy and alarms are simulations, not real safety or access devices.

## Extended demo
With Node 20+ installed, run `node server.mjs` in the extracted directory and open http://127.0.0.1:8787. No npm install.

* Room → Unknown → Request access, then Staff → Request access. Test water leaks, lighting, ventilation, night view and energy time steps. Climate contains the fire drill.
* Forecast uses simulated withdrawals over a selectable calendar window. This extrapolation is not a validated prediction.
* Assistant → Load language model. Requires WebGPU and a large initial download from external providers (WebLLM via esm.run and model assets). The Qwen chat uses this browser's simulation snapshot. The separate rule report requires no download.
* Telegram is optional. Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in the local process environment before starting the server. Never commit them. Start a chat with the bot first. Room → Send test sends a real message. Enable Telegram to send new simulated alert labels and product names to that chat while the tab is running. There is no retry queue. Do not expose this server to the network.

## Demo walkthrough

1. Remove rice. The shelf, weight, recorded quantities and shortage alerts update together.
2. Simulate a false camera label for rice. Inspect the mass mismatch and resolve the pending transaction.
3. Compare oats (250 g) and tea (255 g). A 10 g tolerance can let a wrong label through. Reconcile the shelf to correct accumulated drift.
4. Open the experiment to compare the same six synthetic events under different policies. Export CSV for analysis.

All data are simulated. The visual detector and HX711 are represented by editable inputs. No trained model or hardware is connected.

## Measurement protocol

Each SKU starts at three units. The baseline uses the predicted label and sign of the weight delta. The hybrid method also requires the absolute mass residual to be within tolerance. The live mode pauses for review. The experiment skips deferred updates and continues replay, preserving the thesis protocol. Error is the sum of absolute per-SKU inventory differences.