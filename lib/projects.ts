export interface Project {
  slug: string;
  designator: string;
  rev: string;
  title: string;
  shortTitle: string;
  tags: string[];
  status: "SHIPPED" | "IN_PROGRESS" | "PROTOTYPE";
  date: string;
  summary: string;
  specs: { label: string; value: string }[];
  whatIDid: string[];
  result: string[];
  images: string[];
  hasDiagram: boolean;
}

export const projects: Project[] = [
  {
    slug: "multi-axis-motion-controller",
    designator: "U1",
    rev: "REV B",
    title: "Multi-Axis Motion & Pneumatic Control Board (STM32)",
    shortTitle: "MOTION-CTRL-STM32",
    tags: ["Hardware", "Firmware", "STM32", "PCB", "Motion Control"],
    status: "SHIPPED",
    date: "2025-01-24",
    summary:
      "Custom control board + firmware integrating multi-axis motor positioning with pneumatic actuator control for an automated production fixture.",
    specs: [
      { label: "MCU", value: "STM32 (ARM Cortex-M)" },
      { label: "Motor axes", value: "3× stepper/servo" },
      { label: "I/O", value: "Opto-isolated digital in/out" },
      { label: "Actuators", value: "24V pneumatic valves + pistons" },
      { label: "Enclosure", value: "3D-printed DIN-rail mount" },
      { label: "Vcc", value: "24V DC" },
    ],
    whatIDid: [
      "Designed a custom PCB integrating drivers for three motion axes, opto-isolated digital inputs (operator controls and position sensors), and 24V power outputs for pneumatic valves and pistons.",
      "Developed STM32 firmware for coordinated multi-axis motion sequencing and pneumatic actuation.",
      "Designed a 3D-printed DIN-rail enclosure with status window.",
      "Validated the board on a test bench and commissioned it directly on the client's production line.",
    ],
    result: [
      "Fully assembled and programmed board, running in production.",
      "Schematic, layout, and wiring documentation delivered alongside the hardware.",
    ],
    images: [],
    hasDiagram: true,
  },
  {
    slug: "pulse-simulator",
    designator: "U2",
    rev: "REV B",
    title: "Configurable Pulse Generator & Counter Instrument (STM32)",
    shortTitle: "PULSE-GEN-STM32",
    tags: ["Hardware", "Firmware", "STM32", "PCB", "Instrumentation"],
    status: "SHIPPED",
    date: "2025-01-06",
    summary:
      "Two-board STM32 instrument that generates and counts configurable pulse trains (including NAMUR-style signals) from a CSV-defined sequence, with opto-isolated I/O, relay outputs, OLED + rotary-encoder UI, and a DIN-rail enclosure.",
    specs: [
      { label: "MCU", value: "STM32 (ARM Cortex-M)" },
      { label: "Signal types", value: "Square wave · NAMUR" },
      { label: "I/O", value: "5–12V opto-isolated" },
      { label: "Outputs", value: "2× relay" },
      { label: "UI", value: "OLED + rotary encoder" },
      { label: "Storage", value: "microSD (CSV sequence)" },
      { label: "Enclosure", value: "DIN-rail mount" },
    ],
    whatIDid: [
      "Designed a two-board STM32 system — UI board (OLED, encoder, buttons, microSD) and main board (MCU, power regulation, opto-isolated I/O) — connected board-to-board to fit a narrow DIN-rail enclosure.",
      "Implemented opto-isolated digital I/O to interface 5–12V field-level signals with the 3.3V MCU domain, plus two relay outputs.",
      "Developed firmware that reads a CSV pulse sequence from microSD, generates configurable square-wave and NAMUR pulse trains, counts incoming pulses, and triggers relay outputs on a configurable delay.",
      "Built an on-device menu (rotary encoder + OLED) for live configuration and pulse/count readout.",
      "Packaged in a DIN-rail-mountable enclosure with terminal-block connectors.",
    ],
    result: [
      "Fully assembled two-board instrument validated against required waveforms and delivered for field use.",
      "Iterated to a second hardware revision based on field-validation feedback.",
      "Interconnect and operating documentation delivered alongside the hardware.",
    ],
    images: [
      "/projects/pulse-simulator/board-photo.jpg",
      "/projects/pulse-simulator/SimuladorFajasCase.jpg",
      "/projects/pulse-simulator/board-open.jpg",
    ],
    hasDiagram: true,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
