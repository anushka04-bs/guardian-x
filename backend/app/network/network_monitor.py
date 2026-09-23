from scapy.all import sniff

from app.network.packet_parser import parse_packet


def process_packet(packet):
    """
    Parse a captured packet and return a structured GUARDIAN-X observation.
    """

    observation = parse_packet(packet)

    if observation is None:
        return

    if observation["protocol"] == "TCP":
        print(
            f"{observation['source_ip']}:{observation['source_port']} "
            f"-> "
            f"{observation['destination_ip']}:{observation['destination_port']} "
            f"| flags={observation['tcp_flags']} "
            f"| payload={observation['payload_length']} "
            f"| device_id={observation['device_id']}"
        )


def start_monitor(
    interface: str = "eth0",
    timeout: int = 30,
):
    """
    Start the GUARDIAN-X network monitoring pipeline.
    """

    print(f"Starting GUARDIAN-X network monitor on {interface}...")
    print(f"Capturing for {timeout} seconds...\n")

    sniff(
        iface=interface,
        prn=process_packet,
        timeout=timeout,
    )

    print("\nGUARDIAN-X network monitor stopped.")


if __name__ == "__main__":
    start_monitor()
