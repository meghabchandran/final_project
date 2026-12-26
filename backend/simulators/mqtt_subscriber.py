import json
import os

import paho.mqtt.client as mqtt

HOST = os.environ.get("MQTT_HOST", "127.0.0.1")
TOPIC = "traffic/sensors"


def on_connect(client, userdata, flags, reason_code, properties):
    print("Connected, subscribing to", TOPIC)
    client.subscribe(TOPIC)


def on_message(client, userdata, msg):
    reading = json.loads(msg.payload)
    print("Received:", reading)
    # TODO: save to TrafficData once M3's model is merged


def main():
    client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2)
    client.on_connect = on_connect
    client.on_message = on_message
    client.connect(HOST, 1883)
    client.loop_forever()


if __name__ == "__main__":
    main()