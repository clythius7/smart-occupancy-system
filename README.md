# Smart Occupancy Monitoring

**Reconstructed simulation**

A motion-driven state machine that marks a space vacant after a configurable timeout.

The original project monitored motion and occupancy with ESP32. This simulation uses a deterministic clock and a 30-second inactivity timeout. Physical sensors and device firmware were not tested.

## Run the demo

Requires Node.js 24+ and Python 3 for the local demo server. From this repository, run:

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory demo
```

Open http://127.0.0.1:8000 or view the [portfolio demo](https://clythius7.github.io/projects/smart-occupancy-system/).

## Run the tests

```sh
node --test tests/*.test.mjs
```

See [project notes](docs/engineering.md) for the architecture and scope.
