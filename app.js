/* CMFOC 3.1 Flagship Showcase v2.0 — Interactive Switchers, Zoom Lightbox & Clipboard */

(() => {
  "use strict";

  /* ---------------- 1. Simulink XCP V1.7 Switcher ---------------- */
  const XCP_VIEWS = {
    abz1k: {
      src: "assets/xcp-abz-1khz.webp",
      title: "6 Mbaud · 1000 Hz 实测相电流，采样密度翻倍",
      desc: "V1.7 升级至 CH343 6 Mbaud 与 192 MHz 主频，26 路监控通道按 1 kHz 实时上传，60 Hz 电周期内捕捉 16.7 点清晰正弦电流。",
    },
    dyno1200: {
      src: "assets/xcp-dyno-1200rpm.webp",
      title: "1200 rpm · M2 分级 1 A / 2 A 主动对拖实测",
      desc: "双台 Kinco 200 W 刚性联轴对拖：2 A 制动档下稳态 1200.01 rpm，瞬态加载跌落 1184.48 rpm 即刻拉回，卸载平稳收敛。",
    },
    panel: {
      src: "assets/xcp-panel.webp",
      title: "单 SLX 外部模式控制面板（一屏切换仿真与真机）",
      desc: "打开 CM31_M1_XCP.slx 即可在离线仿真、虚拟对象与实机对拖之间一键切换，实时回读转速、ABZ 计数、dq 电流与母线电压。",
    },
    foc: {
      src: "assets/xcp-foc-model.webp",
      title: "模型底层 20 kHz 双环 FOC 架构（所见即所烧）",
      desc: "清晰的 Clarke → Park → 速度/电流双 PI → 逆 Park → SVPWM 分层中文注释框图，修改算法后一键生成双轴 C 代码。",
    },
    smo1k: {
      src: "assets/xcp-smo-1khz.webp",
      title: "SMO 无感控制独立主线 · 6 Mbaud 1000 Hz 实测",
      desc: "同步提供 M1 强拖启动与 SMO 无感例程，实测 1200 rpm / 2 A 对拖负载下 1 kHz 实测相电流干净光滑。",
    },
  };

  const xcpImg = document.getElementById("xcp-img");
  const xcpTitle = document.getElementById("xcp-title");
  const xcpDesc = document.getElementById("xcp-desc");
  let curXcp = "abz1k";

  function setXcp(key) {
    const d = XCP_VIEWS[key];
    if (!d) return;
    curXcp = key;
    xcpImg.src = d.src;
    xcpImg.alt = d.title;
    xcpTitle.textContent = d.title;
    xcpDesc.textContent = d.desc;
    document.querySelectorAll("[data-xcp]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-xcp") === key);
    });
  }
  document.querySelectorAll("[data-xcp]").forEach((b) => {
    b.addEventListener("click", () => setXcp(b.getAttribute("data-xcp")));
  });

  /* ---------------- 2. RIGOL Oscilloscope & Bench Proof ---------------- */
  const PROOF_VIEWS = {
    "rigol-dt": {
      src: "assets/rigol-deadtime-150ns.webp",
      light: false,
      title: "RIGOL 实测 · 150 ns 精准死区零共通",
      desc: "625 MSa/s 抓取下管关断至上管开通瞬态，上升时间仅 10.0 ns，死区窗口干净清晰，杜绝上下桥臂直通风险。",
      metrics: [
        { k: "上管驱动上升时间", v: "10.0 ns", cls: "em" },
        { k: "硬件死区实测", v: "150 ns", cls: "" },
        { k: "在线可调死区范围", v: "100–1500 ns", cls: "am" },
      ],
    },
    "rigol-vgs": {
      src: "assets/rigol-vgs-floating.webp",
      light: false,
      title: "RIGOL 实测 · 高侧浮地 Vgs 差分波形",
      desc: "通过 Math1 (CH1-CH2) 实时还原高侧自举栅源电压 Vgs，关断果断干净，驱动幅值稳定在 15.08 V，零米勒误导通。",
      metrics: [
        { k: "高侧驱动幅值", v: "15.08 V", cls: "em" },
        { k: "关断底端电压", v: "-0.62 V", cls: "" },
        { k: "采样速率", v: "1 GSa/s", cls: "am" },
      ],
    },
    "rigol-pwm": {
      src: "assets/rigol-pwm-overview.webp",
      light: false,
      title: "RIGOL 实测 · 20 kHz 互补 PWM 全景",
      desc: "上下桥臂严格居中互补对称，母线 24 V 下稳态高电平干净利落，支持运行期在线平滑切换 10–30 kHz 载波频率。",
      metrics: [
        { k: "双轴错相相位", v: "180°", cls: "em" },
        { k: "载波在线调节", v: "10–30 kHz", cls: "" },
        { k: "200 MHz 峰值 ISR", v: "8.9 µs", cls: "am" },
      ],
    },
    anticog: {
      src: "assets/bench-anticogging.webp",
      light: true,
      title: "1–30 RPM 超低速 · 256 点 ILC 抗齿槽实测",
      desc: "双路 180° 错相独立闭环 + 二轮迭代学习（ILC）齿槽转矩前馈，Bank 1 掉电保存，1 RPM 位置线性度逼近 12 位编码器物理极限。",
      metrics: [
        { k: "3 RPM 位置误差降幅", v: "-83.6%", cls: "em" },
        { k: "10 RPM 转速波动降幅", v: "-70.8%", cls: "" },
        { k: "1 RPM 线性度 RMS", v: "0.11°", cls: "am" },
      ],
    },
    thermal: {
      src: "assets/bench-highpower-thermal.webp",
      light: true,
      title: "24 V 高速 9,732 rpm 与 4.5 A 满额热应力",
      desc: "参考电流前馈解耦突破近万转无感闭环；5,000 rpm 下持续注入 4.5 A / 4.95 A 峰值相电流 14 秒，功率区温升仅 +2.1 °C。",
      metrics: [
        { k: "24 V 无感追踪转速", v: "9,732 rpm", cls: "" },
        { k: "4.5 A 持续 14 s 温升", v: "+2.1 °C", cls: "em" },
        { k: "瞬时峰值相电流", v: "4.95 A", cls: "am" },
      ],
    },
    timing: {
      src: "assets/bench-timing-waveforms.webp",
      light: true,
      title: "20 kHz ADC 同步采样优化 · 电流纹波直降 7 倍",
      desc: "双 ADC 同步采样对齐低侧导通静默窗口中心 + 前后半周期平均电压重构，Id/Iq 纹波由 400+ mA 断崖式压降至 50 mA RMS。",
      metrics: [
        { k: "Id / Iq 纹波抑制", v: "7× 降噪", cls: "em" },
        { k: "桥关断零电流底噪", v: "4.0 mA", cls: "" },
        { k: "电流环阶跃带宽", v: "231 Hz", cls: "am" },
      ],
    },
  };

  const proofStage = document.getElementById("proof-stage");
  const proofImg = document.getElementById("proof-img");
  const proofTitle = document.getElementById("proof-title");
  const proofDesc = document.getElementById("proof-desc");
  const proofMetrics = document.getElementById("proof-metrics");
  const proofZoomBtn = document.getElementById("proof-zoom-btn");
  let curProof = "rigol-dt";

  function setProof(key) {
    const d = PROOF_VIEWS[key];
    if (!d) return;
    curProof = key;
    proofImg.src = d.src;
    proofImg.alt = d.title;
    proofStage.classList.toggle("light", d.light);
    proofTitle.textContent = d.title;
    proofDesc.textContent = d.desc;
    proofMetrics.innerHTML = d.metrics
      .map((m) => `<div class="big-metric ${m.cls}"><span class="mk">${m.k}</span><span class="mv">${m.v}</span></div>`)
      .join("");
    document.querySelectorAll("[data-proof]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-proof") === key);
    });
  }
  document.querySelectorAll("[data-proof]").forEach((b) => {
    b.addEventListener("click", () => setProof(b.getAttribute("data-proof")));
  });
  setProof("rigol-dt");

  /* ---------------- 3. Hardware Gallery Switcher ---------------- */
  const HW_VIEWS = {
    "pin-front": {
      src: "assets/cmfoc31-pinout-front-pro.webp",
      light: false,
      caption: "⤢ CMFOC 3.1 正面引脚产品图 · 点击 200% 缩放",
      title: "CMFOC 3.1 正面完整引脚定义图（J1–J33 · 6 层沉金板）",
    },
    "pin-back": {
      src: "assets/cmfoc31-pinout-back.webp",
      light: true,
      caption: "⤢ CMFOC 3.1 背面镜像引脚图 · 点击 200% 缩放",
      title: "CMFOC 3.1 背面水平翻转镜像引脚与关键器件图",
    },
    "real-front": {
      src: "assets/cmfoc-real-front.webp",
      light: false,
      caption: "⤢ 实拍绿油沉金正面工艺 · 点击放大",
      title: "CMFOC 驱动板正面实拍细节",
    },
    "real-back": {
      src: "assets/cmfoc-real-back.webp",
      light: false,
      caption: "⤢ 实拍背面紧凑布局与丝印 · 点击放大",
      title: "CMFOC 驱动板背面实拍细节",
    },
    "enclosure-31": {
      src: "assets/cmfoc31-r02-exploded.webp",
      light: true,
      caption: "⤢ CMFOC 3.1 专属散热外壳 R02 爆炸视图",
      title: "CMFOC 3.1 专属开槽散热外壳 R02 爆炸结构预览",
    },
    "enclosure-r01": {
      src: "assets/cmfoc-enclosure-exploded.webp",
      light: true,
      caption: "⤢ 散热开槽外壳整机装配爆炸渲染",
      title: "CMFOC 3 配套散热外壳整机装配爆炸图",
    },
  };

  const hwStage = document.getElementById("hw-stage");
  const hwImg = document.getElementById("hw-img");
  const hwCaption = document.getElementById("hw-caption");
  let curHw = "pin-front";

  function setHw(key) {
    const d = HW_VIEWS[key];
    if (!d) return;
    curHw = key;
    hwImg.src = d.src;
    hwImg.alt = d.title;
    hwStage.classList.toggle("light", d.light);
    hwCaption.textContent = d.caption;
    document.querySelectorAll("[data-hw]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-hw") === key);
    });
  }
  document.querySelectorAll("[data-hw]").forEach((b) => {
    b.addEventListener("click", () => setHw(b.getAttribute("data-hw")));
  });

  /* ---------------- 4. CLI Quick-Start Switcher (Inside Drawer) ---------------- */
  const CMDS = {
    fw: `# 编译 CMFOC 3.1 (200 MHz / v1.4 高功率模式 / 零警告 C11)
powershell -ExecutionPolicy Bypass -File .\\tools\\build.ps1 -Target CMFOC31_Release

# 通过 DAPLink (CMSIS-DAP) 一键烧录
powershell -ExecutionPolicy Bypass -File .\\tools\\flash.ps1 -Target CMFOC31_Release`,
    studio: `# 源码运行 CMFOC Studio v1.4.0 (GPU 60 FPS + 1000 Hz 示波)
powershell -ExecutionPolicy Bypass -File .\\host\\run_studio.ps1

# 打包免安装单文件 Windows 可执行程序
powershell -ExecutionPolicy Bypass -File .\\tools\\package_studio.ps1`,
    xcp: `% MATLAB R2024b — 无需接板即可运行离线闭环检查
addpath('models')
validate_normal(600)
open_system('CM31_M1_XCP')
cm31_mode('normal')`,
  };

  const cmdPre = document.getElementById("cmd-pre");
  const copyCmdBtn = document.getElementById("copy-cmd-btn");
  let curCmd = "fw";

  function setCmd(key) {
    if (!CMDS[key]) return;
    curCmd = key;
    cmdPre.textContent = CMDS[key];
    document.querySelectorAll("[data-cmd]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-cmd") === key);
    });
  }
  document.querySelectorAll("[data-cmd]").forEach((b) => {
    b.addEventListener("click", () => setCmd(b.getAttribute("data-cmd")));
  });
  setCmd("fw");

  copyCmdBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(CMDS[curCmd]);
      copyCmdBtn.textContent = "已复制 ✓";
      setTimeout(() => (copyCmdBtn.textContent = "复制命令"), 1800);
    } catch {
      copyCmdBtn.textContent = "请手动复制";
    }
  });

  /* ---------------- 5. Full-Screen 200% Zoomable Lightbox ---------------- */
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbTitle = document.getElementById("lb-title");
  const lbStage = document.getElementById("lb-stage");
  const lbZoom = document.getElementById("lb-zoom");
  const lbClose = document.getElementById("lb-close");
  let zoomed = false;

  function setZoom(z) {
    zoomed = z;
    lbStage.classList.toggle("zoomed", z);
    if (z && lbImg.naturalWidth) {
      lbImg.style.width = `${Math.max(lbImg.naturalWidth * 1.15, 1800)}px`;
      lbZoom.textContent = "适应窗口";
    } else {
      lbImg.style.width = "";
      lbZoom.textContent = "放大 200%";
    }
  }

  function openLightbox(src, title) {
    lbImg.src = src;
    lbImg.alt = title;
    lbTitle.textContent = title;
    setZoom(false);
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lb.classList.remove("open");
    document.body.style.overflow = "";
    setZoom(false);
  }

  document.querySelectorAll("[data-lightbox-src]").forEach((el) => {
    el.addEventListener("click", () => {
      openLightbox(el.getAttribute("data-lightbox-src"), el.getAttribute("data-lightbox-title") || "高清预览");
    });
  });

  xcpImg.addEventListener("click", () => openLightbox(XCP_VIEWS[curXcp].src, XCP_VIEWS[curXcp].title));
  proofImg.addEventListener("click", () => openLightbox(PROOF_VIEWS[curProof].src, PROOF_VIEWS[curProof].title));
  proofZoomBtn.addEventListener("click", () => openLightbox(PROOF_VIEWS[curProof].src, PROOF_VIEWS[curProof].title));
  hwImg.addEventListener("click", () => openLightbox(HW_VIEWS[curHw].src, HW_VIEWS[curHw].title));

  lbZoom.addEventListener("click", () => setZoom(!zoomed));
  lbImg.addEventListener("click", () => setZoom(!zoomed));
  lbClose.addEventListener("click", closeLightbox);
  lb.addEventListener("click", (e) => {
    if (e.target === lb || e.target === lbStage) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lb.classList.contains("open")) closeLightbox();
  });

  /* ---------------- 6. Copy Email & Mobile Nav & Scroll Reveal ---------------- */
  const copyMailBtn = document.getElementById("copy-mail-btn");
  const copyMailToast = document.getElementById("copy-mail-toast");
  if (copyMailBtn) {
    copyMailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("sunjiyi666@foxmail.com");
        copyMailToast.textContent = "已复制邮箱 sunjiyi666@foxmail.com";
        setTimeout(() => (copyMailToast.textContent = ""), 2500);
      } catch {
        copyMailToast.textContent = "邮箱：sunjiyi666@foxmail.com";
      }
    });
  }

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

  const reveals = document.querySelectorAll(".reveal");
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
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }
})();
