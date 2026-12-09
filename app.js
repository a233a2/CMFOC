/* CMFOC Official Showcase — Interactive Gallery, Bench Switcher, Lightbox & Clipboard */

(() => {
  "use strict";

  /* ---------------- 1. Hardware & Pinout Gallery ---------------- */
  const GALLERY_DATA = {
    "front-pro": {
      src: "assets/cmfoc31-pinout-front-pro.webp",
      title: "CMFOC 3.1 正面引脚产品图（Rev 3.1 · 6 层 PCB）",
      desc: "完整标注 J1–J33 接口顺序、双 32-bit ABZ / I2C / SPI0 编码器口、CAN FD、UART、SWD、再生制动与硬件保护规格。",
      lightPlate: false,
    },
    "back": {
      src: "assets/cmfoc31-pinout-back.webp",
      title: "CMFOC 3.1 背面水平翻转镜像引脚图",
      desc: "按实物背面镜像标注全接口脚序、U18/U19 INA193 硬件过流采样、NTC1/NTC2 测温点、R502 CAN 终端电阻及 6× UVW 阻焊开窗。",
      lightPlate: true,
    },
    "3d-31": {
      src: "assets/cmfoc31-3d.webp",
      title: "CMFOC 3.1 3D 立体渲染视图",
      desc: "95.0 × 60.2 mm 紧凑 6 层高密度布局，大电流端子与信号排座分区隔离，双路逆变桥对称排布。",
      lightPlate: true,
    },
    "pcb-30": {
      src: "assets/cmfoc30-pcb-overview.webp",
      title: "CMFOC 3.0 裸板 Gerber 叠加斜俯视渲染",
      desc: "清晰呈现主控区、双路 DRV8300 + 12× DOD2606 功率桥、10 mΩ 分流电阻与母线滤波电容分区。",
      lightPlate: true,
    },
    "enclosure": {
      src: "assets/cmfoc30-enclosure.webp",
      title: "CMFOC 3 配套散热开槽外壳整机装配预览",
      desc: "专为功率 MOSFET 与大电解电容设计的对流开槽结构，兼顾接线便利性与机械防护。",
      lightPlate: true,
    },
    "real-bench": {
      src: "assets/cmfoc30-bench-real.webp",
      title: "CMFOC 3.0 双路无刷台架接线实物拍摄",
      desc: "DAPLink SWD + 1.5 Mbps 串口 + CANable + 双路 2208 电机与 AS5600 编码器真实联调平台。",
      lightPlate: false,
    },
  };

  const explorerViewport = document.getElementById("explorer-viewport");
  const explorerImg = document.getElementById("explorer-img");
  const explorerTitle = document.getElementById("explorer-title");
  const explorerDesc = document.getElementById("explorer-desc");
  const explorerZoomBtn = document.getElementById("explorer-zoom-btn");
  let currentGalleryKey = "front-pro";

  function selectGallery(key) {
    const item = GALLERY_DATA[key];
    if (!item) return;
    currentGalleryKey = key;
    explorerImg.src = item.src;
    explorerImg.alt = item.title;
    explorerTitle.textContent = item.title;
    explorerDesc.textContent = item.desc;
    explorerViewport.classList.toggle("light-plate", item.lightPlate);

    document.querySelectorAll("[data-gallery-key]").forEach((btn) => {
      const active = btn.getAttribute("data-gallery-key") === key;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  document.querySelectorAll("[data-gallery-key]").forEach((btn) => {
    btn.addEventListener("click", () => selectGallery(btn.getAttribute("data-gallery-key")));
  });

  /* ---------------- 2. Bench Validation Data Switcher ---------------- */
  const BENCH_DATA = {
    anticogging: {
      src: "assets/bench-anticogging.webp",
      title: "1–30 RPM 超低速与 256 点 ILC 抗齿槽",
      summary:
        "双路 DengFOC-2208 + AS5600 180° 错相独立闭环，采用临界阻尼 α-β Luenberger 观测器、20 kHz 角度外推与二轮迭代学习（ILC）齿槽转矩前馈，Bank 1 掉电持久保存。",
      metrics: [
        { k: "3 RPM 位置误差降幅", v: "-83.6%", cls: "emerald" },
        { k: "10 RPM 转速标准差降幅", v: "-70.8%", cls: "" },
        { k: "1 RPM 位置线性度 RMS", v: "0.11°", cls: "amber" },
        { k: "双轴抗齿槽标定耗时", v: "~12 s", cls: "" },
      ],
      highlights: [
        "M1 @ 3 RPM 转速标准差由 5.15 降至 1.77 RPM（峰峰 42.3 → 10.5）",
        "1 RPM 超低速下 0.11° RMS 逼近 12 位 AS5600 理论单步极限 (0.088°)",
        "256 点双向 LUT 存入 Bank 1 Flash，重新烧录固件后数据永久保留",
      ],
    },
    highpower: {
      src: "assets/bench-highpower-thermal.webp",
      title: "24 V 高速无感突破 9,732 rpm 与 4.5 A 热应力拷机",
      summary:
        "2-Substep 自适应增益 SMO 配合参考电流交叉解耦（±ω·L·i_ref）消除高速离散延迟正反馈；在 5,000 rpm 下注入 4.5 A 连续 / 4.95 A 峰值相电流做满额热应力测试。",
      metrics: [
        { k: "24 V 最高追踪转速", v: "9,732 rpm", cls: "" },
        { k: "电频率 / ISR 耗时", v: "1.14 kHz / 14.4 µs", cls: "emerald" },
        { k: "4.5 A 持续 14 s 温升", v: "+2.1 °C", cls: "amber" },
        { k: "瞬时峰值相电流", v: "4.95 A", cls: "" },
      ],
      highlights: [
        "参考电流前馈解耦彻底根治 5,300 rpm 附近交叉解耦失锁振荡",
        "M1 功率区 NTC1 仅由 25.2 °C 升至 27.3 °C，31.9 秒满额零故障",
        "20 kHz ISR 耗时仅 14.4 µs，PWM 寄存器写入余量充足",
      ],
    },
    propbkin: {
      src: "assets/bench-prop-bkin.webp",
      title: "24 V 带螺旋桨真实功率加载与硬件 BKIN 精密验证",
      summary:
        "SunnySky X2212-13 带桨阶梯加载测试，3,550 rpm 稳定输出 16.13 W 拷机 8 s 温升仅 +0.3 °C，并精准复现硬件比较器 DRIVER_BKIN 微秒级快断保护（两轮门限重复精度 0.09%）。",
      metrics: [
        { k: "稳态带桨拷机功率", v: "16.13 W", cls: "" },
        { k: "8 s 拷机功率区温升", v: "+0.3 °C", cls: "emerald" },
        { k: "BKIN 锁存重复精度", v: "4 mA (0.09%)", cls: "amber" },
        { k: "AS5600 独立校验读数", v: "135,474 次 0 错", cls: "" },
      ],
      highlights: [
        "带桨 I/f 起转与 SMO 切入一次成功，SMO 与 AS5600 测速误差 ≤ 2 rpm",
        "精准定位母线 OCP 开关尖峰机理，并在 CMFOC 3.1 中优化 6.47 A 保护链路",
        "硬件过压/过流比较器直连 TIMER0/7 BKIN，故障瞬间微秒级拉闸护板",
      ],
    },
    timing: {
      src: "assets/bench-timing-waveforms.webp",
      title: "20 kHz ADC 同步采样时序优化：Id / Iq 纹波直降 7 倍",
      summary:
        "四组严格对照实验：将双 ADC 同步采样点精准对齐 PWM 低侧导通干净窗口中心，采用前后半周期平均电压重构并移除低占空比过补死区前馈。",
      metrics: [
        { k: "优化前 Id/Iq 纹波", v: "400+ mA", cls: "amber" },
        { k: "优化后 Id/Iq 纹波", v: "50+ mA RMS", cls: "emerald" },
        { k: "纹波抑制倍率", v: "~7×", cls: "" },
        { k: "采样窗口对齐精度", v: "PWM 顶点 -1 µs", cls: "" },
      ],
      highlights: [
        "彻底消除低电流工况下死区前馈过补引发的 6 次谐波畸变",
        "20 kHz 电流环阶跃带宽实测达 231 Hz，波形干净利落",
        "180° 错相排布确保双路 ADC 采样与功率换流互不干扰",
      ],
    },
    noise: {
      src: "assets/bench-current-noise.webp",
      title: "4.0–4.5 mA RMS 采样底噪与 6 矢量静态激励诊断",
      summary:
        "受益于开尔文差分取样线与 AGND/PGND 分区单点汇合 Layout，桥臂关断状态下两路四通道相电流底噪仅 4.0–4.5 mA RMS，静态 +0.40 A 矢量重建与理论严丝合缝。",
      metrics: [
        { k: "四通道零电流底噪", v: "4.0–4.5 mA", cls: "emerald" },
        { k: "采样电阻与增益", v: "10 mΩ · 20 V/V", cls: "" },
        { k: "有效线性采样式程", v: "±7.75 A", cls: "" },
        { k: "第三相软件重构", v: "KCL 实时合成", cls: "amber" },
      ],
      highlights: [
        "1.65 V 精密偏置配合 INA181A1，动态范围与共模抑制表现优异",
        "内置 6 方向静态电流矢量自检，可秒级定位预驱连锡或采样通道异常",
        "实测高带宽与低底噪兼得，为超低速伺服和高速无感打牢模拟底座",
      ],
    },
  };

  const benchImg = document.getElementById("bench-img");
  const benchTitle = document.getElementById("bench-title");
  const benchSummary = document.getElementById("bench-summary");
  const benchMetrics = document.getElementById("bench-metrics");
  const benchHighlights = document.getElementById("bench-highlights");
  let currentBenchKey = "anticogging";

  function selectBench(key) {
    const item = BENCH_DATA[key];
    if (!item) return;
    currentBenchKey = key;
    benchImg.src = item.src;
    benchImg.alt = item.title;
    benchTitle.textContent = item.title;
    benchSummary.textContent = item.summary;

    benchMetrics.innerHTML = item.metrics
      .map(
        (m) =>
          `<div class="metric-box ${m.cls}"><div class="mk">${m.k}</div><div class="mv">${m.v}</div></div>`
      )
      .join("");

    benchHighlights.innerHTML = item.highlights.map((h) => `<li>${h}</li>`).join("");

    document.querySelectorAll("[data-bench-key]").forEach((btn) => {
      const active = btn.getAttribute("data-bench-key") === key;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  document.querySelectorAll("[data-bench-key]").forEach((btn) => {
    btn.addEventListener("click", () => selectBench(btn.getAttribute("data-bench-key")));
  });
  selectBench("anticogging");

  /* ---------------- 3. Quick-Start Code Tabs & Copy ---------------- */
  const CODE_SNIPPETS = {
    build: {
      raw: `# 1. 编译 CMFOC 3.0 或 CMFOC 3.1 固件（零警告 C11）
powershell -ExecutionPolicy Bypass -File .\\tools\\build.ps1 -Target CMFOC30_Release
powershell -ExecutionPolicy Bypass -File .\\tools\\build.ps1 -Target CMFOC31_Release

# 2. 通过 OpenOCD + DAPLink (CMSIS-DAP) 一键烧录
powershell -ExecutionPolicy Bypass -File .\\tools\\flash.ps1 -Target CMFOC30_Release`,
      html: `<span class="cm"># 1. 编译 CMFOC 3.0 或 CMFOC 3.1 固件（零警告 C11）</span>
<span class="kw">powershell</span> -ExecutionPolicy Bypass -File .\\tools\\build.ps1 -Target CMFOC30_Release
<span class="kw">powershell</span> -ExecutionPolicy Bypass -File .\\tools\\build.ps1 -Target CMFOC31_Release

<span class="cm"># 2. 通过 OpenOCD + DAPLink (CMSIS-DAP) 一键烧录</span>
<span class="kw">powershell</span> -ExecutionPolicy Bypass -File .\\tools\\flash.ps1 -Target CMFOC30_Release`,
    },
    studio: {
      raw: `# 1. 源码运行 CMFOC Studio（Python 3.12 + PySide6 + PyQtGraph）
powershell -ExecutionPolicy Bypass -File .\\host\\run_studio.ps1

# 2. 打包免安装 Windows 单文件可执行程序 (CMFOC_Studio_v1.0.0.exe)
powershell -ExecutionPolicy Bypass -File .\\tools\\package_studio.ps1`,
      html: `<span class="cm"># 1. 源码运行 CMFOC Studio（Python 3.12 + PySide6 + PyQtGraph）</span>
<span class="kw">powershell</span> -ExecutionPolicy Bypass -File .\\host\\run_studio.ps1

<span class="cm"># 2. 打包免安装 Windows 单文件可执行程序 (CMFOC_Studio_v1.0.0.exe)</span>
<span class="kw">powershell</span> -ExecutionPolicy Bypass -File .\\tools\\package_studio.ps1`,
    },
    verify: {
      raw: `# 1. 运行离线协议 / CRC16 / CAN / SMO 单元测试 (9/9 PASS)
.\\host\\.venv\\Scripts\\python.exe -m unittest discover -s tests -v

# 2. 运行实机台架闭环全链路验收 (1.5 Mbps UART + 1 Mbps CAN)
.\\host\\.venv\\Scripts\\python.exe .\\tools\\bench_verify.py --port COM10 --baud 1500000 --can-port COM13 --mode all`,
      html: `<span class="cm"># 1. 运行离线协议 / CRC16 / CAN / SMO 单元测试 (9/9 PASS)</span>
<span class="kw">.\\host\\.venv\\Scripts\\python.exe</span> -m unittest discover -s tests -v

<span class="cm"># 2. 运行实机台架闭环全链路验收 (1.5 Mbps UART + 1 Mbps CAN)</span>
<span class="kw">.\\host\\.venv\\Scripts\\python.exe</span> .\\tools\\bench_verify.py --port COM10 --baud 1500000 --can-port COM13 --mode all`,
    },
  };

  const terminalCode = document.getElementById("terminal-code");
  const copyCodeBtn = document.getElementById("copy-code-btn");
  let currentCodeKey = "build";

  function selectCodeTab(key) {
    const snippet = CODE_SNIPPETS[key];
    if (!snippet) return;
    currentCodeKey = key;
    terminalCode.innerHTML = snippet.html;
    document.querySelectorAll("[data-code-key]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-code-key") === key);
    });
  }

  document.querySelectorAll("[data-code-key]").forEach((btn) => {
    btn.addEventListener("click", () => selectCodeTab(btn.getAttribute("data-code-key")));
  });
  selectCodeTab("build");

  copyCodeBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(CODE_SNIPPETS[currentCodeKey].raw);
      copyCodeBtn.textContent = "已复制 ✓";
      setTimeout(() => (copyCodeBtn.textContent = "复制命令"), 1800);
    } catch {
      copyCodeBtn.textContent = "请手动复制";
    }
  });

  /* ---------------- 4. Zoomable Lightbox ---------------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxBody = document.getElementById("lightbox-body");
  const lbZoomToggle = document.getElementById("lb-zoom-toggle");
  const lbClose = document.getElementById("lb-close");
  let isZoomed = false;

  function setZoom(zoomed) {
    isZoomed = zoomed;
    lightboxBody.classList.toggle("zoomed", zoomed);
    if (zoomed && lightboxImg.naturalWidth) {
      lightboxImg.style.width = `${Math.max(lightboxImg.naturalWidth * 0.9, 1600)}px`;
      lbZoomToggle.textContent = "适应窗口";
    } else {
      lightboxImg.style.width = "";
      lbZoomToggle.textContent = "放大 200%";
    }
  }

  function openLightbox(src, title) {
    lightboxImg.src = src;
    lightboxImg.alt = title;
    lightboxTitle.textContent = title;
    setZoom(false);
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
    setZoom(false);
  }

  document.querySelectorAll("[data-lightbox-src]").forEach((el) => {
    el.addEventListener("click", () => {
      openLightbox(el.getAttribute("data-lightbox-src"), el.getAttribute("data-lightbox-title") || "高清预览");
    });
  });

  explorerImg.addEventListener("click", () => {
    const item = GALLERY_DATA[currentGalleryKey];
    openLightbox(item.src, item.title);
  });
  explorerZoomBtn.addEventListener("click", () => {
    const item = GALLERY_DATA[currentGalleryKey];
    openLightbox(item.src, item.title);
  });

  benchImg.addEventListener("click", () => {
    const item = BENCH_DATA[currentBenchKey];
    openLightbox(item.src, item.title);
  });

  lbZoomToggle.addEventListener("click", () => setZoom(!isZoomed));
  lightboxImg.addEventListener("click", () => setZoom(!isZoomed));
  lbClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target === lightboxBody) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
  });

  /* ---------------- 5. Copy Email ---------------- */
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyEmailToast = document.getElementById("copy-email-toast");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("sunjiyi666@foxmail.com");
        copyEmailToast.textContent = "已复制邮箱 sunjiyi666@foxmail.com";
        setTimeout(() => (copyEmailToast.textContent = ""), 2500);
      } catch {
        copyEmailToast.textContent = "邮箱：sunjiyi666@foxmail.com";
      }
    });
  }

  /* ---------------- 6. Mobile Nav & Scroll Reveal ---------------- */
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => obs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }
})();
