const projects = {
  stm32: {
    title: 'STM32 直流电机角度闭环控制',
    stack: 'C · STM32F103C8 · MPU6050 · Keil MDK',
    lead: '实机完成 −180° → +180° → −180° → 0° 的连续动作，4 个目标点的到位误差均在 ±2° 内。',
    notes: [
      '通过 UART 下发角度指令，读取 MPU6050 反馈并调节 PWM，实现双向转动与回零。',
      '结合串口日志和运行轨迹排查长行程停滞与回零偏差，并在实机上复验。',
    ],
    media: [
      // { type: 'image', src: 'media/stm32/test.jpg', caption: '串口验收记录' },
      // { type: 'video', src: 'media/stm32/demo.mp4', caption: '双向转动与回零演示' },
    ],
  },
  esp32: {
    title: 'ESP32-C3 双轮智能小车',
    stack: 'ESP32-C3 · 双电机驱动 · I²C OLED · I²S 音频 · DeepSeek',
    lead: '接入 DeepSeek 大模型，实测语音对话及语音控制前进、后退和转向。',
    notes: [
      '按清单采购器件，完成车架和双电机装配、供电布线、外设焊接与固件烧录。',
      '排查 OLED 黑屏时测量 3.3 V 供电并扫描 I²C 地址，清除连锡后恢复显示。',
    ],
    media: [
      // { type: 'image', src: 'media/esp32/car.jpg', caption: '小车整机成品' },
      // { type: 'video', src: 'media/esp32/demo.mp4', caption: '语音控制演示' },
    ],
  },
  suiji: {
    title: '随记 Android 记账应用',
    stack: 'Kotlin · Jetpack Compose · Room · ML Kit',
    lead: '真机验证 3 条微信历史支付凭证，商家与金额识别正确，重复打开未生成重复账单。',
    notes: [
      '结合 Android 无障碍服务与端侧 OCR 提取凭证中的商家和金额。',
      '将识别结果通过 Room 写入待确认列表，供用户核对后入账。',
    ],
  },
  codex: {
    title: 'Codex Token 用量统计工具',
    stack: 'Python · JavaScript · GitHub Pages',
    lead: '发布本机 Codex 用量看板，支持按日、按周和累计查看。',
    notes: [
      'Python 服务从本机会话日志提取 Token 计数，为网页提供统计接口。',
      '网页支持手动记录与备份导入导出。统计范围为工具读到的本机记录。',
    ],
  },
};
