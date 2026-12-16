# CMFOC 3.1 — Official Product Showcase Page

> **Live Site (GitHub Pages):** https://a233a2.github.io/CMFOC/  
> **Official Firmware & Studio (`v1.4.0`):** https://github.com/a233a2/CMFOC_Prog  
> **Simulink XCP External Mode (`V1.7`):** https://github.com/a233a2/CMFOC_XCP_Simulink

This repository hosts the flagship official product showcase page for **CMFOC 3.1** (and CMFOC 3.0) — a dual-axis integrated FOC servo and research drive platform built on `GD32F527RMT7` (200 MHz):

- **Single-Board Dual-Servo Back-to-Back Dynamometer**: Verified with dual Kinco 200 W servos, DE-15 ABZ differential adapter boards, and 100 W 3.3 Ω external regenerative braking resistor.
- **Native Simulink XCP V1.7**: 6 Mbaud CH343 serial, 26 channels @ 1 kHz real-time logging, single-SLX Normal + External Mode, ABZ sensored & SMO sensorless tracks.
- **CMFOC_Prog v1.4.0 & CMFOC Studio**: 200 MHz HXTAL (`8.9 µs` ISR), runtime-adjustable 10–30 kHz PWM & 100–1500 ns hardware deadtime, 225 W High-Power Mode (`HPMODE`) with smooth thermal foldback, 360° automated Motor ID, GPU 60 FPS Studio, and ESP32-C3 Wi-Fi offline mobile WebUI.
- **Hardware-Level Validation**: RIGOL DHO804D 625 MSa/s oscilloscope captures (`150 ns` deadtime, `10 ns` rise time, floating `Vgs`), 256-bin ILC anti-cogging (`-83.6%`), and 9,732 rpm / 4.5 A thermal stress tests.
