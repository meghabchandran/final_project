import json
import os
import random
import time
from datetime import datetime, timezone

import paho.mqtt.client as mqtt

HOST = os.environ.get("MQTT_HOST", "127.0.0.1")
TOPIC = "traffic/sensors"
ROADS = ["MG Road", "NH 66", "Station Road", "Beach Road"]


def make_reading(road):
    count = random.randint(5, 120)
    return {
        "road": road,
        "vehicle_count": count,
        "avg_speed": max(5, round(60 - count * 0.4 + random.uniform(-5, 5), 1)),
        "occupancy": min(100, round(count * 0.8 + random.uniform(-3, 3), 1)),
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }


def main():
    client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2)
    client.connect(HOST, 1883)
    client.loop_start()
    print("Publishing to", TOPIC, "- Ctrl+C to stop")
    try:
        while True:
            for road in ROADS:
                client.publish(TOPIC, json.dumps(make_reading(road)))
            time.sleep(5)
    except KeyboardInterrupt:
        client.loop_stop()


if __name__ == "__main__":
    main()