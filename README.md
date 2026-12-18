# Smart Storage AI

Interactive, offline shelf simulator for an embedded inventory management thesis.

[Download the project](../../archive/refs/heads/main.zip), extract it and open **index.html** in a browser. No installation, camera permission or external service is required.

## Demo walkthrough

1. Remove rice. The shelf, weight, recorded quantities and shortage alerts update together.
2. Simulate a false camera label for rice. Inspect the mass mismatch and resolve the pending transaction.
3. Compare oats (250 g) and tea (255 g). A 10 g tolerance can let a wrong label through. Reconcile the shelf to correct accumulated drift.
4. Open the experiment to compare the same six synthetic events under different policies. Export CSV for analysis.

All data are simulated. The visual detector and HX711 are represented by editable inputs. No trained model or hardware is connected.

## Measurement protocol

Each SKU starts at three units. The baseline uses the predicted label and sign of the weight delta. The hybrid method also requires the absolute mass residual to be within tolerance. The live mode pauses for review. The experiment skips deferred updates and continues replay, preserving the thesis protocol. Error is the sum of absolute per-SKU inventory differences.