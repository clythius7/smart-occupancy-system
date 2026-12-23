# Occupancy simulation

The prior project used ESP32 and C++ to detect motion and monitor occupancy.
This reconstruction models the state transition with a deterministic clock.

A motion event starts or extends the occupied period. At exactly the configured
timeout, the state becomes vacant. Events accept nondecreasing elapsed seconds.
The public demo uses a 30-second timeout and advances in ten-second increments.

This is a single-zone simulation. Motion can be absent while occupants are still
present. The demo includes no firmware, physical sensor, identity tracking, or
network service.
