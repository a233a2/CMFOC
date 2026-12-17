# CMFOC 3.1 — Official Product Showcase Page

> **Live Site (GitHub Pages):** https://a233a2.github.io/CMFOC/  
> **Domestic Mirror (Custom Domain):** https://www.sjy0321.xyz/CMFOC/  
> **Official Firmware & Studio (`v1.4.0`):** https://github.com/a233a2/CMFOC_Prog  
> **Simulink Hardware Support Package (`V2.0` + `V1.7` XCP):** https://github.com/a233a2/CMFOC_XCP_Simulink

This repository hosts the flagship official product showcase page for **CMFOC 3.1** — a dual-axis integrated FOC servo and research drive platform built on `GD32F527RMT7` (200 MHz):

- **Single-Board Dual-Servo Back-to-Back Dynamometer**: Verified with dual 200 W industrial servos, DE-15 ABZ differential adapter boards, and 100 W 3.3 Ω external regenerative braking resistor.
- **CMFOC_Prog v1.4.0 & CMFOC Studio**: 200 MHz HXTAL (`8.9 µs` ISR), runtime-adjustable 10–30 kHz PWM & 100–1500 ns hardware deadtime, 225 W High-Power Mode (`HPMODE`) with smooth thermal foldback, 360° automated Motor ID, GPU 60 FPS Studio, CAN 2.0 / 250 Hz MIT force feedback, and ESP32-C3 Wi-Fi offline mobile WebUI.
- **Native Simulink Hardware Support Package V2.0 & XCP**: Custom `CMFOC 3.1` Simulink Toolstrip tab, Chinese-parameterized `CMFOC31_lib` board driver blocks (`ADC / ABZ / PWM / LED / AS5600`), `CMFOC_New` independent dual-rate project generator (`10/20 kHz` ADC ISR), unified ABZ + SMO firmware, and 6 Mbaud / 1 kHz 29-channel real-time telemetry.
- **Hardware-Level Validation**: RIGOL DHO804D 625 MSa/s oscilloscope captures (`150 ns` deadtime, `10 ns` rise time, floating `Vgs`), 256-bin ILC anti-cogging (`-83.6%`), and 9,732 rpm / 4.5 A thermal stress tests.
