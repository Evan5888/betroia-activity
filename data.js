/* Betroia 活动站点数据。日常更新只需要改这个文件，详见 README.md。
   每个活动的 cfg（活动ID）与 ledger（账变ID）写法见 README「活动ID 与 账变ID」。
   activities：活动（长期 long / 限时 limited / 已下线 ended）；log：变更记录（只记录后台现有活动的改动，不记录活动汇总网站本身的改动）（任意顺序，页面按时间新→旧排序）。 */
window.BETROIA_DATA = {
 "site": {
  "title": "Betroia活动汇总",
  "subtitle": "现行活动的核心数值、打码与档位明细，以及按时间排列的变更记录。",
  "updated": "2026-12-25"
 },
 "statuses": [
  {
   "id": "long",
   "name": "长期活动",
   "lead": "长期开放、没有设定结束时间的活动。"
  },
  {
   "id": "limited",
   "name": "限时活动",
   "lead": "有明确起止时间或不定时举办的活动。"
  },
  {
   "id": "upcoming",
   "name": "待上线活动",
   "lead": "已确定方案、尚未上线的活动。"
  },
  {
   "id": "ended",
   "name": "已下线活动",
   "lead": "已关闭的活动，保留当时的配置供查阅。"
  }
 ],
 "cats": [
  "新人活动",
  "日常活动",
  "节日活动",
  "VIP专属",
  "代理推广",
  "体育活动",
  "社媒活动",
  "竞标赛"
 ],
 "itemIds": {
  "wheel": {
   "Lucky · VIP2": {
    "cell": {
     "Giros gratis $0.5*5": "71876",
     "Evento Gacha*1": "71899",
     "Depósito +10%": "72415",
     "Apuestas Deportivas $5": "72220"
    }
   },
   "Super · VIP8": {
    "cell": {
     "Giros gratis $1*5": "71879",
     "Evento Gacha*1": "71899",
     "Depósito +10%": "72416",
     "Apuestas Deportivas $10": "72221"
    }
   },
   "Mega · VIP11": {
    "cell": {
     "Giros gratis $2*10": "71883",
     "Evento Gacha*1": "71899",
     "Depósito +15%": "72417",
     "Apuestas Deportivas $20": "72222"
    }
   },
   "转盘充值道具": {
    "row": {
     "Lucky": {
      "Depósito +10%": "72415"
     },
     "Super": {
      "Depósito +10%": "72416"
     },
     "Mega": {
      "Depósito +15%": "72417"
     }
    }
   }
  },
  "signin7": {
   "每日奖励": {
    "row": {
     "1": {
      "Free Spins $0.5×5": "71843",
      "Gacha ×1": "71857",
      "Lucky Wheel ×1": "71885",
      "Deposit +20%": "71871"
     },
     "2": {
      "Free Spins $0.5×5": "71844",
      "Gacha ×1": "71857",
      "Deposit +20%": "71871",
      "$5 Free Sports Bet": "72231"
     },
     "3": {
      "Free Spins $0.5×5": "72302",
      "Gacha ×1": "71857",
      "Lucky Wheel ×1": "71885",
      "Deposit +20%": "71871"
     },
     "4": {
      "Free Spins $0.5×5": "72305",
      "Gacha ×1": "71857",
      "Lucky Wheel ×1": "71885",
      "$20 Free Sports Bet": "72307"
     },
     "5": {
      "Free Spins $0.5×5": "72306",
      "Gacha ×1": "71857",
      "50 VIP Points": "71856",
      "Deposit +20%": "71871"
     },
     "6": {
      "Free Spins $0.5×5": "72308",
      "Gacha ×1": "71857",
      "Lucky Wheel ×1": "71885",
      "$20 Free Sports Bet": "72307"
     },
     "7": {
      "Free Spins $0.6×10": "72309",
      "Gacha ×2": "71858",
      "Deposit +25%": "72310",
      "$20 Free Sports Bet": "72307"
     }
    }
   }
  },
  "cycle7": {
   "": {
    "row": {
     "1": {
      "免费旋转0.5 × 5": "72363"
     },
     "2": {
      "免费旋转0.5 × 5": "72363"
     },
     "3": {
      "免费旋转0.5 × 5": "72363"
     },
     "4": {
      "免费旋转0.5 × 5": "72363"
     },
     "5": {
      "免费旋转0.5 × 5": "72363"
     },
     "6": {
      "免费旋转0.5 × 5": "72363"
     },
     "7": {
      "免费旋转0.5 × 5": "72363"
     }
    }
   }
  },
  "flipcard": {
   "每张卡的概率": {
    "cell": {
     "35%（50 VIP Points）": "71856"
    }
   }
  },
  "gacha": {
   "单次扭蛋奖励权重": {
    "cell": {
     "Lucky Wheel × 1 道具": "71885"
    }
   }
  },
  "smboost": {
   "道具": {
    "cell": {
     "Free spin $0.5*37": "72061",
     "1*37Free Spins": "72012"
    }
   }
  },
  "smtg": {
   "道具": {
    "cell": {
     "Free spins1*20": "72172"
    }
   }
  }
 },
 "activities": [
  {
   "id": "app",
   "name": "APP下载登录奖励",
   "status": "long",
   "cfg": [
    {
     "label": "系统活动配置 · 活动ID 26",
     "id": "26",
     "rec": "6a3e58704bcbe8a4a2f6ab3c"
    }
   ],
   "ledger": [
    {
     "id": "76",
     "label": ""
    }
   ],
   "cat": "新人活动",
   "sub": "充值用户可领取",
   "period": "长期",
   "summary": "充值用户可领取 5 MXN 现金",
   "wager": "1 倍",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "5",
     "l": "奖励金额（MXN）"
    },
    {
     "v": "1 倍",
     "l": "打码"
    },
    {
     "v": "每次充值",
     "l": "弹窗触发时机"
    }
   ],
   "props": [
    [
     "领取限制",
     "充值用户可领取"
    ],
    [
     "同 IP 参与数量限制",
     "1"
    ],
    [
     "可领取端",
     "iOS、Android"
    ]
   ],
   "blocks": [],
   "exposure": [
    {
     "type": "侧边栏",
     "place": "侧边栏下载 APP",
     "g": "侧边栏",
     "thumb": "assets/banners/side_dl-es.webp"
    },
    {
     "type": "侧边栏",
     "place": "体育侧边栏下载 APP",
     "g": "侧边栏",
     "thumb": "assets/banners/sportside_dl-es.webp"
    },
    {
     "type": "主题页",
     "place": "新人活动集中展示页",
     "g": "主题页",
     "thumb": "assets/banners/theme_newbie-es.webp"
    },
    {
     "type": "弹窗",
     "place": "新人福利弹窗",
     "g": "弹窗",
     "thumb": "assets/banners/pop_newbie_nologin-es.webp"
    },
    {
     "type": "弹窗",
     "place": "新用户活动聚合页弹窗",
     "g": "弹窗",
     "thumb": "assets/banners/pop_agg_login-es.webp"
    }
   ],
   "bannerPoint": [
    "下载 APP 并登录领 5 MXN"
   ]
  },
  {
   "id": "firstdep",
   "name": "新首充活动",
   "status": "long",
   "cfg": [
    {
     "label": "系统活动配置 · 活动ID 13",
     "id": "13",
     "rec": "6a3e58704bcbe8a4a2f6ab33"
    },
    {
     "label": "线下活动",
     "id": "6ab50175b8c63266ea9b264f"
    }
   ],
   "ledger": [
    {
     "id": "12",
     "label": ""
    }
   ],
   "cat": "新人活动",
   "sub": "注册 48 小时内的新用户",
   "period": "长期（注册 48 小时内）",
   "summary": "首存 100–10,000 MXN，奖励 10%–50%，共 7 档",
   "wager": "20–30 倍（按档位）",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "100",
     "l": "最低首存（MXN）"
    },
    {
     "v": "10%–50%",
     "l": "奖励比例"
    },
    {
     "v": "20–30 倍",
     "l": "打码",
     "d": "按档位设置"
    },
    {
     "v": "48 小时",
     "l": "活动限时"
    }
   ],
   "props": [
    [
     "参加对象",
     "新注册用户，首次存款"
    ],
    [
     "奖励",
     "按首存金额落档，比例与上限见下表（上限 20–5,000 MXN）"
    ],
    [
     "终端限制",
     "只限原生包（安卓、iOS）可领取"
    ],
    [
     "设备限制",
     "每个设备号只可领取一次，注册设备号和登录设备号都会计算"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "cols": [
       "充值金额（MXN）",
       "奖励百分比",
       "奖励上限（MXN）",
       "奖励打码倍数"
      ],
      "rows": [
       [
        "100",
        "10%",
        "20",
        "20"
       ],
       [
        "300",
        "15%",
        "75",
        "20"
       ],
       [
        "500",
        "20%",
        "200",
        "20"
       ],
       [
        "1000",
        "25%",
        "500",
        "25"
       ],
       [
        "2000",
        "30%",
        "600",
        "25"
       ],
       [
        "5000",
        "40%",
        "2000",
        "30"
       ],
       [
        "10000",
        "50%",
        "5000",
        "30"
       ]
      ],
      "caption": "首存档位"
     }
    ]
   ],
   "exposure": [
    {
     "type": "首页轮播",
     "place": "Casino首页·非默认 排序1",
     "g": "Casino",
     "thumb": "assets/banners/b_4_1-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "iOS 首页 排序3",
     "g": "iOS",
     "thumb": "assets/banners/b_5_3-es-1211.webp"
    },
    {
     "type": "首页轮播",
     "place": "iOS Casino 排序2",
     "g": "iOS",
     "thumb": "assets/banners/b_6_2-es-1211.webp"
    },
    {
     "type": "首页轮播",
     "place": "Casino首页 排序7",
     "g": "Casino",
     "thumb": "assets/banners/c_cas_7-es.webp"
    },
    {
     "type": "活动页",
     "place": "线下活动列表 排序4",
     "g": "线下活动列表",
     "thumb": "assets/banners/off-firstdep-es.webp"
    },
    {
     "type": "弹窗",
     "place": "首次充值活动弹窗",
     "g": "弹窗",
     "thumb": "assets/banners/pop_firstdep_L0-es.webp"
    },
    {
     "type": "图片资源",
     "place": "注册页图",
     "g": "注册登录",
     "thumb": "assets/banners/res_register-es.webp"
    },
    {
     "type": "图片资源",
     "place": "注册页浮标 / 未登录浮标",
     "g": "浮标",
     "thumb": "assets/banners/res_float-es.webp"
    },
    {
     "type": "图片资源",
     "place": "未登录首页浮标",
     "g": "浮标",
     "thumb": "assets/banners/res_homefloat-es.webp"
    },
    {
     "type": "弹窗",
     "place": "已登录弹窗·[13]首次充值活动",
     "g": "弹窗",
     "thumb": "assets/banners/pop_firstdep_act-es.webp"
    },
    {
     "type": "主题页",
     "place": "新人活动集中展示页",
     "g": "主题页",
     "thumb": "assets/banners/theme_newbie-es.webp"
    }
   ],
   "bannerPoint": [
    "首存 100–10,000 MXN，奖励 10%–50%（注册 48 小时内）"
   ]
  },
  {
   "id": "signin7",
   "name": "新人七日签到",
   "status": "long",
   "cfg": [
    {
     "label": "系统活动配置 · 活动ID 47",
     "id": "47",
     "rec": "6a3e58704bcbe8a4a2f6ab47"
    },
    {
     "label": "线下活动",
     "id": "6a4661e3dc6ea42935ddee33"
    }
   ],
   "ledger": [
    {
     "id": "72",
     "label": ""
    }
   ],
   "cat": "新人活动",
   "sub": "新用户前 7 天",
   "period": "长期（新人前 7 天）",
   "summary": "每日投注流水 10 MXN，第 1/3/5/7 天需充值 10 MXN",
   "wager": "1 倍",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "7 天",
     "l": "签到周期"
    },
    {
     "v": "10",
     "l": "每日投注流水（MXN）"
    },
    {
     "v": "10",
     "l": "第 1/3/5/7 天充值要求（MXN）"
    },
    {
     "v": "1 倍",
     "l": "打码"
    }
   ],
   "props": [
    [
     "参加对象",
     "新用户，前 7 天"
    ],
    [
     "固定面值合计",
     "86.00 MXN（免费旋转 21.00 + 体育免费投注券 65.00；另含扭蛋 ×8、幸运转盘 ×4、VIP 积分 50）"
    ],
    [
     "存送券最高限额",
     "750.00 MXN（71871 Deposit +20% ×4 张 + 72310 Deposit +25% ×1 张，均满 100 可用、单张上限 150、15 倍打码、领取后 24 小时有效）"
    ],
    [
     "含存送券上限合计",
     "836.00 MXN（不含扭蛋、幸运转盘与 VIP 积分）"
    ],
    [
     "后台奖励总价值字段",
     "777.00 MXN（展示值，非各项加总）"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "cols": [
       "签到天数",
       "今日投注流水（MXN）",
       "今日充值要求（MXN）",
       "奖励"
      ],
      "rows": [
       [
        "1",
        "10",
        "10",
        "Free Spins $0.5×5 · Gacha ×1 · Lucky Wheel ×1 · Deposit +20%"
       ],
       [
        "2",
        "10",
        "0",
        "Free Spins $0.5×5 · Gacha ×1 · Deposit +20% · $5 Free Sports Bet"
       ],
       [
        "3",
        "10",
        "10",
        "Free Spins $0.5×5 · Gacha ×1 · Lucky Wheel ×1 · Deposit +20%"
       ],
       [
        "4",
        "10",
        "0",
        "Free Spins $0.5×5 · Gacha ×1 · Lucky Wheel ×1 · $20 Free Sports Bet"
       ],
       [
        "5",
        "10",
        "10",
        "Free Spins $0.5×5 · Gacha ×1 · 50 VIP Points · Deposit +20%"
       ],
       [
        "6",
        "10",
        "0",
        "Free Spins $0.5×5 · Gacha ×1 · Lucky Wheel ×1 · $20 Free Sports Bet"
       ],
       [
        "7",
        "10",
        "10",
        "Free Spins $0.6×10 · Gacha ×2 · Deposit +25% · $20 Free Sports Bet"
       ]
      ],
      "caption": "每日奖励"
     }
    ]
   ],
   "exposure": [
    {
     "type": "首页轮播",
     "place": "首页 排序7",
     "g": "首页",
     "thumb": "assets/banners/b_0_6-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "休闲首页 排序5",
     "g": "休闲",
     "thumb": "assets/banners/b_2_5-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "真人首页 排序5",
     "g": "真人",
     "thumb": "assets/banners/b_3_5-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "iOS 首页 排序4",
     "g": "iOS",
     "thumb": "assets/banners/b_5_4-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "iOS Casino 排序3",
     "g": "iOS",
     "thumb": "assets/banners/b_6_3-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "Casino首页 排序8",
     "g": "Casino",
     "thumb": "assets/banners/c_cas_8-es.webp"
    },
    {
     "type": "活动页",
     "place": "线下活动列表 排序5",
     "g": "线下活动列表",
     "thumb": "assets/banners/off-signin7-es.webp"
    },
    {
     "type": "主题页",
     "place": "新人活动集中展示页",
     "g": "主题页",
     "thumb": "assets/banners/theme_newbie-es.webp"
    },
    {
     "type": "弹窗",
     "place": "新人福利弹窗",
     "g": "弹窗",
     "thumb": "assets/banners/pop_newbie_nologin-es.webp"
    },
    {
     "type": "弹窗",
     "place": "新用户活动聚合页弹窗",
     "g": "弹窗",
     "thumb": "assets/banners/pop_agg_login-es.webp"
    }
   ],
   "bannerPoint": [
    "新人前 7 天每日签到领奖"
   ]
  },
  {
   "id": "signin7v2",
   "name": "新版新人七日签到",
   "status": "upcoming",
   "cfg": [],
   "ledger": [],
   "cat": "新人活动",
   "sub": "方案 B · 每日 4 任务 + 终极大奖，共 29 个任务 · 待功能迭代完成后上线",
   "period": "长期（新人前 7 天，待上线）",
   "summary": "首充后开启，每日 4 个任务（完成任意 6 天可领终极大奖现金 100 MXN，留 1 天容错）；单人满领上限 1,016 MXN（不含扭蛋与幸运转盘）",
   "wager": "1–20 倍",
   "wagerType": "分项打码",
   "facts": [
    {
     "v": "29 个",
     "l": "任务总数",
     "d": "每日 4 个 + 终极大奖"
    },
    {
     "v": "1,016",
     "l": "满领上限（MXN）",
     "d": "不含扭蛋与幸运转盘"
    },
    {
     "v": "100",
     "l": "终极大奖（MXN）",
     "d": "完成任意 6 天可领"
    },
    {
     "v": "24 小时",
     "l": "道具有效期",
     "d": "全部为专属道具"
    }
   ],
   "props": [
    [
     "参加对象",
     "新用户（首充后开启，共 7 天周期）"
    ],
    [
     "活动结构",
     "每日 4 个任务，完成任意 6 天可领终极大奖现金 100 MXN（留 1 天容错），共 29 个任务"
    ],
    [
     "满领上限拆解",
     "1,016.00 MXN = 固定面值 116.00（免费旋转 33.00 + 现金道具 53.00 + 体育免费投注券 30.00）+ 终极大奖 100.00 + 存送券最高限额 800.00（不含扭蛋与幸运转盘）"
    ],
    [
     "其他道具次数",
     "扭蛋共 10 次（D2/D3/D4 投注次数、D5/D6 登录，各 ×2）；幸运转盘共 3 次（D1 投注次数、D4 登录、D7 投注金额，各 ×1，需升至 V2 才可转动）"
    ],
    [
     "确认打码倍数",
     "存送券 20 倍；免费旋转 5 倍；每日任务现金道具（$5/$8/$10/$15）5 倍；终极大奖现金道具（$100）8 倍；体育免费投注券（$10/$20）1 倍"
    ],
    [
     "道具适用范围",
     "存送券限休闲、体育、老虎机、自研；免费旋转为 PP 模板四款游戏（Gates of Olympus、Sweet Bonanza、Sugar Rush、Gates of Olympus Xmas 1000）；现金道具限休闲、老虎机、自研；体育免费投注券仅限体育；全部专属道具，不与其他活动共用，领取后 24 小时有效"
    ],
    [
     "上线前待核对",
     "每日刷新时间（待确认 0 时或 06:00）、前台移除道具数量角标后扭蛋 ×2 的英/西语自定义名称展示"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "caption": "方案 B 逐日任务与奖励配置（29 个任务）",
      "cols": [
       "天数",
       "任务条件",
       "奖励道具",
       "面值上限（MXN）",
       "当日合计（MXN）"
      ],
      "rows": [
       [
        "D1",
        "用户登录 1/1",
        "免费旋转 0.6×5",
        "3",
        "158"
       ],
       [
        "D1",
        "累计存款次数 ≥ 2",
        "现金道具 5",
        "5",
        "—"
       ],
       [
        "D1",
        "累计日投注 ≥ 10",
        "存送券 20%（50 起）",
        "150",
        "—"
       ],
       [
        "D1",
        "投注次数 ≥ 10",
        "幸运转盘 ×1",
        "—",
        "—"
       ],
       [
        "D2",
        "用户登录 1/1",
        "免费旋转 0.6×5",
        "3",
        "158"
       ],
       [
        "D2",
        "累计投注 ≥ 20",
        "存送券 20%（50 起）",
        "150",
        "—"
       ],
       [
        "D2",
        "投注次数 ≥ 20",
        "扭蛋 ×2",
        "—",
        "—"
       ],
       [
        "D2",
        "累计存款金额 ≥ 50",
        "现金道具 5",
        "5",
        "—"
       ],
       [
        "D3",
        "用户登录 1/1",
        "存送券 20%（100 起）",
        "150",
        "163"
       ],
       [
        "D3",
        "累计投注金额 ≥ 30",
        "免费旋转 0.6×5",
        "3",
        "—"
       ],
       [
        "D3",
        "累计投注金额 ≥ 200",
        "体育免费投注券 10",
        "10",
        "—"
       ],
       [
        "D3",
        "累计投注次数 ≥ 30",
        "扭蛋 ×2",
        "—",
        "—"
       ],
       [
        "D4",
        "用户登录 1/1",
        "幸运转盘 ×1",
        "—",
        "13"
       ],
       [
        "D4",
        "累计充值金额 ≥ 100",
        "现金道具 10",
        "10",
        "—"
       ],
       [
        "D4",
        "累计投注金额 ≥ 100",
        "免费旋转 0.6×5",
        "3",
        "—"
       ],
       [
        "D4",
        "累计投注次数 ≥ 40",
        "扭蛋 ×2",
        "—",
        "—"
       ],
       [
        "D5",
        "用户登录 1/1",
        "扭蛋 ×2",
        "—",
        "176"
       ],
       [
        "D5",
        "累计充值金额 ≥ 200",
        "免费旋转 0.6×10",
        "6",
        "—"
       ],
       [
        "D5",
        "累计投注金额 ≥ 100",
        "存送券 20%（100 起）",
        "150",
        "—"
       ],
       [
        "D5",
        "累计投注金额 ≥ 500",
        "体育免费投注券 20",
        "20",
        "—"
       ],
       [
        "D6",
        "用户登录 1/1",
        "扭蛋 ×2",
        "—",
        "26"
       ],
       [
        "D6",
        "累计充值金额 ≥ 300",
        "现金道具 15",
        "15",
        "—"
       ],
       [
        "D6",
        "累计投注金额 ≥ 100",
        "免费旋转 0.6×5",
        "3",
        "—"
       ],
       [
        "D6",
        "累计投注金额 ≥ 1000",
        "现金道具 8",
        "8",
        "—"
       ],
       [
        "D7",
        "用户登录 1/1",
        "存送券 25%（100 起）",
        "200",
        "222"
       ],
       [
        "D7",
        "累计充值金额 ≥ 500",
        "免费旋转 0.6×20",
        "12",
        "—"
       ],
       [
        "D7",
        "累计投注金额 ≥ 100",
        "幸运转盘 ×1",
        "—",
        "—"
       ],
       [
        "D7",
        "累计投注金额 ≥ 3000",
        "现金道具 10",
        "10",
        "—"
       ],
       [
        "终极大奖",
        "完成天数 ≥ 6",
        "现金道具 100",
        "100",
        "100"
       ],
       [
        "满领合计",
        "共 29 个任务（含终极大奖）",
        "—",
        "1,016",
        "1,016"
       ]
      ]
     }
    ],
    [
     "table",
     {
      "caption": "专属道具参数与打码倍数",
      "cols": [
       "道具类型",
       "规格 / 面额",
       "门槛 / 上限",
       "打码倍数",
       "适用范围"
      ],
      "rows": [
       [
        "存送券（20%）",
        "Depósito +20%（50起）",
        "参加金额 50 / 最高限额 150",
        "20 倍",
        "休闲、体育、老虎机、自研"
       ],
       [
        "存送券（20%）",
        "Depósito +20%（100起）",
        "参加金额 100 / 最高限额 150",
        "20 倍",
        "休闲、体育、老虎机、自研"
       ],
       [
        "存送券（25%）",
        "Depósito +25%（100起）",
        "参加金额 100 / 最高限额 200",
        "20 倍",
        "休闲、体育、老虎机、自研"
       ],
       [
        "免费旋转",
        "0.6×5 / 0.6×10 / 0.6×20",
        "面值 3 / 6 / 12 MXN",
        "5 倍",
        "PP 模板四款游戏"
       ],
       [
        "每日现金道具",
        "$5 / $8 / $10 / $15",
        "按面额发放",
        "5 倍",
        "休闲、老虎机、自研"
       ],
       [
        "终极大奖现金道具",
        "$100",
        "完成任意 6 天可领",
        "8 倍",
        "休闲、老虎机、自研"
       ],
       [
        "体育免费投注券",
        "$10 / $20",
        "按面额发放",
        "1 倍",
        "仅限体育"
       ],
       [
        "扭蛋 / 幸运转盘",
        "扭蛋 ×2（5 处）/ 转盘 ×1（3 处）",
        "按各自奖池配置；转盘需 V2",
        "按奖池",
        "独立奖池"
       ]
      ]
     }
    ]
   ],
   "exposure": []
  },
  {
   "id": "newloss",
   "name": "新用户日亏损返现",
   "status": "long",
   "cfg": [
    {
     "label": "系统活动配置 · 活动ID 94",
     "id": "94",
     "rec": "6a3e58714bcbe8a4a2f6ab60"
    },
    {
     "label": "线下活动",
     "id": "6afd52062e50f4d8b9f447ae"
    }
   ],
   "ledger": [
    {
     "id": "68",
     "label": ""
    }
   ],
   "cat": "新人活动",
   "sub": "注册后 3 天内",
   "period": "长期（注册后 3 天内）",
   "summary": "最低亏损 10 MXN 返 10%，最低发放 1 MXN，上限 50 MXN",
   "wager": "5 倍",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "10",
     "l": "最低亏损（MXN）"
    },
    {
     "v": "10%",
     "l": "奖励比例"
    },
    {
     "v": "1",
     "l": "最低发放（MXN）"
    },
    {
     "v": "50",
     "l": "奖励上限（MXN）"
    }
   ],
   "props": [
    [
     "有效期",
     "新会员注册后 3 天内"
    ],
    [
     "打码",
     "5 倍"
    ]
   ],
   "blocks": [],
   "exposure": [
    {
     "type": "活动页",
     "place": "线下活动列表 排序6",
     "g": "线下活动列表",
     "thumb": "assets/banners/off-newloss-es.webp"
    },
    {
     "type": "主题页",
     "place": "新人活动集中展示页",
     "g": "主题页",
     "thumb": "assets/banners/theme_newbie-es.webp"
    },
    {
     "type": "弹窗",
     "place": "新人福利弹窗",
     "g": "弹窗",
     "thumb": "assets/banners/pop_newbie_nologin-es.webp"
    },
    {
     "type": "弹窗",
     "place": "新用户活动聚合页弹窗",
     "g": "弹窗",
     "thumb": "assets/banners/pop_agg_login-es.webp"
    }
   ],
   "bannerPoint": [
    "新人注册 3 天内亏损返 10%，最高 50 MXN"
   ]
  },
  {
   "id": "cycle7",
   "name": "循环七日签到",
   "status": "ended",
   "cfg": [
    {
     "label": "系统活动配置 · 活动ID 28",
     "id": "28",
     "rec": "6a3e58704bcbe8a4a2f6ab3e"
    },
    {
     "label": "线下活动",
     "id": "6ae1aebd05848c5abc30545a"
    }
   ],
   "ledger": [
    {
     "id": "56",
     "label": ""
    }
   ],
   "cat": "日常活动",
   "sub": "每 7 天一轮",
   "period": "已下线",
   "summary": "每日免费旋转 0.5 × 5",
   "wager": "—",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "7 天",
     "l": "循环周期"
    },
    {
     "v": "0.5 × 5",
     "l": "每日奖励（免费旋转）"
    },
    {
     "v": "1",
     "l": "每日投注要求（MXN）"
    },
    {
     "v": "0",
     "l": "每日充值要求（MXN）"
    }
   ],
   "props": [
    [
     "奖励",
     "每天一份免费旋转，7 天相同"
    ],
    [
     "活动时间",
     "长期（每 7 天循环）"
    ],
    [
     "下线时间",
     "2026-12-15 23:59（墨西哥时间）"
    ],
    [
     "恢复时间",
     "2027-01-06 00:00（墨西哥时间），元旦烟花结束后开启"
    ],
    [
     "下线说明",
     "为配合 2026圣诞点灯 及元旦烟花暂时下线（暂停），预计 2027-01-06 00:00（墨西哥时间）恢复开启"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "cols": [
       "天数",
       "今日充值（MXN）",
       "今日投注（MXN）",
       "奖励"
      ],
      "rows": [
       [
        "1",
        "0",
        "1",
        "免费旋转0.5 × 5"
       ],
       [
        "2",
        "0",
        "1",
        "免费旋转0.5 × 5"
       ],
       [
        "3",
        "0",
        "1",
        "免费旋转0.5 × 5"
       ],
       [
        "4",
        "0",
        "1",
        "免费旋转0.5 × 5"
       ],
       [
        "5",
        "0",
        "1",
        "免费旋转0.5 × 5"
       ],
       [
        "6",
        "0",
        "1",
        "免费旋转0.5 × 5"
       ],
       [
        "7",
        "0",
        "1",
        "免费旋转0.5 × 5"
       ]
      ]
     }
    ]
   ],
   "exposure": [
    {
     "type": "首页轮播",
     "place": "Casino首页·非默认 排序2",
     "g": "Casino",
     "thumb": "assets/banners/b_4_2-es.webp"
    },
    {
     "type": "活动页",
     "place": "线下活动列表 排序8",
     "g": "线下活动列表",
     "thumb": "assets/banners/off-cycle7-es.webp"
    },
    {
     "type": "主题页",
     "place": "新人活动集中展示页",
     "g": "主题页",
     "thumb": "assets/banners/theme_newbie-es.webp"
    },
    {
     "type": "图片资源",
     "place": "登录页图",
     "g": "注册登录",
     "thumb": "assets/banners/res_login-es.webp"
    },
    {
     "type": "弹窗",
     "place": "新人福利弹窗",
     "g": "弹窗",
     "thumb": "assets/banners/pop_newbie_nologin-es.webp"
    },
    {
     "type": "弹窗",
     "place": "新用户活动聚合页弹窗",
     "g": "弹窗",
     "thumb": "assets/banners/pop_agg_login-es.webp"
    }
   ],
   "bannerPoint": [
    "每天 5 次免费旋转（MX$0.5 × 5），7 天循环"
   ],
   "closed": "2026-12-15 23:59",
   "end": "2026-12-15 23:59"
  },
  {
   "id": "dailyloss",
   "name": "日亏损返现",
   "status": "long",
   "cfg": [
    {
     "label": "系统活动配置 · 活动ID 16",
     "id": "16",
     "rec": "6a3e58704bcbe8a4a2f6ab34"
    },
    {
     "label": "线下活动",
     "id": "6a4665d94215517a7d42472f"
    }
   ],
   "ledger": [
    {
     "id": "21",
     "label": ""
    }
   ],
   "cat": "日常活动",
   "sub": "所有玩家",
   "period": "长期",
   "summary": "前一日亏损 50–10,000 MXN，返固定 3–250 MXN",
   "wager": "1 倍",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "0 时",
     "l": "每天结算"
    },
    {
     "v": "1 倍",
     "l": "打码"
    },
    {
     "v": "50",
     "l": "最低亏损（MXN）"
    },
    {
     "v": "不限",
     "l": "适用游戏"
    }
   ],
   "props": [
    [
     "奖励类型",
     "固定金额"
    ],
    [
     "计算方式",
     "按用户前一日亏损金额落档返还"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "cols": [
       "最低亏损金额（MXN）",
       "固定金额（MXN）"
      ],
      "rows": [
       [
        "50",
        "3"
       ],
       [
        "100",
        "7"
       ],
       [
        "150",
        "7"
       ],
       [
        "300",
        "12"
       ],
       [
        "500",
        "17"
       ],
       [
        "1000",
        "30"
       ],
       [
        "2000",
        "57"
       ],
       [
        "5000",
        "137"
       ],
       [
        "10000",
        "250"
       ]
      ],
      "caption": "返现档位"
     }
    ]
   ],
   "exposure": [
    {
     "type": "首页轮播",
     "place": "Casino首页·非默认 排序4",
     "g": "Casino",
     "thumb": "assets/banners/b_4_4-es.webp"
    },
    {
     "type": "活动页",
     "place": "线下活动列表 排序12",
     "g": "线下活动列表",
     "thumb": "assets/banners/off-dailyloss-es.webp"
    }
   ],
   "bannerPoint": [
    "前一日亏损返固定 3–250 MXN"
   ]
  },
  {
   "id": "wheel",
   "name": "幸运转盘",
   "status": "long",
   "cfg": [
    {
     "label": "系统活动配置 · 活动ID 5",
     "id": "5",
     "rec": "6a3e58704bcbe8a4a2f6ab31"
    },
    {
     "label": "线下活动",
     "id": "6a550334eaba873b2a90c1a5"
    }
   ],
   "ledger": [
    {
     "id": "61",
     "label": ""
    }
   ],
   "cat": "日常活动",
   "sub": "达到对应 VIP 等级的玩家",
   "period": "长期",
   "summary": "每日 1 次免费，Lucky VIP2 / Super VIP8 / Mega VIP11",
   "wager": "1 倍",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "1 次",
     "l": "每日免费"
    },
    {
     "v": "3 档",
     "l": "Lucky · Super · Mega"
    },
    {
     "v": "1 倍",
     "l": "打码"
    },
    {
     "v": "不限",
     "l": "适用游戏"
    }
   ],
   "props": [
    [
     "参加对象",
     "达到对应 VIP 等级的玩家"
    ],
    [
     "门槛",
     "每个奖品有「昨日 + 今日」投注 / 充值要求，满足才能抽中"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "cols": [
       "档位",
       "解锁VIP等级",
       "奖励打码倍数",
       "奖池适用游戏类型"
      ],
      "rows": [
       [
        "Lucky",
        "VIP2",
        "1",
        "不限制"
       ],
       [
        "Super",
        "VIP8",
        "1",
        "不限制"
       ],
       [
        "Mega",
        "VIP11",
        "1",
        "不限制"
       ]
      ],
      "caption": "转盘档位"
     }
    ],
    [
     "tabs",
     [
      {
       "cols": [
        "排序",
        "权重",
        "奖品名称",
        "昨日+今日投注要求（MXN）",
        "昨日+今日充值要求（MXN）"
       ],
       "rows": [
        [
         "1",
         "45",
         "$6",
         "500",
         "100"
        ],
        [
         "2",
         "60",
         "Giros gratis $0.5*5",
         "50",
         "0"
        ],
        [
         "3",
         "60",
         "Evento Gacha*1",
         "50",
         "0"
        ],
        [
         "4",
         "1",
         "$111",
         "4000",
         "500"
        ],
        [
         "5",
         "155",
         "Depósito +10%",
         "0",
         "0"
        ],
        [
         "6",
         "60",
         "Evento Gacha*1",
         "200",
         "0"
        ],
        [
         "7",
         "15",
         "$12",
         "1500",
         "300"
        ],
        [
         "8",
         "60",
         "Apuestas Deportivas $5",
         "200",
         "0"
        ]
       ],
       "label": "Lucky · VIP2"
      },
      {
       "cols": [
        "排序",
        "权重",
        "奖品名称",
        "昨日+今日投注要求（MXN）",
        "昨日+今日充值要求（MXN）"
       ],
       "rows": [
        [
         "1",
         "45",
         "$12",
         "500",
         "100"
        ],
        [
         "2",
         "60",
         "Giros gratis $1*5",
         "50",
         "0"
        ],
        [
         "3",
         "60",
         "Evento Gacha*1",
         "50",
         "0"
        ],
        [
         "4",
         "1",
         "$333",
         "11000",
         "2000"
        ],
        [
         "5",
         "155",
         "Depósito +10%",
         "0",
         "0"
        ],
        [
         "6",
         "60",
         "Evento Gacha*1",
         "200",
         "0"
        ],
        [
         "7",
         "15",
         "$52",
         "1500",
         "300"
        ],
        [
         "8",
         "60",
         "Apuestas Deportivas $10",
         "200",
         "0"
        ]
       ],
       "label": "Super · VIP8"
      },
      {
       "cols": [
        "排序",
        "权重",
        "奖品名称",
        "昨日+今日投注要求（MXN）",
        "昨日+今日充值要求（MXN）"
       ],
       "rows": [
        [
         "1",
         "45",
         "$52",
         "500",
         "100"
        ],
        [
         "2",
         "60",
         "Giros gratis $2*10",
         "50",
         "0"
        ],
        [
         "3",
         "60",
         "Evento Gacha*1",
         "50",
         "0"
        ],
        [
         "4",
         "1",
         "$777",
         "25000",
         "3000"
        ],
        [
         "5",
         "155",
         "Depósito +15%",
         "0",
         "0"
        ],
        [
         "6",
         "60",
         "Evento Gacha*1",
         "200",
         "0"
        ],
        [
         "7",
         "15",
         "$118",
         "1500",
         "300"
        ],
        [
         "8",
         "60",
         "Apuestas Deportivas $20",
         "200",
         "0"
        ]
       ],
       "label": "Mega · VIP11"
      }
     ]
    ],
    [
     "table",
     {
      "cols": [
       "档位",
       "道具名称",
       "参加金额（MXN）",
       "比例",
       "最高限额（MXN）",
       "打码"
      ],
      "rows": [
       [
        "Lucky",
        "Depósito +10%",
        "100",
        "10%",
        "100",
        "20 倍"
       ],
       [
        "Super",
        "Depósito +10%",
        "100",
        "10%",
        "500",
        "20 倍"
       ],
       [
        "Mega",
        "Depósito +15%",
        "300",
        "15%",
        "1,500",
        "20 倍"
       ]
      ],
      "caption": "转盘充值道具"
     }
    ]
   ],
   "exposure": [
    {
     "type": "活动页",
     "place": "线下活动列表 排序9",
     "g": "线下活动列表",
     "thumb": "assets/banners/off-wheel-es.webp"
    }
   ],
   "bannerPoint": [
    "每天 1 次免费转盘，最高赢 MX$777"
   ]
  },
  {
   "id": "gacha",
   "name": "扭蛋活动",
   "status": "long",
   "cfg": [
    {
     "label": "系统活动配置 · 活动ID 20",
     "id": "20",
     "rec": "6a3e58704bcbe8a4a2f6ab37"
    },
    {
     "label": "线下活动",
     "id": "6a54ecbe6c283095e72fc87a"
    }
   ],
   "ledger": [
    {
     "id": "19",
     "label": "扭蛋大奖"
    },
    {
     "id": "20",
     "label": "扭蛋彩金"
    }
   ],
   "cat": "日常活动",
   "sub": "每日任务获得扭蛋",
   "period": "长期",
   "summary": "每日 6 项任务获得扭蛋，集齐 5 张不同卡片兑换 50 MXN",
   "wager": "1 倍",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "50",
     "l": "卡片兑换金额（MXN）"
    },
    {
     "v": "5 张",
     "l": "集齐不同卡片兑换大奖"
    },
    {
     "v": "1 倍",
     "l": "打码"
    },
    {
     "v": "所有",
     "l": "适用游戏"
    }
   ],
   "props": [
    [
     "兑换条件",
     "集齐 5 张不同卡片可兑换大奖"
    ],
    [
     "第五张卡片概率",
     "0.5%"
    ],
    [
     "万能卡",
     "30 张普通卡兑换 1 张万能卡"
    ],
    [
     "两次集齐最短间隔",
     "72 小时"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "cols": [
       "任务",
       "任务类型",
       "任务要求",
       "获得扭蛋次数"
      ],
      "rows": [
       [
        "用户登录",
        "用户登录",
        "1 次",
        "1"
       ],
       [
        "单笔充值",
        "存款次数（累计）",
        "1 次",
        "1"
       ],
       [
        "邀请有效用户",
        "有效邀请人数",
        "1 人",
        "2"
       ],
       [
        "老虎机累计投注",
        "投注金额（累计）",
        "500 MXN",
        "1"
       ],
       [
        "休闲游戏累计投注",
        "投注金额（累计）",
        "500 MXN",
        "1"
       ],
       [
        "真人视讯累计投注",
        "投注金额（累计）",
        "1,000 MXN",
        "1"
       ]
      ],
      "caption": "扭蛋任务"
     }
    ],
    [
     "table",
     {
      "cols": [
       "扭蛋奖励",
       "权重"
      ],
      "rows": [
       [
        "卡片",
        "70"
       ],
       [
        "Lucky Wheel × 1 道具",
        "30"
       ],
       [
        "1.00~5.00 随机金额",
        "2"
       ],
       [
        "谢谢惠顾",
        "0"
       ]
      ],
      "caption": "单次扭蛋奖励权重"
     }
    ]
   ],
   "exposure": [
    {
     "type": "首页轮播",
     "place": "首页 排序6",
     "g": "首页",
     "thumb": "assets/banners/b_0_5-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "休闲首页 排序4",
     "g": "休闲",
     "thumb": "assets/banners/b_2_4-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "真人首页 排序4",
     "g": "真人",
     "thumb": "assets/banners/b_3_4-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "iOS 首页 排序10",
     "g": "iOS",
     "thumb": "assets/banners/b_5_10-es-1211.webp"
    },
    {
     "type": "活动页",
     "place": "线下活动列表 排序10",
     "g": "线下活动列表",
     "thumb": "assets/banners/off-gacha-es.webp"
    }
   ],
   "bannerPoint": [
    "集齐 5 张不同卡片兑换 MX$50"
   ]
  },
  {
   "id": "vipup",
   "name": "VIP-升级奖励",
   "status": "long",
   "cfg": [
    {
     "label": "系统活动配置 · 活动ID 31",
     "id": "31",
     "rec": "6a3e58704bcbe8a4a2f6ab40"
    },
    {
     "label": "线下活动",
     "id": "6a466648dc6ea42935ddee5e"
    }
   ],
   "ledger": [
    {
     "id": "36",
     "label": ""
    }
   ],
   "cat": "VIP专属",
   "sub": "VIP 升级时领取",
   "period": "长期",
   "summary": "VIP2–VIP15 升级领取固定奖励，1–100,000 MXN",
   "wager": "5 倍",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "VIP2",
     "l": "起参加等级"
    },
    {
     "v": "5 倍",
     "l": "打码"
    },
    {
     "v": "不限",
     "l": "适用游戏"
    }
   ],
   "props": [
    [
     "奖励",
     "按 VIP 等级领取固定金额"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "cols": [
       "VIP等级",
       "固定奖励金额（MXN）"
      ],
      "rows": [
       [
        "VIP2",
        "1"
       ],
       [
        "VIP3",
        "2"
       ],
       [
        "VIP4",
        "3"
       ],
       [
        "VIP5",
        "5"
       ],
       [
        "VIP6",
        "7"
       ],
       [
        "VIP7",
        "10"
       ],
       [
        "VIP8",
        "30"
       ],
       [
        "VIP9",
        "100"
       ],
       [
        "VIP10",
        "500"
       ],
       [
        "VIP11",
        "1000"
       ],
       [
        "VIP12",
        "5000"
       ],
       [
        "VIP13",
        "10000"
       ],
       [
        "VIP14",
        "50000"
       ],
       [
        "VIP15",
        "100000"
       ]
      ],
      "caption": "各级奖励"
     }
    ]
   ],
   "exposure": [
    {
     "type": "首页轮播",
     "place": "首页 排序4",
     "g": "首页",
     "thumb": "assets/banners/b_0_3-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "休闲首页 排序2",
     "g": "休闲",
     "thumb": "assets/banners/b_2_2-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "真人首页 排序2",
     "g": "真人",
     "thumb": "assets/banners/b_3_2-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "iOS 首页 排序8",
     "g": "iOS",
     "thumb": "assets/banners/b_5_8-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "iOS Casino 排序7",
     "g": "iOS",
     "thumb": "assets/banners/b_6_7-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "Casino首页 排序12",
     "g": "Casino",
     "thumb": "assets/banners/c_cas_12-es.webp"
    },
    {
     "type": "活动页",
     "place": "线下活动列表 排序14",
     "g": "线下活动列表",
     "thumb": "assets/banners/off-vipup-es.webp"
    }
   ],
   "bannerPoint": [
    "VIP2–VIP15 升级领固定奖励，最高 MX$100,000"
   ]
  },
  {
   "id": "vipday",
   "name": "VIP-日投注返利",
   "status": "long",
   "cfg": [
    {
     "label": "系统活动配置 · 活动ID 27",
     "id": "27",
     "rec": "6a3e58704bcbe8a4a2f6ab3d"
    },
    {
     "label": "线下活动",
     "id": "6a5508fbeaba873b2a90c1ac"
    }
   ],
   "ledger": [
    {
     "id": "2",
     "label": ""
    }
   ],
   "cat": "VIP专属",
   "sub": "VIP2 起",
   "period": "长期",
   "summary": "老虎机返利 0.20%–1.00%，昨日有效投注 ≥ 50 MXN",
   "wager": "1 倍",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "VIP2",
     "l": "起参加等级"
    },
    {
     "v": "50",
     "l": "昨日有效投注门槛（MXN）"
    },
    {
     "v": "1 倍",
     "l": "打码"
    }
   ],
   "props": [
    [
     "奖励",
     "按等级比例返老虎机投注，每级有最高领取额"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "cols": [
       "VIP等级",
       "老虎机返利比例",
       "昨日有效投注（MXN）",
       "最高领取（MXN）"
      ],
      "rows": [
       [
        "VIP2",
        "0.20%",
        "50",
        "1"
       ],
       [
        "VIP3",
        "0.20%",
        "50",
        "2"
       ],
       [
        "VIP4",
        "0.20%",
        "50",
        "3"
       ],
       [
        "VIP5",
        "0.20%",
        "50",
        "4"
       ],
       [
        "VIP6",
        "0.25%",
        "50",
        "5"
       ],
       [
        "VIP7",
        "0.30%",
        "50",
        "7"
       ],
       [
        "VIP8",
        "0.35%",
        "50",
        "10"
       ],
       [
        "VIP9",
        "0.40%",
        "50",
        "15"
       ],
       [
        "VIP10",
        "0.50%",
        "50",
        "30"
       ],
       [
        "VIP11",
        "0.60%",
        "50",
        "100"
       ],
       [
        "VIP12",
        "0.70%",
        "50",
        "500"
       ],
       [
        "VIP13",
        "0.80%",
        "50",
        "2000"
       ],
       [
        "VIP14",
        "0.90%",
        "50",
        "5000"
       ],
       [
        "VIP15",
        "1.00%",
        "50",
        "10000"
       ]
      ],
      "caption": "各级比例与上限"
     }
    ]
   ],
   "exposure": [
    {
     "type": "首页轮播",
     "place": "iOS 首页 排序9",
     "g": "iOS",
     "thumb": "assets/banners/b_5_9-es.webp"
    },
    {
     "type": "活动页",
     "place": "线下活动列表 排序15",
     "g": "线下活动列表",
     "thumb": "assets/banners/off-vipday-es.webp"
    }
   ],
   "bannerPoint": [
    "老虎机日投注返利 0.20%–1.00%，最高 MX$10,000"
   ]
  },
  {
   "id": "vipweek",
   "name": "VIP-周亏损返利",
   "status": "long",
   "cfg": [
    {
     "label": "系统活动配置 · 活动ID 42",
     "id": "42",
     "rec": "6a3e58704bcbe8a4a2f6ab46"
    },
    {
     "label": "线下活动",
     "id": "6a466598dc6ea42935ddee5b"
    }
   ],
   "ledger": [
    {
     "id": "67",
     "label": ""
    }
   ],
   "cat": "VIP专属",
   "sub": "VIP3 起",
   "period": "长期",
   "summary": "周一 0 时结算，上周亏损按 1%–20% 返利",
   "wager": "1 倍",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "VIP3",
     "l": "起参加等级"
    },
    {
     "v": "周一 0 时",
     "l": "结算"
    },
    {
     "v": "1 倍",
     "l": "打码"
    },
    {
     "v": "不限",
     "l": "适用游戏"
    }
   ],
   "props": [
    [
     "领取周期",
     "每周一次"
    ],
    [
     "计算方式",
     "根据上周会员亏损总额按比例返利"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "cols": [
       "VIP等级",
       "奖励比例",
       "最低亏损金额（MXN）",
       "最低发放奖金（MXN）",
       "奖励上限（MXN）"
      ],
      "rows": [
       [
        "VIP3",
        "1.00%",
        "1",
        "1",
        "5"
       ],
       [
        "VIP4",
        "2.00%",
        "1",
        "1",
        "7"
       ],
       [
        "VIP5",
        "3.00%",
        "1",
        "1",
        "10"
       ],
       [
        "VIP6",
        "4.00%",
        "1",
        "1",
        "15"
       ],
       [
        "VIP7",
        "5.00%",
        "1",
        "1",
        "25"
       ],
       [
        "VIP8",
        "6.00%",
        "1",
        "1",
        "50"
       ],
       [
        "VIP9",
        "7.00%",
        "1",
        "1",
        "100"
       ],
       [
        "VIP10",
        "8.00%",
        "1",
        "1",
        "300"
       ],
       [
        "VIP11",
        "9.00%",
        "1",
        "1",
        "1000"
       ],
       [
        "VIP12",
        "10.00%",
        "1",
        "1",
        "3000"
       ],
       [
        "VIP13",
        "15.00%",
        "1",
        "1",
        "10000"
       ],
       [
        "VIP14",
        "18.00%",
        "1",
        "1",
        "15000"
       ],
       [
        "VIP15",
        "20.00%",
        "1",
        "1",
        "20000"
       ]
      ],
      "caption": "各级比例与上限"
     }
    ]
   ],
   "exposure": [
    {
     "type": "首页轮播",
     "place": "首页 排序3",
     "g": "首页",
     "thumb": "assets/banners/b_0_2-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "休闲首页 排序1",
     "g": "休闲",
     "thumb": "assets/banners/b_2_1-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "真人首页 排序1",
     "g": "真人",
     "thumb": "assets/banners/b_3_1-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "iOS 首页 排序7",
     "g": "iOS",
     "thumb": "assets/banners/b_5_7-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "iOS Casino 排序6",
     "g": "iOS",
     "thumb": "assets/banners/b_6_6-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "Casino首页 排序11",
     "g": "Casino",
     "thumb": "assets/banners/c_cas_11-es.webp"
    },
    {
     "type": "活动页",
     "place": "线下活动列表 排序13",
     "g": "线下活动列表",
     "thumb": "assets/banners/off-vipweek-es.webp"
    }
   ],
   "bannerPoint": [
    "上周亏损按 VIP 等级返 1%–20%（VIP3 起，VIP15 才有 20%）"
   ]
  },
  {
   "id": "vipsport",
   "name": "VIP活动-体育周返利",
   "status": "long",
   "cfg": [
    {
     "label": "系统活动配置 · 活动ID 76",
     "id": "76",
     "rec": "6a3e58714bcbe8a4a2f6ab5a"
    },
    {
     "label": "线下活动",
     "id": "6a4666984215517a7d424742"
    }
   ],
   "ledger": [
    {
     "id": "32",
     "label": ""
    }
   ],
   "cat": "VIP专属",
   "sub": "VIP4 起",
   "period": "长期",
   "summary": "体育上周投注流水 ≥ 10 MXN，按 1.00%–2.00% 返利",
   "wager": "1 倍",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "VIP4",
     "l": "起参加等级"
    },
    {
     "v": "10",
     "l": "上周投注流水门槛（MXN）"
    },
    {
     "v": "周四",
     "l": "统计周期"
    },
    {
     "v": "1 倍",
     "l": "打码"
    }
   ],
   "props": [
    [
     "适用游戏",
     "体育"
    ],
    [
     "计算方式",
     "按 VIP 等级和上周投注流水返利"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "cols": [
       "VIP等级",
       "奖励比例",
       "上周投注流水（MXN）",
       "最高领取（MXN）",
       "奖励打码倍数"
      ],
      "rows": [
       [
        "VIP4",
        "1.00%",
        "10",
        "100",
        "1"
       ],
       [
        "VIP5",
        "1.00%",
        "10",
        "200",
        "1"
       ],
       [
        "VIP6",
        "1.10%",
        "10",
        "300",
        "1"
       ],
       [
        "VIP7",
        "1.20%",
        "10",
        "500",
        "1"
       ],
       [
        "VIP8",
        "1.30%",
        "10",
        "700",
        "1"
       ],
       [
        "VIP9",
        "1.40%",
        "10",
        "1000",
        "1"
       ],
       [
        "VIP10",
        "1.50%",
        "10",
        "2000",
        "1"
       ],
       [
        "VIP11",
        "1.60%",
        "10",
        "4000",
        "1"
       ],
       [
        "VIP12",
        "1.70%",
        "10",
        "6000",
        "1"
       ],
       [
        "VIP13",
        "1.80%",
        "10",
        "8000",
        "1"
       ],
       [
        "VIP14",
        "1.90%",
        "10",
        "10000",
        "1"
       ],
       [
        "VIP15",
        "2.00%",
        "10",
        "20000",
        "1"
       ]
      ],
      "caption": "各级比例与上限"
     }
    ]
   ],
   "exposure": [
    {
     "type": "活动页",
     "place": "线下活动列表 排序19",
     "g": "线下活动列表",
     "thumb": "assets/banners/off-vipsport-es.webp"
    }
   ],
   "bannerPoint": [
    "体育上周投注按 VIP 等级返 1%–2%"
   ]
  },
  {
   "id": "vipmonth",
   "name": "VIP-月固定工资",
   "status": "long",
   "cfg": [
    {
     "label": "系统活动配置 · 活动ID 25",
     "id": "25",
     "rec": "6a3e58704bcbe8a4a2f6ab3b"
    },
    {
     "label": "线下活动",
     "id": "6a4664fbdc6ea42935ddee47"
    }
   ],
   "ledger": [
    {
     "id": "93",
     "label": ""
    }
   ],
   "cat": "VIP专属",
   "sub": "VIP5 起",
   "period": "长期",
   "summary": "每月 1 日 0 时发放，7.7–7,777.7 MXN",
   "wager": "1 倍",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "VIP5",
     "l": "起参加等级"
    },
    {
     "v": "每月 1 日 0 时",
     "l": "发放"
    },
    {
     "v": "1 倍",
     "l": "打码"
    },
    {
     "v": "不限",
     "l": "适用游戏"
    }
   ],
   "props": [
    [
     "发放条件",
     "上月投注流水达到对应等级的要求"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "cols": [
       "VIP等级",
       "固定奖励金额（MXN）",
       "上月投注要求（MXN）",
       "奖励打码倍数"
      ],
      "rows": [
       [
        "VIP5",
        "7.7",
        "10000",
        "1"
       ],
       [
        "VIP6",
        "17.7",
        "20000",
        "1"
       ],
       [
        "VIP7",
        "27.7",
        "30000",
        "1"
       ],
       [
        "VIP8",
        "37.7",
        "40000",
        "1"
       ],
       [
        "VIP9",
        "57.7",
        "60000",
        "1"
       ],
       [
        "VIP10",
        "77.7",
        "80000",
        "1"
       ],
       [
        "VIP11",
        "177.7",
        "100000",
        "1"
       ],
       [
        "VIP12",
        "777.7",
        "200000",
        "1"
       ],
       [
        "VIP13",
        "1777.7",
        "400000",
        "1"
       ],
       [
        "VIP14",
        "2777.7",
        "600000",
        "1"
       ],
       [
        "VIP15",
        "7777.7",
        "1000000",
        "1"
       ]
      ],
      "caption": "各级工资与投注要求"
     }
    ]
   ],
   "exposure": [
    {
     "type": "首页轮播",
     "place": "首页 排序5",
     "g": "首页",
     "thumb": "assets/banners/b_0_4-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "休闲首页 排序3",
     "g": "休闲",
     "thumb": "assets/banners/b_2_3-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "真人首页 排序3",
     "g": "真人",
     "thumb": "assets/banners/b_3_3-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "iOS 首页 排序6",
     "g": "iOS",
     "thumb": "assets/banners/b_5_6-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "iOS Casino 排序5",
     "g": "iOS",
     "thumb": "assets/banners/b_6_5-es.webp"
    },
    {
     "type": "首页轮播",
     "place": "Casino首页 排序10",
     "g": "Casino",
     "thumb": "assets/banners/c_cas_10-es.webp"
    },
    {
     "type": "活动页",
     "place": "线下活动列表 排序16",
     "g": "线下活动列表",
     "thumb": "assets/banners/off-vipmonth-es.webp"
    }
   ],
   "bannerPoint": [
    "每月 1 日发工资 7.7–7,777.7 MXN，VIP5 起"
   ]
  },
  {
   "id": "agent",
   "name": "团队代理",
   "status": "long",
   "cfg": [
    {
     "label": "代理活动配置 · 活动ID 603",
     "id": "603",
     "rec": "6a3e58714bcbe8a4a2f6ab64"
    }
   ],
   "ledger": [
    {
     "id": "113",
     "label": "团队代理佣金"
    }
   ],
   "cat": "代理推广",
   "sub": "代理",
   "period": "长期",
   "summary": "团队等级 0–5，一至三级代理返佣",
   "wager": "5 倍",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "0–5",
     "l": "团队等级"
    },
    {
     "v": "3 级",
     "l": "代理返佣层级"
    },
    {
     "v": "5 倍",
     "l": "打码"
    }
   ],
   "props": [
    [
     "返佣",
     "按团队等级，对一级、二级、三级代理的投注返佣"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "cols": [
       "团队等级",
       "日投注流水（MXN）",
       "团队有效会员人数",
       "一级代理返佣",
       "二级代理返佣",
       "三级代理返佣"
      ],
      "rows": [
       [
        "0",
        "50",
        "1",
        "0.15%",
        "0",
        "0"
       ],
       [
        "1",
        "500",
        "2",
        "0.25%",
        "0.15%",
        "0"
       ],
       [
        "2",
        "5000",
        "5",
        "0.30%",
        "0.20%",
        "0.10%"
       ],
       [
        "3",
        "50000",
        "10",
        "0.50%",
        "0.30%",
        "0.20%"
       ],
       [
        "4",
        "500000",
        "20",
        "1%",
        "0.50%",
        "0.25%"
       ],
       [
        "5",
        "5000000",
        "50",
        "1.20%",
        "0.75%",
        "0.30%"
       ]
      ],
      "caption": "团队等级与返佣比例"
     }
    ]
   ],
   "exposure": [
    {
     "type": "侧边栏",
     "place": "体育侧边栏代理邀请",
     "g": "侧边栏",
     "thumb": "assets/banners/sportside_agent-es.webp"
    }
   ],
   "bannerPoint": [
    "邀请好友赚收益，收益可提现"
   ]
  },
  {
   "id": "invite",
   "name": "双向邀请佣金",
   "status": "long",
   "cfg": [
    {
     "label": "代理活动配置 · 活动ID 605",
     "id": "605",
     "rec": "6a3e58714bcbe8a4a2f6ab66"
    }
   ],
   "ledger": [
    {
     "id": "114",
     "label": "邀请奖金"
    }
   ],
   "cat": "代理推广",
   "sub": "邀请人 / 被邀请人",
   "period": "长期",
   "summary": "邀请人 100 MXN（8 倍打码），被邀请人 50 MXN（10 倍打码）",
   "wager": "邀请人 8 倍 · 被邀请人 10 倍",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "100",
     "l": "邀请人奖励（MXN）"
    },
    {
     "v": "50",
     "l": "被邀请人奖励（MXN）"
    },
    {
     "v": "10 次",
     "l": "邀请人每日奖励次数"
    }
   ],
   "props": [
    [
     "被邀请人",
     "需通过 KYC 认证"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "cols": [
       "角色",
       "奖励金额（MXN）",
       "奖励打码倍数",
       "每日奖励次数"
      ],
      "rows": [
       [
        "邀请人",
        "100",
        "8",
        "10"
       ],
       [
        "被邀请人",
        "50",
        "10",
        "—"
       ]
      ],
      "caption": "奖励明细"
     }
    ]
   ],
   "exposure": [
    {
     "type": "首页轮播",
     "place": "iOS 首页 排序1",
     "g": "iOS",
     "thumb": "assets/banners/b_5_1-es-e80458.webp"
    },
    {
     "type": "首页轮播",
     "place": "iOS Casino 排序8",
     "g": "iOS",
     "thumb": "assets/banners/b_6_8-es-e80458.webp"
    },
    {
     "type": "首页轮播",
     "place": "Casino首页 排序13",
     "g": "Casino",
     "thumb": "assets/banners/c_cas_13-es.webp"
    },
    {
     "type": "侧边栏",
     "place": "体育侧边栏代理邀请",
     "g": "侧边栏",
     "thumb": "assets/banners/sportside_agent-es.webp"
    }
   ],
   "bannerPoint": [
    "邀请人每位 100 MXN，被邀请人 50 MXN"
   ]
  },
  {
   "id": "chest",
   "name": "代理宝箱",
   "status": "long",
   "cfg": [
    {
     "label": "代理活动配置 · 活动ID 604",
     "id": "604",
     "rec": "6a3e58714bcbe8a4a2f6ab65"
    },
    {
     "label": "线下活动",
     "id": "6b081ab0a512ee99673d2f8b"
    }
   ],
   "ledger": [
    {
     "id": "112",
     "label": "代理宝箱"
    }
   ],
   "cat": "代理推广",
   "sub": "按有效邀请人数领取",
   "period": "长期（2026-11-29 上线）",
   "summary": "有效邀请 1–25,000 人，宝箱奖励 50–300,000 MXN",
   "wager": "—",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "23 档",
     "l": "宝箱档位"
    },
    {
     "v": "50",
     "l": "最低宝箱奖励（MXN）"
    },
    {
     "v": "300,000",
     "l": "最高宝箱奖励（MXN）"
    }
   ],
   "props": [
    [
     "活动入口",
     "线下活动"
    ],
    [
     "上线时间",
     "2026-11-29 23:45（墨西哥时间）"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "cols": [
       "有效邀请人数",
       "宝箱奖励(MXN)"
      ],
      "rows": [
       [
        "1",
        "50"
       ],
       [
        "3",
        "80"
       ],
       [
        "8",
        "180"
       ],
       [
        "12",
        "250"
       ],
       [
        "20",
        "500"
       ],
       [
        "35",
        "800"
       ],
       [
        "55",
        "1,200"
       ],
       [
        "80",
        "1,800"
       ],
       [
        "130",
        "3,000"
       ],
       [
        "200",
        "4,500"
       ],
       [
        "330",
        "7,000"
       ],
       [
        "520",
        "10,000"
       ],
       [
        "780",
        "14,000"
       ],
       [
        "1,000",
        "18,000"
       ],
       [
        "1,300",
        "25,000"
       ],
       [
        "2,000",
        "40,000"
       ],
       [
        "3,200",
        "60,000"
       ],
       [
        "5,000",
        "85,000"
       ],
       [
        "7,500",
        "125,000"
       ],
       [
        "10,000",
        "170,000"
       ],
       [
        "13,000",
        "190,000"
       ],
       [
        "18,000",
        "220,000"
       ],
       [
        "25,000",
        "300,000"
       ]
      ],
      "caption": "有效邀请人数与宝箱奖励"
     }
    ]
   ],
   "exposure": [
    {
     "type": "首页轮播",
     "place": "Casino首页·非默认 排序3",
     "g": "Casino",
     "thumb": "assets/banners/b_4_3-es.webp"
    },
    {
     "type": "侧边栏",
     "place": "体育侧边栏代理邀请",
     "g": "侧边栏",
     "thumb": "assets/banners/sportside_agent-es.webp"
    },
    {
     "type": "活动页",
     "place": "线下活动列表 排序20",
     "g": "线下活动列表",
     "thumb": "assets/banners/off-chest-es.webp"
    }
   ],
   "bannerPoint": [
    "邀请好友开宝箱，单个宝箱 50–300,000 MXN"
   ]
  },
  {
   "id": "sportsdaily",
   "name": "体育每日赔率",
   "status": "long",
   "cfg": [
    {
     "label": "线下活动",
     "id": "6aba4858a9f6d2fc25de57d6"
    }
   ],
   "ledger": [],
   "cat": "体育活动",
   "sub": "体育指定投注",
   "period": "长期（2026-09-28 上线）",
   "summary": "指定投注提升 5% 赔率",
   "wager": "—",
   "facts": [
    {
     "v": "+5%",
     "l": "体育指定投注赔率提升"
    }
   ],
   "props": [
    [
     "体育指定投注",
     "提升 5% 赔率"
    ],
    [
     "活动位置",
     "线下活动"
    ],
    [
     "上线时间",
     "2026-09-28（墨西哥时间）"
    ]
   ],
   "blocks": [
    [
     "images",
     [
      {
       "src": "assets/act/sports-daily.jpg",
       "cap": "体育指定投注"
      }
     ]
    ]
   ],
   "exposure": [
    {
     "type": "活动页",
     "place": "线下活动列表 排序17",
     "g": "线下活动列表",
     "thumb": "assets/banners/off-sportsdaily-es.webp"
    }
   ],
   "bannerPoint": [
    "指定投注赔率 +5%"
   ]
  },
  {
   "id": "sportscombo",
   "name": "体育串关活动",
   "status": "long",
   "cfg": [
    {
     "label": "线下活动",
     "id": "6aba4abaa9f6d2fc25de57de"
    }
   ],
   "ledger": [],
   "cat": "体育活动",
   "sub": "体育串关投注",
   "period": "长期（2026-09-28 上线）",
   "summary": "串关投注提升 50% 赔率",
   "wager": "—",
   "facts": [
    {
     "v": "+50%",
     "l": "体育串关投注赔率提升"
    }
   ],
   "props": [
    [
     "体育串关投注",
     "提升 50% 赔率"
    ],
    [
     "活动位置",
     "线下活动、首页 banner"
    ],
    [
     "上线时间",
     "2026-09-28（墨西哥时间）"
    ]
   ],
   "blocks": [
    [
     "images",
     [
      {
       "src": "assets/act/sports-combo.jpg",
       "cap": "体育串关投注"
      }
     ]
    ]
   ],
   "exposure": [
    {
     "type": "首页轮播",
     "place": "Casino首页·非默认 排序5",
     "g": "Casino",
     "thumb": "assets/banners/b_4_5-es.webp"
    },
    {
     "type": "活动页",
     "place": "线下活动列表 排序18",
     "g": "线下活动列表",
     "thumb": "assets/banners/off-sportscombo-es.webp"
    }
   ],
   "bannerPoint": [
    "串关赔率最高 +50%"
   ]
  },
  {
   "id": "jackpot",
   "name": "TaDa竞标赛 Jackpot",
   "status": "limited",
   "cfg": [
    {
     "label": "竞标赛配置 · 活动ID 312",
     "id": "312"
    },
    {
     "label": "配置记录ID · TaDa竞标赛 Jackpot",
     "id": "6afda41704a5a30170c6db1e"
    },
    {
     "label": "线下活动",
     "id": "6af6e8bc04a5a30170ba0161"
    }
   ],
   "ledger": [],
   "cat": "竞标赛",
   "sub": "TaDa 全部老虎机",
   "period": "2026-12-01 00:00 – 2026-12-31 23:59（墨西哥时间）",
   "start": "2026-12-01 00:00",
   "end": "2026-12-31 23:59",
   "summary": "最低投注 4/6/20/50 MXN，基础奖金 200/600/20,000/100,000 MXN，奖金 1–5 倍",
   "wager": "—",
   "facts": [
    {
     "v": "20,000,000",
     "l": "奖池总额（MXN）"
    },
    {
     "v": "1–5 倍",
     "l": "奖金倍数"
    },
    {
     "v": "4 档",
     "l": "Mini · Minor · Major · Grand"
    }
   ],
   "props": [
    [
     "活动时间",
     "2026-12-01 00:00 – 2026-12-31 23:59（墨西哥时间）"
    ],
    [
     "适用游戏",
     "TaDa 全部老虎机"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "caption": "比赛配置",
      "cols": [
       "配置项",
       "设置"
      ],
      "rows": [
       [
        "活动类型",
        "站外竞标赛"
       ],
       [
        "总奖金",
        "20,000,000.00 MXN"
       ],
       [
        "曝光游戏配置",
        "[1008299]Fortune Garuda 1000 等共 10 款"
       ]
      ]
     }
    ],
    [
     "table",
     {
      "cols": [
       "档位",
       "最低投注（MXN）",
       "基础奖金（MXN）"
      ],
      "rows": [
       [
        "Mini",
        "4",
        "200"
       ],
       [
        "Minor",
        "6",
        "600"
       ],
       [
        "Major",
        "20",
        "20,000"
       ],
       [
        "Grand",
        "50",
        "100,000"
       ]
      ],
      "caption": "档位"
     }
    ]
   ],
   "exposure": [
    {
     "type": "活动页",
     "place": "线下活动列表 排序2",
     "g": "线下活动列表",
     "thumb": "assets/banners/off-jackpot-es.webp"
    },
    {
     "type": "其他",
     "place": "首页竞标赛组件",
     "g": "首页",
     "thumb": "assets/banners/home_competition-es.webp"
    }
   ],
   "bannerPoint": [
    "TaDa 竞标赛，基础奖金最高 100,000 MXN"
   ]
  },
  {
   "id": "smboost",
   "name": "社媒刷分活动",
   "status": "limited",
   "cfg": [],
   "ledger": [],
   "cat": "社媒活动",
   "sub": "谷歌刷分 · 免费旋转道具",
   "period": "不定时举办，无固定结束日期（2026-11-04 起有派彩）",
   "start": "2026-11-04",
   "end": "",
   "summary": "谷歌刷分用免费旋转道具（72061、72012）",
   "wager": "—",
   "facts": [
    {
     "v": "2 个",
     "l": "道具",
     "d": "72061、72012"
    },
    {
     "v": "490 张",
     "l": "12-12 手动派发（72012）",
     "d": "有效期 2 天"
    }
   ],
   "props": [
    [
     "开始时间",
     "2026-11-04"
    ],
    [
     "举办时间",
     "不定时举办，无固定结束日期"
    ],
    [
     "道具 72061",
     "Free spin $0.5*37，后台备注「谷歌刷分专用」；2026-11-04 起有派彩"
    ],
    [
     "道具 72012",
     "1*37Free Spins，后台备注「谷歌刷分/临时派发给264总代的100人」；2026-12-12 04:31（墨西哥时间）后台手动派发 490 张，有效期 2 天"
    ],
    [
     "来源",
     "运营看板「活动数据明细」（2026-12-12 新增单列，分组：限时）"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "caption": "道具",
      "cols": [
       "道具名称",
       "后台备注",
       "说明"
      ],
      "rows": [
       [
        "Free spin $0.5*37",
        "谷歌刷分专用",
        "2026-11-04 起有派彩"
       ],
       [
        "1*37Free Spins",
        "谷歌刷分/临时派发给264总代的100人",
        "2026-12-12 04:31 后台手动派发 490 张，有效期 2 天"
       ]
      ]
     }
    ]
   ],
   "exposure": []
  },
  {
   "id": "smtg",
   "name": "社媒互动活动",
   "status": "limited",
   "cfg": [],
   "ledger": [],
   "cat": "社媒活动",
   "sub": "Telegram 频道 Betroia MX · 预测互动",
   "period": "不定时举办，无固定结束日期（2026-11-24 起有派彩）",
   "start": "2026-11-24",
   "end": "",
   "summary": "Telegram 频道 Betroia MX 表情投票预测互动，频道内发布兑换码发放每期 1,000 份免费旋转（道具 72172）",
   "wager": "—",
   "facts": [
    {
     "v": "每期 1,000 份",
     "l": "兑换码发放免费旋转",
     "d": "道具 72172 Free spins1*20"
    },
    {
     "v": "Telegram",
     "l": "渠道",
     "d": "频道 Betroia MX"
    }
   ],
   "props": [
    [
     "开始时间",
     "2026-11-24"
    ],
    [
     "举办时间",
     "不定时举办，无固定结束日期"
    ],
    [
     "玩法",
     "在 Telegram 频道 Betroia MX 用表情投票做预测互动，例如 2026-12-10「Cruz Azul vs. Chivas｜Final de ida」首球预测；之后在频道里发布兑换码，发放每期 1,000 份免费旋转"
    ],
    [
     "道具 72172",
     "Free spins1*20；2026-11-24 起有派彩"
    ],
    [
     "来源",
     "运营看板「活动数据明细」（2026-12-12 新增单列，分组：限时）"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "caption": "道具",
      "cols": [
       "道具名称",
       "渠道",
       "发放方式"
      ],
      "rows": [
       [
        "Free spins1*20",
        "Telegram 频道 Betroia MX",
        "频道内发布兑换码，发放每期 1,000 份"
       ]
      ]
     }
    ]
   ],
   "exposure": []
  },
  {
   "id": "tadadaily",
   "name": "TADA 圣诞日竞标赛",
   "status": "ended",
   "cfg": [
    {
     "label": "竞标赛配置 · 活动ID 312",
     "id": "312"
    },
    {
     "label": "配置记录ID · TADA 圣诞日竞标赛",
     "id": "6b0591e15ea376a6f833ac37"
    },
    {
     "label": "线下活动",
     "id": "6b0673be103ce42f044fd8a8"
    }
   ],
   "ledger": [
    {
     "id": "80",
     "label": ""
    }
   ],
   "cat": "竞标赛",
   "sub": "每日独立结算 · 前 50 名",
   "closed": "2026-12-10 23:55",
   "period": "已下线",
   "start": "2026-11-26 00:00",
   "end": "2026-12-10 23:55",
   "summary": "每日前 50 名，第 1 名 3,000 MXN，每日合计 20,000 MXN",
   "wager": "1 倍",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "20,000",
     "l": "每日奖池（MXN）"
    },
    {
     "v": "50 名",
     "l": "每日获奖名额"
    },
    {
     "v": "3,000",
     "l": "第 1 名奖金（MXN）"
    }
   ],
   "props": [
    [
     "活动时间",
     "2026-11-26 00:00 – 2026-12-10 23:59（墨西哥时间）"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "caption": "比赛配置",
      "cols": [
       "配置项",
       "设置"
      ],
      "rows": [
       [
        "活动类型",
        "站内竞标赛"
       ],
       [
        "比赛周期",
        "自然日"
       ],
       [
        "日期类型",
        "循环日期"
       ],
       [
        "排名积分计算方式",
        "有效投注"
       ],
       [
        "参与对象",
        "全量用户"
       ],
       [
        "积分游戏类型",
        "游戏厂商"
       ],
       [
        "游戏列表",
        "[10008]Tada"
       ],
       [
        "积分计算单笔最低投注金额",
        "2.00 MXN"
       ],
       [
        "曝光游戏配置",
        "[1008226]Fortune Coins 2 等共 286 款"
       ]
      ]
     }
    ],
    [
     "table",
     {
      "cols": [
       "排名",
       "获奖人数",
       "每人奖金（MXN）",
       "该排名区间奖金小计（MXN）"
      ],
      "rows": [
       [
        "第1名",
        "1人",
        "3,000",
        "3,000"
       ],
       [
        "第2名",
        "1人",
        "2,000",
        "2,000"
       ],
       [
        "第3名",
        "1人",
        "1,500",
        "1,500"
       ],
       [
        "第4–5名",
        "2人",
        "1,000",
        "2,000"
       ],
       [
        "第6–10名",
        "5人",
        "500",
        "2,500"
       ],
       [
        "第11–20名",
        "10人",
        "300",
        "3,000"
       ],
       [
        "第21–50名",
        "30人",
        "200",
        "6,000"
       ],
       [
        "每日合计",
        "50人",
        "—",
        "20,000"
       ]
      ],
      "caption": "每日奖金表"
     }
    ]
   ]
  },
  {
   "id": "ppweek",
   "name": "PP圣诞周竞标赛（站外）",
   "status": "ended",
   "cfg": [],
   "ledger": [],
   "cat": "竞标赛",
   "sub": "",
   "closed": "2026-11-25 23:59",
   "period": "已下线",
   "start": "2026-11-19 00:00",
   "end": "2026-11-25 23:59",
   "summary": "活动页显示奖池 $270,000.00",
   "wager": "—",
   "wagerType": "",
   "facts": [],
   "props": [
    [
     "上线时间",
     "2026-11-19 00:00（墨西哥时间）"
    ],
    [
     "活动页显示奖池",
     "$270,000.00"
    ]
   ],
   "blocks": []
  },
  {
   "id": "newwheel",
   "name": "新人转盘",
   "status": "ended",
   "cfg": [
    {
     "label": "系统活动配置 · 活动ID 18",
     "id": "18",
     "rec": "6a3e58704bcbe8a4a2f6ab35"
    }
   ],
   "ledger": [
    {
     "id": "16",
     "label": ""
    }
   ],
   "cat": "新人活动",
   "sub": "",
   "closed": "2026-11-06 02:08",
   "period": "已下线",
   "summary": "新用户转盘，幸运值换转盘次数",
   "wager": "8 倍",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "8 倍",
     "l": "打码"
    },
    {
     "v": "无需充值",
     "l": "参加条件"
    }
   ],
   "props": [
    [
     "是否需要充值",
     "否"
    ],
    [
     "奖池适用游戏",
     "休闲 / 体育 / 老虎机 / 自研游戏"
    ],
    [
     "KYC 认证领奖",
     "关闭"
    ],
    [
     "同设备参与限制",
     "1（2026-10-24 开启）"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "cols": [
       "转盘次数",
       "需要幸运值"
      ],
      "rows": [
       [
        "1",
        "3"
       ],
       [
        "2",
        "6"
       ],
       [
        "3",
        "10"
       ]
      ],
      "caption": "转盘次数与所需幸运值"
     }
    ],
    [
     "table",
     {
      "cols": [
       "排序",
       "权重",
       "奖励金额（MXN）",
       "客户端显示金额（MXN）"
      ],
      "rows": [
       [
        "1",
        "0",
        "0.10~1.00",
        "0.10~1.00"
       ],
       [
        "2",
        "0",
        "0.50~1.50",
        "0.50~1.50"
       ],
       [
        "3",
        "0",
        "1.00~2.00",
        "1.00~2.00"
       ],
       [
        "4",
        "50",
        "1.50~2.50",
        "1.50~2.50"
       ],
       [
        "5",
        "35",
        "2.00~3.00",
        "2.00~3.00"
       ],
       [
        "6",
        "15",
        "2.50~3.50",
        "2.50~7.00"
       ],
       [
        "7",
        "0",
        "7.00~8.00",
        "7.00~17.00"
       ],
       [
        "8",
        "0",
        "17.00~18.00",
        "17.00~77.00"
       ],
       [
        "9",
        "0",
        "77.00~88.00",
        "77.00~177.00"
       ]
      ],
      "caption": "奖励配置"
     }
    ],
    [
     "table",
     {
      "cols": [
       "任务",
       "奖励幸运值"
      ],
      "rows": [
       [
        "绑定手机号",
        "3"
       ],
       [
        "绑定邮箱",
        "3"
       ],
       [
        "APP登录",
        "4"
       ]
      ],
      "caption": "获取幸运值的任务"
     }
    ]
   ]
  },
  {
   "id": "task7",
   "name": "7天新手任务",
   "status": "ended",
   "cfg": [
    {
     "label": "系统活动配置 · 活动ID 80",
     "id": "80",
     "rec": "6a3e58714bcbe8a4a2f6ab5c"
    }
   ],
   "ledger": [
    {
     "id": "99",
     "label": ""
    }
   ],
   "cat": "新人活动",
   "sub": "7 天新手任务",
   "closed": "2026-11-06 02:08",
   "period": "已下线",
   "summary": "7 天，每天基础任务 + 进阶任务",
   "wager": "8 倍",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "7 天",
     "l": "任务周期"
    },
    {
     "v": "8 倍",
     "l": "打码"
    },
    {
     "v": "老虎机",
     "l": "适用游戏"
    }
   ],
   "props": [],
   "blocks": [
    [
     "table",
     {
      "cols": [
       "排序",
       "任务指定日",
       "任务类型",
       "任务",
       "奖励金额（MXN）"
      ],
      "rows": [
       [
        "1",
        "第1天",
        "基础任务",
        "任务当日单笔充值金额",
        "1"
       ],
       [
        "2",
        "第1天",
        "进阶任务",
        "当日投注",
        "1"
       ],
       [
        "3",
        "第2天",
        "基础任务",
        "当日存款笔数",
        "1"
       ],
       [
        "4",
        "第2天",
        "进阶任务",
        "当日投注",
        "1"
       ],
       [
        "5",
        "第3天",
        "基础任务",
        "绑定手机",
        "0.5"
       ],
       [
        "6",
        "第3天",
        "进阶任务",
        "当日投注",
        "1.5"
       ],
       [
        "7",
        "第4天",
        "基础任务",
        "绑定邮箱",
        "0.6"
       ],
       [
        "8",
        "第4天",
        "进阶任务",
        "任务当日单笔充值金额",
        "1"
       ],
       [
        "9",
        "第5天",
        "基础任务",
        "邀请有效用户人数",
        "5"
       ],
       [
        "10",
        "第5天",
        "进阶任务",
        "当日投注",
        "1.5"
       ],
       [
        "11",
        "第6天",
        "基础任务",
        "提现次数",
        "0.5"
       ],
       [
        "12",
        "第6天",
        "进阶任务",
        "任务当日单笔充值金额",
        "1.5"
       ],
       [
        "13",
        "第7天",
        "基础任务",
        "任务当日单笔充值金额",
        "3"
       ],
       [
        "14",
        "第7天",
        "进阶任务",
        "当日投注",
        "3"
       ]
      ],
      "caption": "任务与奖励"
     }
    ]
   ]
  },
  {
   "id": "flipcard",
   "name": "幸运翻卡",
   "status": "ended",
   "cfg": [
    {
     "label": "系统活动配置 · 活动ID 92",
     "id": "92",
     "rec": "6a3e58714bcbe8a4a2f6ab5e"
    }
   ],
   "ledger": [
    {
     "id": "125",
     "label": "钻石"
    },
    {
     "id": "126",
     "label": "宝箱"
    }
   ],
   "cat": "日常活动",
   "sub": "",
   "closed": "2026-11-06 02:08",
   "period": "已下线",
   "summary": "翻卡获得钥匙 / 钻石，兑换奖金与奖池比例",
   "wager": "—",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "100,000~120,000",
     "l": "奖池金额（MXN）"
    },
    {
     "v": "VIP3",
     "l": "每日免费翻卡条件"
    },
    {
     "v": "1 次",
     "l": "每日翻卡次数"
    }
   ],
   "props": [
    [
     "第三张钻石卡获取条件",
     "好友累计投注 ≥ 500 MXN；好友累计充值 ≥ 100 MXN"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "cols": [
       "翻卡排序",
       "钥匙",
       "钻石",
       "道具",
       "谢谢惠顾"
      ],
      "rows": [
       [
        "1",
        "30%",
        "5%",
        "35%（50 VIP Points）",
        "30%"
       ],
       [
        "2",
        "30%",
        "5%",
        "35%（50 VIP Points）",
        "30%"
       ],
       [
        "3",
        "30%",
        "5%",
        "35%（50 VIP Points）",
        "30%"
       ],
       [
        "4",
        "30%",
        "5%",
        "35%（50 VIP Points）",
        "30%"
       ],
       [
        "5",
        "30%",
        "5%",
        "35%（50 VIP Points）",
        "30%"
       ],
       [
        "6",
        "30%",
        "5%",
        "35%（50 VIP Points）",
        "30%"
       ]
      ],
      "caption": "每张卡的概率"
     }
    ],
    [
     "table",
     {
      "cols": [
       "钥匙兑换奖金金额（MXN）",
       "条件关系",
       "获取限制条件"
      ],
      "rows": [
       [
        "1~3",
        "满足所有条件",
        "VIP≥1"
       ],
       [
        "5~10",
        "满足所有条件",
        "累计充值≥50 MXN；邀请好友≥1"
       ],
       [
        "10~30",
        "满足所有条件",
        "好友累计投注≥200；好友累计充值≥50；VIP≥2"
       ],
       [
        "50~100",
        "满足所有条件",
        "邀请好友≥2；好友累计投注≥500；好友累计充值≥150；VIP≥2"
       ],
       [
        "100~150",
        "满足所有条件",
        "邀请好友≥2；好友累计投注≥1,500；好友累计充值≥300；VIP≥2"
       ],
       [
        "150~300",
        "满足所有条件",
        "邀请好友≥2；好友累计投注≥5,000；好友累计充值≥1,000；VIP≥2"
       ],
       [
        "300~1,777",
        "满足所有条件",
        "邀请好友≥100；好友累计投注≥999999999.00；好友累计充值≥99999999.00；VIP≥15"
       ]
      ],
      "caption": "钥匙兑换奖金"
     }
    ],
    [
     "table",
     {
      "cols": [
       "钻石兑换奖池比例",
       "条件关系",
       "获取限制条件"
      ],
      "rows": [
       [
        "0.05%~0.10%",
        "满足所有条件",
        "VIP≥1"
       ],
       [
        "0.10%~0.20%",
        "满足所有条件",
        "好友累计投注≥1,500；好友累计充值≥300；VIP≥2"
       ],
       [
        "0.20%~0.50%",
        "满足所有条件",
        "邀请有效好友≥3；好友累计投注≥5,000；好友累计充值≥1,000；VIP≥2"
       ],
       [
        "0.50%~1.00%",
        "满足所有条件",
        "邀请有效好友≥5；好友累计投注≥15,000；好友累计充值≥3,000；VIP≥2"
       ],
       [
        "1.00%~100.00%",
        "满足所有条件",
        "累计充值≥999,999,999；累计投注≥1,000,000；邀请有效好友≥99,999；好友累计投注≥1,000,000；好友累计充值≥1,000,000；VIP≥15"
       ]
      ],
      "caption": "钻石兑换奖池比例"
     }
    ]
   ]
  },
  {
   "id": "relief",
   "name": "救济金-投充比救济",
   "status": "ended",
   "cfg": [
    {
     "label": "系统活动配置 · 活动ID 19",
     "id": "19",
     "rec": "6a3e58704bcbe8a4a2f6ab36"
    }
   ],
   "ledger": [
    {
     "id": "15",
     "label": ""
    }
   ],
   "cat": "日常活动",
   "sub": "投充比救济金",
   "closed": "2026-11-02 01:20",
   "period": "已下线",
   "summary": "按投注充值比发放随机比例救济金",
   "wager": "8 倍",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "8 倍",
     "l": "打码"
    },
    {
     "v": "1440 分钟",
     "l": "领取限时"
    },
    {
     "v": "2",
     "l": "触发条件（MXN）"
    }
   ],
   "props": [
    [
     "参加方式",
     "第一笔充值后参与"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "cols": [
       "投注充值比",
       "随机奖励比例",
       "奖励上限（MXN）",
       "条件关系"
      ],
      "rows": [
       [
        "101%",
        "25%~30%",
        "50",
        "达到该档"
       ],
       [
        "250%",
        "20%~25%",
        "50",
        "达到该档"
       ],
       [
        "400%",
        "15%~20%",
        "50",
        "达到该档"
       ],
       [
        "550%",
        "10%~15%",
        "50",
        "达到该档"
       ]
      ],
      "caption": "投注充值比档位"
     }
    ]
   ]
  },
  {
   "id": "slotday",
   "name": "老虎机竞标赛",
   "status": "ended",
   "cfg": [
    {
     "label": "竞标赛配置 · 活动ID 312",
     "id": "312"
    },
    {
     "label": "配置记录ID · 老虎机竞标赛",
     "id": "6a8dcf993d9ff3fe76754b0f"
    }
   ],
   "ledger": [
    {
     "id": "80",
     "label": ""
    }
   ],
   "cat": "竞标赛",
   "sub": "老虎机日竞标赛",
   "closed": "2026-11-02 01:20",
   "period": "已下线",
   "summary": "按排名发放固定奖金，第 1 名 1,777 MXN",
   "wager": "1 倍",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "1 倍",
     "l": "打码"
    },
    {
     "v": "不限",
     "l": "适用游戏"
    },
    {
     "v": "1,777",
     "l": "第 1 名奖金（MXN）"
    }
   ],
   "props": [],
   "blocks": [
    [
     "table",
     {
      "caption": "比赛配置",
      "cols": [
       "配置项",
       "设置"
      ],
      "rows": [
       [
        "活动类型",
        "站内竞标赛"
       ],
       [
        "比赛周期",
        "自然日"
       ],
       [
        "日期类型",
        "循环日期"
       ],
       [
        "排名积分计算方式",
        "有效投注"
       ],
       [
        "参与对象",
        "全量用户"
       ],
       [
        "积分游戏类型",
        "游戏类型"
       ],
       [
        "游戏列表",
        "老虎机-Slots Games"
       ],
       [
        "积分计算单笔最低投注金额",
        "1.00 MXN"
       ],
       [
        "曝光游戏配置",
        "[104102002]#Luxury Life 等共 4,729 款"
       ]
      ]
     }
    ],
    [
     "table",
     {
      "cols": [
       "排名",
       "固定奖金（MXN）"
      ],
      "rows": [
       [
        "1",
        "1777"
       ],
       [
        "2",
        "877"
       ],
       [
        "3",
        "777"
       ],
       [
        "4",
        "677"
       ],
       [
        "5",
        "577"
       ],
       [
        "6",
        "477"
       ],
       [
        "7",
        "377"
       ],
       [
        "8",
        "277"
       ],
       [
        "9",
        "177"
       ],
       [
        "10",
        "87"
       ],
       [
        "20",
        "77"
       ],
       [
        "40",
        "57"
       ],
       [
        "70",
        "47"
       ],
       [
        "100",
        "27"
       ]
      ],
      "caption": "排名与固定奖金"
     }
    ]
   ]
  },
  {
   "id": "slotweek",
   "name": "老虎机周竞标赛",
   "status": "ended",
   "cfg": [
    {
     "label": "竞标赛配置 · 活动ID 312",
     "id": "312"
    },
    {
     "label": "配置记录ID · 老虎机周竞标赛",
     "id": "6a8dd1e73d9ff3fe76754b14"
    }
   ],
   "ledger": [
    {
     "id": "80",
     "label": ""
    }
   ],
   "cat": "竞标赛",
   "sub": "",
   "closed": "2026-11-02 01:20",
   "period": "已下线",
   "summary": "按排名发放固定奖金，第 1 名 4,777 MXN",
   "wager": "1 倍",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "1 倍",
     "l": "打码"
    },
    {
     "v": "不限",
     "l": "适用游戏"
    },
    {
     "v": "4,777",
     "l": "第 1 名奖金（MXN）"
    }
   ],
   "props": [],
   "blocks": [
    [
     "table",
     {
      "caption": "比赛配置",
      "cols": [
       "配置项",
       "设置"
      ],
      "rows": [
       [
        "活动类型",
        "站内竞标赛"
       ],
       [
        "比赛周期",
        "自然周"
       ],
       [
        "排名积分计算方式",
        "有效投注"
       ],
       [
        "奖金结算时间",
        "每周一 0时"
       ],
       [
        "参与对象",
        "全量用户"
       ],
       [
        "积分游戏类型",
        "游戏类型"
       ],
       [
        "游戏列表",
        "老虎机-Slots Games"
       ],
       [
        "积分计算单笔最低投注金额",
        "1.00 MXN"
       ],
       [
        "曝光游戏配置",
        "[104102002]#Luxury Life 等共 4,729 款"
       ]
      ]
     }
    ],
    [
     "table",
     {
      "cols": [
       "排名",
       "固定奖金（MXN）"
      ],
      "rows": [
       [
        "1",
        "4777"
       ],
       [
        "2",
        "2777"
       ],
       [
        "3",
        "1777"
       ],
       [
        "4",
        "1577"
       ],
       [
        "5",
        "1277"
       ],
       [
        "6",
        "1077"
       ],
       [
        "7",
        "877"
       ],
       [
        "8",
        "677"
       ],
       [
        "9",
        "477"
       ],
       [
        "10",
        "277"
       ],
       [
        "20",
        "177"
       ],
       [
        "40",
        "157"
       ],
       [
        "70",
        "107"
       ],
       [
        "100",
        "77"
       ]
      ],
      "caption": "排名与固定奖金"
     }
    ]
   ]
  },
  {
   "id": "rgday",
   "name": "RG厂商日比赛",
   "status": "ended",
   "cfg": [
    {
     "label": "竞标赛配置 · 活动ID 312",
     "id": "312"
    },
    {
     "label": "配置记录ID · RG厂商日比赛",
     "id": "6a461e844215517a7d424692"
    },
    {
     "label": "配置记录ID · RG日竞标赛",
     "id": "6a4bc5da351d32b0504397a8"
    }
   ],
   "ledger": [
    {
     "id": "80",
     "label": ""
    }
   ],
   "cat": "竞标赛",
   "sub": "RG日竞标赛",
   "closed": "2026-11-02 01:00",
   "period": "已下线",
   "summary": "按排名发放固定奖金，第 1 名 977 MXN",
   "wager": "1 倍",
   "wagerType": "奖励打码",
   "facts": [
    {
     "v": "1 倍",
     "l": "打码"
    },
    {
     "v": "仅限老虎机",
     "l": "适用游戏"
    },
    {
     "v": "977",
     "l": "第 1 名奖金（MXN）"
    }
   ],
   "props": [],
   "blocks": [
    [
     "table",
     {
      "caption": "比赛配置 · RG厂商日比赛",
      "cols": [
       "配置项",
       "设置"
      ],
      "rows": [
       [
        "活动类型",
        "站内竞标赛"
       ],
       [
        "比赛周期",
        "自然日"
       ],
       [
        "日期类型",
        "循环日期"
       ],
       [
        "排名积分计算方式",
        "有效投注"
       ],
       [
        "参与对象",
        "全量用户"
       ],
       [
        "积分游戏类型",
        "游戏列表"
       ],
       [
        "游戏列表",
        "[3010013]Aquarius Fortune Wheel 等共 61 款"
       ],
       [
        "积分计算单笔最低投注金额",
        "1.00 MXN"
       ],
       [
        "曝光游戏配置",
        "[3010013]Aquarius Fortune Wheel 等共 61 款"
       ]
      ]
     }
    ],
    [
     "table",
     {
      "caption": "比赛配置 · RG日竞标赛",
      "cols": [
       "配置项",
       "设置"
      ],
      "rows": [
       [
        "活动类型",
        "站内竞标赛"
       ],
       [
        "比赛周期",
        "自然日"
       ],
       [
        "日期类型",
        "循环日期"
       ],
       [
        "排名积分计算方式",
        "投注积分"
       ],
       [
        "参与对象",
        "全量用户"
       ],
       [
        "连胜奖励",
        "连续获胜 5 次，奖励 15 分"
       ],
       [
        "连败奖励",
        "连续失败 10 次，奖励 5 分"
       ],
       [
        "单场胜利",
        "每场积分 =（获胜金额 / 投注金额）× 1"
       ],
       [
        "单场上限",
        "最高不超过 0 分"
       ],
       [
        "积分计算周期",
        "100 次投注计算为 1 轮"
       ],
       [
        "积分游戏类型",
        "游戏厂商"
       ],
       [
        "游戏列表",
        "[30010]Rectangle"
       ],
       [
        "积分计算单笔最低投注金额",
        "1.00 MXN"
       ],
       [
        "曝光游戏配置",
        "[3010063]Aries Reactor of Fortune 等共 61 款"
       ],
       [
        "奖励打码倍数",
        "1 倍"
       ]
      ]
     }
    ],
    [
     "table",
     {
      "cols": [
       "排名",
       "固定奖金（MXN）"
      ],
      "rows": [
       [
        "1",
        "977"
       ],
       [
        "2",
        "877"
       ],
       [
        "3",
        "577"
       ],
       [
        "4",
        "477"
       ],
       [
        "5",
        "377"
       ],
       [
        "6",
        "277"
       ],
       [
        "7",
        "177"
       ],
       [
        "8",
        "97"
       ],
       [
        "9",
        "87"
       ],
       [
        "10",
        "77"
       ],
       [
        "20",
        "57"
       ],
       [
        "40",
        "47"
       ],
       [
        "70",
        "27"
       ],
       [
        "100",
        "17"
       ]
      ],
      "caption": "排名与固定奖金"
     }
    ]
   ]
  },
  {
   "id": "ppxmas",
   "name": "PP圣诞嘉年华竞标赛",
   "status": "limited",
   "cfg": [],
   "ledger": [],
   "cat": "竞标赛",
   "sub": "Pragmatic Play 厂商竞标赛 · 每周独立排名 · 每期前 200 名",
   "period": "2026-12-17 00:00 – 2026-12-30 23:59（墨西哥时间）",
   "start": "2026-12-17 00:00",
   "end": "2026-12-30 23:59",
   "summary": "两期共 400 个获奖名额，现金总奖池 80,000 MXN，按总旋转次数排名",
   "wager": "—",
   "facts": [
    {
     "v": "80,000",
     "l": "现金总奖池（MXN）"
    },
    {
     "v": "400 名",
     "l": "获奖名额",
     "d": "每期 200 名，共 2 期"
    },
    {
     "v": "30,000 / 50,000",
     "l": "每周奖池（MXN）",
     "d": "第 1 周 / 第 2 周"
    },
    {
     "v": "4,500 / 7,500",
     "l": "第 1 名奖金（MXN）",
     "d": "第 1 周 / 第 2 周"
    }
   ],
   "props": [
    [
     "活动时间",
     "2026-12-17 00:00 – 2026-12-30 23:59（墨西哥时间）"
    ],
    [
     "前端开启时间",
     "2026-12-16 23:13（墨西哥时间），前端已可看到活动"
    ],
    [
     "上线时间",
     "2026-12-17 00:00（墨西哥时间）开始参与"
    ],
    [
     "第1周",
     "2026-12-17 00:00 – 2026-12-23 23:59（墨西哥时间），奖池 30,000 MXN"
    ],
    [
     "第2周",
     "2026-12-24 00:00 – 2026-12-30 23:59（墨西哥时间），奖池 50,000 MXN"
    ],
    [
     "排名规则",
     "获奖排名依据玩家在竞标赛期间的总旋转次数（TOTAL NUMBER OF SPINS）决定。每周独立排行榜，并重新计算排名及奖励。"
    ],
    [
     "积分计算",
     "积分等于玩家在竞标赛期间进行的所有旋转次数。每次奖励游戏或免费旋转功能均计为一次（1次）旋转。"
    ],
    [
     "最低投注",
     "本次活动没有最低投注金额要求。"
    ],
    [
     "同分规则",
     "若两名或多名玩家在排行榜上的积分相同，则先达到该积分的玩家排名较高。"
    ],
    [
     "排行榜",
     "竞标赛排行榜将在符合活动资格的游戏中显示，并实时更新。"
    ],
    [
     "公平审查",
     "Pragmatic Play 保留全面审查玩家活动的权利，以识别任何潜在滥用行为并确保活动公平。如发现任何滥用行为，Pragmatic Play 保留取消获奖玩家已获奖金的权利。"
    ],
    [
     "活动变更",
     "Pragmatic Play 保留随时修改、暂停或取消本次活动且无需事先通知的权利。"
    ],
    [
     "方案来源",
     "Pragmatic Play 厂商方案，原文含英文、西班牙语和中文版"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "caption": "每周奖金分配表",
      "cols": [
       "排名",
       "获奖人数",
       "第1周每人奖金（MXN）",
       "第2周每人奖金（MXN）"
      ],
      "rows": [
       [
        "第1名",
        "1人",
        "4,500",
        "7,500"
       ],
       [
        "第2名",
        "1人",
        "3,000",
        "5,000"
       ],
       [
        "第3名",
        "1人",
        "2,260",
        "3,740"
       ],
       [
        "第4–5名",
        "2人",
        "1,120",
        "1,880"
       ],
       [
        "第6–10名",
        "5人",
        "600",
        "1,000"
       ],
       [
        "第11–20名",
        "10人",
        "320",
        "480"
       ],
       [
        "第21–50名",
        "30人",
        "160",
        "240"
       ],
       [
        "第51–100名",
        "50人",
        "60",
        "100"
       ],
       [
        "第101–200名",
        "100人",
        "40",
        "80"
       ],
       [
        "每期合计",
        "200人",
        "30,000",
        "50,000"
       ]
      ]
     }
    ],
    [
     "table",
     {
      "caption": "参与游戏（20 款）",
      "cols": [
       "序号",
       "游戏"
      ],
      "rows": [
       [
        "1",
        "Gates of Olympus Xmas 1000"
       ],
       [
        "2",
        "Sweet Bonanza Xmas 2500"
       ],
       [
        "3",
        "Sugar Rush Xmas"
       ],
       [
        "4",
        "Sweet Bonanza Xmas"
       ],
       [
        "5",
        "Big Bass Christmas Blast 1000"
       ],
       [
        "6",
        "Joker's Jewels"
       ],
       [
        "7",
        "Gold Party"
       ],
       [
        "8",
        "Joker's Jewels Cash"
       ],
       [
        "9",
        "Aztec Gems"
       ],
       [
        "10",
        "Joker's Jewels Wild"
       ],
       [
        "11",
        "Gates of Olympus Super Scatter"
       ],
       [
        "12",
        "Joker's Jewels Hot"
       ],
       [
        "13",
        "Aztec Gems Megaways"
       ],
       [
        "14",
        "Super Joker"
       ],
       [
        "15",
        "Gates of Olympus 2500"
       ],
       [
        "16",
        "Sweet Bonanza 1000"
       ],
       [
        "17",
        "Gates of Olympus 1000"
       ],
       [
        "18",
        "Sugar Rush Super Scatter"
       ],
       [
        "19",
        "Sugar Rush 1000"
       ],
       [
        "20",
        "Sugar Megarush"
       ]
      ]
     }
    ]
   ],
   "exposure": [
    {
     "type": "首页轮播",
     "place": "首页 排序2",
     "g": "首页",
     "thumb": "assets/banners/b_0_2p-es-pp80.webp"
    }
   ]
  },
  {
   "id": "xmasny",
   "name": "2026圣诞点灯",
   "status": "limited",
   "cfg": [
    {
     "label": "优惠活动配置 · 活动ID 317",
     "id": "317"
    }
   ],
   "ledger": [],
   "cat": "节日活动",
   "sub": "西语名称 ENCIENDE EL ÁRBOL DE NAVIDAD · 每日任务与签到集雪花，按顺序点亮 12 盏灯",
   "period": "2026-12-16 00:00 – 2026-12-27 23:59（墨西哥时间）",
   "start": "2026-12-16 00:00",
   "end": "2026-12-27 23:59",
   "summary": "集雪花点亮圣诞树 12 盏灯，每盏 3–12 片雪花（四档）、须按顺序点亮，点亮后自动发放对应奖励",
   "wager": "8 倍",
   "facts": [
    {
     "v": "12 盏",
     "l": "圣诞树灯",
     "d": "每盏 3–12 片雪花，按顺序点亮，不能跳灯"
    },
    {
     "v": "72 片",
     "l": "点满所需雪花",
     "d": "3 / 4 / 5 / 12 片四档，每档 3 盏"
    },
    {
     "v": "6 + 12",
     "l": "雪花来源",
     "d": "6 个每日任务 + 12 天签到"
    },
    {
     "v": "8 倍",
     "l": "奖励打码"
    }
   ],
   "props": [
    [
     "前端开启时间",
     "2026-12-15 08:42（墨西哥时间），前端已可看到活动"
    ],
    [
     "实际参与时间",
     "2026-12-16 00:00 – 2026-12-27 23:59（墨西哥时间）"
    ],
    [
     "领奖截止",
     "2026-12-27（墨西哥时间）"
    ],
    [
     "点灯规则",
     "共 12 盏灯，每盏需要 3 到 12 片雪花，分四档：第 1–3 盏各 3 片、第 4–6 盏各 4 片、第 7–9 盏各 5 片、第 10–12 盏各 12 片，点满 12 盏共 72 片；须按顺序点亮，不能跳灯，点亮后自动发放该盏奖励"
    ],
    [
     "雪花来源",
     "6 个每日任务（每日按盘口时区重新计算）＋ 12 天签到（每天 1 片，不需要连续签到）"
    ],
    [
     "投注任务统计游戏",
     "老虎机、休闲游戏、自研游戏"
    ],
    [
     "奖励打码",
     "8 倍"
    ],
    [
     "参与端",
     "iOS、Android、PC"
    ],
    [
     "活动类型",
     "只做圣诞（原「圣诞点灯&元旦烟花」方案的元旦烟花部分不做）"
    ]
   ],
   "blocks": [
    [
     "table",
     {
      "caption": "12 盏灯奖励",
      "cols": [
       "灯位",
       "奖励",
       "道具",
       "消耗雪花"
      ],
      "rows": [
       [
        "第 1 盏",
        "存款券 +15%",
        "道具 72434",
        "3"
       ],
       [
        "第 2 盏",
        "免费投注券 MX$10",
        "道具 72443",
        "3"
       ],
       [
        "第 3 盏",
        "MX$0.5 免费旋转 × 5（RG 游戏）",
        "道具 72437",
        "3"
       ],
       [
        "第 4 盏",
        "MX$0.6 免费旋转 × 5（PP 游戏）",
        "道具 72438",
        "4"
       ],
       [
        "第 5 盏",
        "存款券 +25%",
        "道具 72435",
        "4"
       ],
       [
        "第 6 盏",
        "MX$0.5 免费旋转 × 10（RG 游戏）",
        "道具 72439",
        "4"
       ],
       [
        "第 7 盏",
        "免费投注券 MX$20",
        "道具 72444",
        "5"
       ],
       [
        "第 8 盏",
        "MX$0.6 免费旋转 × 10（PP 游戏）",
        "道具 72440",
        "5"
       ],
       [
        "第 9 盏",
        "MX$0.6 免费旋转 × 20（PP 游戏）",
        "道具 72441",
        "5"
       ],
       [
        "第 10 盏",
        "存款券 +50%",
        "道具 72436",
        "12"
       ],
       [
        "第 11 盏",
        "MX$0.6 免费旋转 × 50（PP 游戏）",
        "道具 72442",
        "12"
       ],
       [
        "第 12 盏",
        "免费投注券 MX$50",
        "道具 72445",
        "12"
       ]
      ]
     }
    ],
    [
     "table",
     {
      "caption": "每日任务（雪花）",
      "cols": [
       "序号",
       "任务",
       "奖励雪花"
      ],
      "rows": [
       [
        "1",
        "单次充值 ≥ 100 MXN",
        "1"
       ],
       [
        "2",
        "当日累计存款 ≥ 500 MXN",
        "1"
       ],
       [
        "3",
        "当日累计有效投注 ≥ 10 MXN（老虎机、休闲游戏、自研游戏）",
        "1"
       ],
       [
        "4",
        "当日累计有效投注 ≥ 300 MXN（老虎机、休闲游戏、自研游戏）",
        "1"
       ],
       [
        "5",
        "当日累计有效投注 ≥ 500 MXN（老虎机、休闲游戏、自研游戏）",
        "1"
       ],
       [
        "6",
        "当日邀请有效好友 ≥ 1 人",
        "2"
       ]
      ]
     }
    ],
    [
     "table",
     {
      "caption": "签到（雪花）",
      "cols": [
       "签到天数",
       "奖励",
       "发放方式"
      ],
      "rows": [
       [
        "第 1–12 天",
        "每天 1 片雪花",
        "签到后自动到账（不需要连续签到）"
       ]
      ]
     }
    ]
   ],
   "exposure": [
    {
     "type": "首页轮播",
     "place": "首页 排序1",
     "g": "首页",
     "thumb": "assets/banners/b_0_1x-es-x317.webp"
    },
    {
     "type": "活动页",
     "place": "线下活动列表 排序1",
     "g": "线下活动列表",
     "thumb": "assets/banners/off-xmasny-es-x317.webp"
    },
    {
     "type": "侧边栏",
     "place": "侧边栏菜单代理图",
     "g": "侧边栏",
     "thumb": "assets/banners/side_xmas-es-x317.webp"
    },
    {
     "type": "侧边栏",
     "place": "侧边菜单栏_安卓 菜单代理图",
     "g": "侧边栏",
     "thumb": "assets/banners/side_and_xmas-es-x317.webp"
    },
    {
     "type": "侧边栏",
     "place": "侧边菜单栏_IOS 菜单代理图",
     "g": "侧边栏",
     "thumb": "assets/banners/side_ios_xmas-es-x317.webp"
    },
    {
     "type": "侧边栏",
     "place": "侧边菜单栏_安卓Lite 菜单代理图",
     "g": "侧边栏",
     "thumb": "assets/banners/side_lite_xmas-es-x317.webp"
    },
    {
     "type": "弹窗",
     "place": "系统弹窗·已登录 + 未登录",
     "g": "弹窗",
     "thumb": "assets/banners/pop_xmasny-es-x317.webp"
    }
   ],
   "wagerType": "奖励打码"
  }
 ],
 "log": [
  {
   "id": "L60",
   "d": "2026-12-16",
   "tm": "23:52",
   "tag": "更新",
   "acts": [],
   "extra": [
    "系统活动前台排序调整"
   ],
   "lines": [
    "APP下载登录奖励排第一，其后为新用户活动、常规活动和 VIP 活动"
   ],
   "note": "",
   "tables": [
    {
     "caption": "系统活动排序（调整后）",
     "cols": [
      "排序",
      "活动ID",
      "活动"
     ],
     "rows": [
      [
       "1",
       "26",
       "APP下载登录奖励"
      ],
      [
       "2",
       "13",
       "新首充活动"
      ],
      [
       "3",
       "47",
       "新人七日签到"
      ],
      [
       "4",
       "94",
       "新用户日亏损返现"
      ],
      [
       "5",
       "5",
       "幸运转盘"
      ],
      [
       "6",
       "20",
       "扭蛋活动"
      ],
      [
       "7",
       "16",
       "日亏损返现"
      ],
      [
       "8",
       "31",
       "VIP-升级奖励"
      ],
      [
       "9",
       "27",
       "VIP-日投注返利"
      ],
      [
       "10",
       "42",
       "VIP-周亏损返利"
      ],
      [
       "11",
       "25",
       "VIP-月固定工资"
      ],
      [
       "12",
       "76",
       "VIP活动-体育周返利"
      ]
     ]
    }
   ],
   "view": {
    "groups": [
     {
      "c": "排序",
      "items": [
       {
        "t": "APP下载登录奖励排第一，其后为新用户活动、常规活动和 VIP 活动"
       }
      ]
     }
    ]
   },
   "backendOp": "TOPevan",
   "larkOp": ""
  },
  {
   "id": "L59",
   "d": "2026-12-16",
   "tm": "23:45",
   "tag": "更新",
   "acts": [],
   "extra": [
    "线下活动前台排序调整"
   ],
   "lines": [
    "按玩家从进站到留存的顺序排列，新用户活动靠前",
    "7、11 预留给后续新活动"
   ],
   "note": "",
   "tables": [
    {
     "caption": "线下活动排序（调整后）",
     "cols": [
      "排序",
      "活动"
     ],
     "rows": [
      [
       "1",
       "2026圣诞点灯"
      ],
      [
       "2",
       "TADA竞标赛 jackpot"
      ],
      [
       "3",
       "PP圣诞竞标赛2026"
      ],
      [
       "4",
       "新首充活动"
      ],
      [
       "5",
       "新人七日签到"
      ],
      [
       "6",
       "新用户日亏损返现"
      ],
      [
       "8",
       "7日循环签到"
      ],
      [
       "9",
       "幸运转盘"
      ],
      [
       "10",
       "扭蛋活动"
      ],
      [
       "12",
       "日亏损返现"
      ],
      [
       "13",
       "周亏损返利"
      ],
      [
       "14",
       "VIP升级奖励"
      ],
      [
       "15",
       "VIP日投注返利"
      ],
      [
       "16",
       "VIP月固定工资"
      ],
      [
       "17",
       "体育每日赔率"
      ],
      [
       "18",
       "体育串关活动"
      ],
      [
       "19",
       "体育周返利"
      ],
      [
       "20",
       "代理宝箱"
      ]
     ]
    }
   ],
   "view": {
    "groups": [
     {
      "c": "排序",
      "items": [
       {
        "t": "按玩家从进站到留存的顺序排列，新用户活动靠前"
       },
       {
        "t": "7、11 预留给后续新活动"
       }
      ]
     }
    ]
   },
   "backendOp": "TOPevan",
   "larkOp": ""
  },
  {
   "id": "L58",
   "d": "2026-12-16",
   "tm": "23:13",
   "tag": "更新",
   "acts": [
    "ppxmas"
   ],
   "extra": [],
   "lines": [
    "PP圣诞嘉年华竞标赛轮播图上线：首页 排序2（首页组件配置_new 首页活动轮播图，西语/英语）"
   ],
   "note": "",
   "tables": [],
   "backendOp": "TOPevan",
   "larkOp": "Evan"
  },
  {
   "id": "L57",
   "d": "2026-12-16",
   "tm": "23:13",
   "tag": "上线",
   "acts": [
    "ppxmas"
   ],
   "extra": [],
   "lines": [
    "新上线活动：PP圣诞嘉年华竞标赛（活动页开启）",
    "2026-12-17 00:00（墨西哥时间）开始参与，至 2026-12-30 23:59（墨西哥时间）",
    "两期每周独立排名，每期前 200 名，现金总奖池 80,000 MXN"
   ],
   "note": "",
   "tables": [],
   "backendOp": "TOPevan",
   "larkOp": "Evan"
  },
  {
   "id": "L56",
   "d": "2026-12-16",
   "tm": "07:26",
   "tag": "更新",
   "acts": [
    "xmasny"
   ],
   "extra": [],
   "lines": [
    "活动说明（西语、英语）展示顺序调整",
    "「12 盏灯的奖励」由按 3/4/5/12 片展示改为按 12、5、4、3 片从大到小展示",
    "奖励区块移到日期信息下方、「怎么参与」之前",
    "奖励内容、任务和规则不变"
   ],
   "note": "",
   "tables": [],
   "view": {
    "groups": [
     {
      "c": "活动",
      "items": [
       {
        "k": "更新活动",
        "t": "2026圣诞点灯 活动说明展示顺序调整（西语、英语）"
       },
       {
        "t": "「12 盏灯的奖励」由按 3/4/5/12 片展示改为按 12、5、4、3 片从大到小展示"
       },
       {
        "t": "奖励区块移到日期信息下方、「怎么参与」之前"
       },
       {
        "t": "奖励内容、任务和规则不变"
       }
      ]
     }
    ]
   },
   "backendOp": "TOPevan",
   "backendOpCandidate": true,
   "larkOp": "Evan"
  },
  {
   "id": "L55",
   "d": "2026-12-16",
   "tm": "07:15",
   "tag": "更新",
   "acts": [],
   "extra": [
    "BETROIA 基础设置"
   ],
   "lines": [
    "余额小于等于 MX$3 时，若领取彩金或储值，其打码量要求清空"
   ],
   "note": "",
   "tables": [],
   "backendOp": "",
   "larkOp": "Reagan"
  },
  {
   "id": "L54",
   "d": "2026-12-16",
   "tm": "06:07",
   "tag": "更新",
   "acts": [
    "wheel"
   ],
   "extra": [],
   "lines": [
    "幸运转盘首页轮播图下线：首页、休闲首页、真人首页、Casino首页、iOS 首页、iOS Casino",
    "下线时间：2026-12-16 06:07（墨西哥时间）"
   ],
   "note": "仅下线轮播图，活动仍在线",
   "tables": [],
   "view": {
    "groups": [
     {
      "c": "活动",
      "items": [
       {
        "k": "更新活动",
        "t": "幸运转盘 首页轮播图下线"
       },
       {
        "t": "位置：首页、休闲首页、真人首页、Casino首页、iOS 首页、iOS Casino"
       },
       {
        "t": "活动仍在线"
       }
      ]
     }
    ]
   },
   "backendOp": "TOPevan",
   "larkOp": ""
  },
  {
   "id": "L53",
   "d": "2026-12-16",
   "tm": "04:50",
   "tag": "更新",
   "acts": [
    "firstdep"
   ],
   "extra": [],
   "lines": [
    "终端限制：只限原生包（安卓、iOS）可领取",
    "设备限制：每个设备号只可领取一次，注册设备号和登录设备号都会计算"
   ],
   "note": "",
   "view": {
    "groups": [
     {
      "c": "活动",
      "items": [
       {
        "k": "更新活动",
        "t": "新首充活动"
       },
       {
        "t": "终端限制：只限原生包（安卓、iOS）可领取"
       },
       {
        "t": "设备限制：每个设备号只可领取一次，注册设备号和登录设备号都会计算"
       }
      ]
     }
    ]
   },
   "backendOp": "TOPReagan",
   "larkOp": "Reagan"
  },
  {
   "id": "L52",
   "d": "2026-12-16",
   "tm": "01:16",
   "tag": "更新",
   "acts": [
    "xmasny"
   ],
   "extra": [],
   "lines": [
    "2026圣诞点灯 每盏灯所需雪花调整",
    "调整前：每盏 2–9 片",
    "调整后：四档，每档 3 盏 —— 第 1–3 盏各 3 片、第 4–6 盏各 4 片、第 7–9 盏各 5 片、第 10–12 盏各 12 片，点满 12 盏共 72 片",
    "每盏灯的奖励和道具不变"
   ],
   "note": "",
   "tables": [],
   "view": {
    "groups": [
     {
      "c": "活动",
      "items": [
       {
        "k": "更新活动",
        "t": "2026圣诞点灯 每盏灯所需雪花调整"
       },
       {
        "t": "调整前：每盏 2–9 片"
       },
       {
        "t": "调整后：3 / 4 / 5 / 12 片四档（每档 3 盏），共 72 片"
       },
       {
        "t": "奖励和道具不变"
       }
      ]
     }
    ]
   },
   "backendOp": "TOPevan",
   "larkOp": "Evan"
  },
  {
   "id": "L50",
   "d": "2026-12-15",
   "tm": "08:42",
   "tag": "上线",
   "acts": [
    "xmasny"
   ],
   "extra": [],
   "lines": [
    "新上线活动：2026圣诞点灯（前端开启）",
    "实际参与时间：2026-12-16 00:00 – 2026-12-27 23:59（墨西哥时间）",
    "集雪花按顺序点亮 12 盏灯；雪花来自 6 个每日任务和 12 天签到"
   ],
   "note": "只做圣诞，元旦烟花部分不做",
   "tables": [],
   "backendOp": "TOPevan",
   "larkOp": "Evan"
  },
  {
   "id": "L51",
   "d": "2026-12-15",
   "tm": "23:59",
   "tag": "下线",
   "acts": [
    "cycle7"
   ],
   "extra": [],
   "lines": [
    "下线活动：循环七日签到（暂时下线）",
    "下线原因：配合 2026圣诞点灯 及元旦烟花，暂时下线",
    "预计恢复：2027-01-06 00:00（墨西哥时间）"
   ],
   "note": "",
   "view": {
    "groups": [
     {
      "c": "活动",
      "items": [
       {
        "k": "下线活动",
        "t": "循环七日签到（暂时下线）"
       },
       {
        "t": "下线原因：配合 2026圣诞点灯 及元旦烟花，暂时下线"
       },
       {
        "t": "预计恢复：2027-01-06 00:00（墨西哥时间）"
       }
      ]
     }
    ]
   },
   "backendOp": "TOPevan",
   "larkOp": "Evan"
  },
  {
   "id": "L49",
   "d": "2026-12-10",
   "tm": "23:55",
   "tag": "下线",
   "acts": [
    "tadadaily"
   ],
   "extra": [],
   "lines": [
    "下线活动：TADA 圣诞日竞标赛",
    "线下活动配置中的活动页同步下线",
    "首页轮播图同步关闭（西语、英语）"
   ],
   "note": "原定结束时间 2026-12-10 23:59，实际 23:55 下线",
   "view": {
    "groups": [
     {
      "c": "活动",
      "items": [
       {
        "k": "下线活动",
        "t": "TADA 圣诞日竞标赛"
       },
       {
        "t": "线下活动配置中的活动页同步下线"
       },
       {
        "t": "首页轮播图同步关闭（西语、英语）"
       }
      ]
     }
    ]
   },
   "backendOp": "TOPevan",
   "larkOp": "Evan"
  },
  {
   "id": "L47",
   "d": "2026-12-07",
   "tm": "08:42",
   "tag": "更新",
   "acts": [
    "gacha"
   ],
   "extra": [],
   "lines": [
    "每日任务由5项改为6项：新增用户登录、邀请有效用户，累计投注改为老虎机、休闲游戏、真人视讯分项投注"
   ],
   "note": "",
   "tables": [
    {
     "caption": "原配置",
     "cols": [
      "任务",
      "任务类型",
      "任务要求",
      "获得扭蛋次数"
     ],
     "rows": [
      [
       "单笔充值",
       "存款次数（累计）",
       "1 次",
       "1"
      ],
      [
       "单笔充值",
       "存款次数（累计）",
       "2 次",
       "1"
      ],
      [
       "累计投注",
       "投注金额（累计）",
       "100 MXN",
       "1"
      ],
      [
       "累计投注",
       "投注金额（累计）",
       "500 MXN",
       "1"
      ],
      [
       "累计投注",
       "投注金额（累计）",
       "1,000 MXN",
       "1"
      ]
     ]
    },
    {
     "caption": "更新配置",
     "cols": [
      "任务",
      "任务类型",
      "任务要求",
      "获得扭蛋次数"
     ],
     "rows": [
      [
       "用户登录",
       "用户登录",
       "1 次",
       "1"
      ],
      [
       "单笔充值",
       "存款次数（累计）",
       "1 次",
       "1"
      ],
      [
       "邀请有效用户",
       "有效邀请人数",
       "1 人",
       "2"
      ],
      [
       "老虎机累计投注",
       "投注金额（累计）",
       "500 MXN",
       "1"
      ],
      [
       "休闲游戏累计投注",
       "投注金额（累计）",
       "500 MXN",
       "1"
      ],
      [
       "真人视讯累计投注",
       "投注金额（累计）",
       "1,000 MXN",
       "1"
      ]
     ]
    }
   ],
   "after": [
    "第五张卡片概率：1%改为0.5%",
    "万能卡：20张普通卡兑换改为30张普通卡兑换",
    "活动说明、活动内容（西语、英语）：第2步下新增「每次扭蛋必中奖」说明"
   ],
   "afterNote": "两次集齐最短间隔 72 小时、奖池和图片不变",
   "backendOp": "TOPevan",
   "larkOp": "Evan"
  },
  {
   "id": "L46",
   "d": "2026-12-03",
   "tm": "09:30",
   "tag": "更新",
   "acts": [
    "chest"
   ],
   "extra": [],
   "lines": [
    "弹窗由上线中改为已下线",
    "活动入口：弹窗、线下活动改为线下活动"
   ],
   "note": "仅下线弹窗，活动仍在线",
   "backendOp": "TOPReagan",
   "larkOp": ""
  },
  {
   "id": "L45",
   "d": "2026-12-01",
   "tm": "09:56",
   "tag": "更新",
   "acts": [
    "jackpot"
   ],
   "extra": [],
   "lines": [
    "活动时间：11月13日–11月30日改为12月1日00:00–12月31日23:59",
    "适用游戏：TaDa全部游戏改为TaDa全部老虎机",
    "最低投注门槛：高于4/10/45/60改为达到4/6/20/50",
    "基础奖金：200/1,000/10,000/50,000改为200/600/20,000/100,000"
   ],
   "note": "",
   "backendOp": "TOPevan",
   "larkOp": "Evan"
  },
  {
   "id": "L44",
   "d": "2026-12-01",
   "tm": "07:50",
   "tag": "更新",
   "acts": [
    "cycle7"
   ],
   "extra": [],
   "lines": [
    "每日免费旋转次数由10次调整为5次（单次价值仍为0.5）"
   ],
   "note": "",
   "backendOp": "TOPevan",
   "larkOp": "Evan"
  },
  {
   "id": "L43",
   "d": "2026-11-29",
   "tm": "23:45",
   "tag": "上线",
   "acts": [
    "chest"
   ],
   "extra": [],
   "lines": [
    "上线活动：代理宝箱",
    "按有效邀请人数分 23 档领取宝箱，奖励 50–300,000 MXN"
   ],
   "note": "活动入口：弹窗、线下活动",
   "tables": [
    {
     "caption": "有效邀请人数与宝箱奖励",
     "cols": [
      "有效邀请人数",
      "宝箱奖励（MXN）"
     ],
     "rows": [
      [
       "1",
       "50"
      ],
      [
       "3",
       "80"
      ],
      [
       "8",
       "180"
      ],
      [
       "12",
       "250"
      ],
      [
       "20",
       "500"
      ],
      [
       "35",
       "800"
      ],
      [
       "55",
       "1,200"
      ],
      [
       "80",
       "1,800"
      ],
      [
       "130",
       "3,000"
      ],
      [
       "200",
       "4,500"
      ],
      [
       "330",
       "7,000"
      ],
      [
       "520",
       "10,000"
      ],
      [
       "780",
       "14,000"
      ],
      [
       "1,000",
       "18,000"
      ],
      [
       "1,300",
       "25,000"
      ],
      [
       "2,000",
       "40,000"
      ],
      [
       "3,200",
       "60,000"
      ],
      [
       "5,000",
       "85,000"
      ],
      [
       "7,500",
       "125,000"
      ],
      [
       "10,000",
       "170,000"
      ],
      [
       "13,000",
       "190,000"
      ],
      [
       "18,000",
       "220,000"
      ],
      [
       "25,000",
       "300,000"
      ]
     ]
    }
   ],
   "backendOp": "TOPLerry",
   "larkOp": "Lerry"
  },
  {
   "id": "L42",
   "d": "2026-11-26",
   "tm": "00:00",
   "tag": "上线",
   "acts": [
    "tadadaily"
   ],
   "extra": [],
   "lines": [
    "上线活动：TADA日竞标赛",
    "每日奖池 20,000 MXN，每日前 50 名按奖金表发现金"
   ],
   "note": "",
   "backendOp": "TOPLerry",
   "larkOp": "Lerry"
  },
  {
   "id": "L41",
   "d": "2026-11-25",
   "tm": "23:59",
   "tag": "下线",
   "acts": [
    "ppweek"
   ],
   "extra": [],
   "lines": [
    "下线活动：PP周竞标赛"
   ],
   "note": "下线原因：厂商不愿给预算",
   "backendOp": "TOPLerry",
   "larkOp": "Lerry"
  },
  {
   "id": "L40",
   "d": "2026-11-24",
   "tm": "",
   "tag": "更新",
   "acts": [],
   "extra": [
    "有效邀请"
   ],
   "lines": [
    "原充值50，流水300改为充值0，流水300",
    "游戏老虎机、体育改为老虎机、体育、休闲"
   ],
   "note": "更新设置：有效邀请",
   "backendOp": "TOPReagan",
   "larkOp": "Lerry"
  },
  {
   "id": "L39",
   "d": "2026-11-19",
   "tm": "23:52",
   "tag": "上线",
   "acts": [],
   "extra": [
    "新人活动聚合页展示"
   ],
   "lines": [
    "上线活动：新人活动聚合页展示",
    "聚合页展示 4 项新人活动：新用户首存（48 小时内最高 50% 奖励，上限 5,000 MXN）、新用户日亏损（注册后 3 天，10% 返现）、新人七日签到、APP 下载奖励（5 MXN）",
    "页面展示总奖励 MXN$5,777+"
   ],
   "note": "上线原因：通过新增新人专属弹窗，将4项新人活动集中展示，形成统一的新人福利入口。用户进入聚合页即可了解平台提供的新人奖励，并直接跳转至对应活动详情页，减少活动查找步骤，提高活动曝光度及参与转化。（只对注册前3天的用户展示）",
   "backendOp": "TOPLerry",
   "larkOp": ""
  },
  {
   "id": "L38",
   "d": "2026-11-19",
   "tm": "01:23",
   "tag": "更新",
   "acts": [
    "signin7"
   ],
   "extra": [],
   "lines": [
    "调整每日奖励，每天增加免费旋转；部分天数调整了转盘、存款优惠、体育免费注和 VIP 积分"
   ],
   "note": "",
   "tables": [
    {
     "caption": "每日奖励：原奖励 → 更新后",
     "cols": [
      "天数",
      "投注流水（MXN）",
      "充值要求（MXN）",
      "原奖励",
      "更新后奖励"
     ],
     "rows": [
      [
       "1",
       "10",
       "10",
       "Gacha ×1\nLucky Wheel ×1\nDeposit +20%\n$5 Free Sports Bet",
       "Free Spins $0.5×5\nGacha ×1\nLucky Wheel ×1\nDeposit +20%"
      ],
      [
       "2",
       "10",
       "0",
       "Gacha ×1\nLucky Wheel ×1\nDeposit +20%\n$5 Free Sports Bet",
       "Free Spins $0.5×5\nGacha ×1\nDeposit +20%\n$5 Free Sports Bet"
      ],
      [
       "3",
       "10",
       "10",
       "Gacha ×1\nLucky Wheel ×1\n50 VIP Points\n$5 Free Sports Bet",
       "Free Spins $0.5×5\nGacha ×1\nLucky Wheel ×1\nDeposit +20%"
      ],
      [
       "4",
       "10",
       "0",
       "Gacha ×1\nLucky Wheel ×1\nDeposit +10%\n$5 Free Sports Bet",
       "Free Spins $0.5×5\nGacha ×1\nLucky Wheel ×1\n$20 Free Sports Bet"
      ],
      [
       "5",
       "10",
       "10",
       "Gacha ×1\nLucky Wheel ×1\n50 VIP Points\n$5 Free Sports Bet",
       "Free Spins $0.5×5\nGacha ×1\n50 VIP Points\nDeposit +20%"
      ],
      [
       "6",
       "10",
       "0",
       "Gacha ×1\nLucky Wheel ×1\n50 VIP Points\n$5 Free Sports Bet",
       "Free Spins $0.5×5\nGacha ×1\nLucky Wheel ×1\n$20 Free Sports Bet"
      ],
      [
       "7",
       "10",
       "10",
       "Gacha ×2\nLucky Wheel ×2\nDeposit +20%\n$10 Free Sports Bet",
       "Free Spins $0.6×10\nGacha ×2\nDeposit +25%\n$20 Free Sports Bet"
      ]
     ]
    }
   ],
   "backendOp": "TOPLerry",
   "backendOpCandidate": true,
   "larkOp": ""
  },
  {
   "id": "L37",
   "d": "2026-11-19",
   "tm": "00:00",
   "tag": "上线",
   "acts": [
    "ppweek"
   ],
   "extra": [],
   "lines": [
    "上线活动：PP圣诞周竞标赛（站外）",
    "活动页显示奖池 $270,000.00"
   ],
   "note": "",
   "backendOp": "TOPevan",
   "larkOp": ""
  },
  {
   "id": "L36",
   "d": "2026-11-18",
   "tm": "05:25",
   "tag": "更新",
   "acts": [
    "signin7",
    "newloss",
    "firstdep"
   ],
   "extra": [
    "充值优惠券"
   ],
   "lines": [
    "同IP参与数量限制和同设备参与限制由原来的0改为1",
    "适用游戏由原来的不限制，改为只限体育、老虎机、休闲、自研"
   ],
   "note": "",
   "backendOp": "TOPLerry",
   "larkOp": ""
  },
  {
   "id": "L35",
   "d": "2026-11-17",
   "tm": "09:50",
   "tag": "更新",
   "acts": [
    "dailyloss"
   ],
   "extra": [],
   "lines": [
    "100档位由原来返现5MXN改成返现7MXN"
   ],
   "note": "",
   "backendOp": "TOPLerry",
   "larkOp": ""
  },
  {
   "id": "L34",
   "d": "2026-11-16",
   "tm": "09:05",
   "tag": "更新",
   "acts": [
    "cycle7"
   ],
   "extra": [],
   "lines": [
    "删除体育投注奖励"
   ],
   "note": "",
   "backendOp": "TOPLerry",
   "larkOp": ""
  },
  {
   "id": "L33",
   "d": "2026-11-10",
   "tm": "07:29",
   "tag": "更新",
   "acts": [
    "firstdep"
   ],
   "extra": [],
   "lines": [
    "调了奖励上限，原来统一 20 倍奖励打码改为各档设置不同的打码要求",
    "各档为：充值 100 / 300 / 500 MXN，奖励 10% / 15% / 20%，上限 20 / 75 / 200 MXN，打码 20 倍；充值 1,000 / 2,000 MXN，奖励 25% / 30%，上限 500 / 600 MXN，打码 25 倍；充值 5,000 / 10,000 MXN，奖励 40% / 50%，上限 2,000 / 5,000 MXN，打码 30 倍"
   ],
   "note": "",
   "tables": [
    {
     "caption": "更新后的首存档位",
     "cols": [
      "充值金额（MXN）",
      "奖励比例",
      "奖励上限（MXN）",
      "打码倍数"
     ],
     "rows": [
      [
       "100",
       "10%",
       "20",
       "20"
      ],
      [
       "300",
       "15%",
       "75",
       "20"
      ],
      [
       "500",
       "20%",
       "200",
       "20"
      ],
      [
       "1,000",
       "25%",
       "500",
       "25"
      ],
      [
       "2,000",
       "30%",
       "600",
       "25"
      ],
      [
       "5,000",
       "40%",
       "2,000",
       "30"
      ],
      [
       "10,000",
       "50%",
       "5,000",
       "30"
      ]
     ]
    }
   ],
   "view": {
    "tablesIn": "奖励",
    "groups": [
     {
      "c": "奖励",
      "items": [
       {
        "t": "调了奖励上限，原来统一 20 倍奖励打码改为各档设置不同的打码要求"
       },
       {
        "t": "各档为：充值 100 / 300 / 500 MXN，奖励 10% / 15% / 20%，上限 20 / 75 / 200 MXN，打码 20 倍；充值 1,000 / 2,000 MXN，奖励 25% / 30%，上限 500 / 600 MXN，打码 25 倍；充值 5,000 / 10,000 MXN，奖励 40% / 50%，上限 2,000 / 5,000 MXN，打码 30 倍"
       }
      ]
     }
    ]
   },
   "backendOp": "TOPLerry",
   "larkOp": ""
  },
  {
   "id": "L32",
   "d": "2026-11-10",
   "tm": "01:19",
   "tag": "上线",
   "acts": [
    "newloss"
   ],
   "extra": [],
   "lines": [
    "重新上线：新用户日亏损返现"
   ],
   "note": "",
   "backendOp": "TOPLerry",
   "larkOp": ""
  },
  {
   "id": "L31",
   "d": "2026-11-09",
   "tm": "10:01",
   "tag": "上线",
   "acts": [
    "signin7"
   ],
   "extra": [],
   "lines": [
    "重新上线：新人七日签到"
   ],
   "note": "",
   "backendOp": "TOPLerry",
   "larkOp": ""
  },
  {
   "id": "L30",
   "d": "2026-11-09",
   "tm": "09:26",
   "tag": "更新",
   "acts": [
    "gacha"
   ],
   "extra": [],
   "lines": [
    "更改任务类型：去掉邀请有效用户、体育 / Original Games / 老虎机分项投注，改为累计充值和累计投注档位"
   ],
   "note": "",
   "tables": [
    {
     "caption": "原配置",
     "cols": [
      "任务",
      "任务类型",
      "任务要求",
      "扭蛋次数"
     ],
     "rows": [
      [
       "单笔充值",
       "存款次数（累计）",
       "1 次",
       "1"
      ],
      [
       "邀请有效用户",
       "有效邀请人数",
       "1 人",
       "2"
      ],
      [
       "体育累计投注",
       "投注金额（累计）",
       "50 MXN",
       "1"
      ],
      [
       "Original Games 累计投注",
       "投注金额（累计）",
       "200 MXN",
       "1"
      ],
      [
       "老虎机累计投注",
       "投注金额（累计）",
       "500 MXN",
       "1"
      ]
     ]
    },
    {
     "caption": "更新配置",
     "cols": [
      "任务",
      "任务类型",
      "任务要求",
      "扭蛋次数"
     ],
     "rows": [
      [
       "单笔充值",
       "存款次数（累计）",
       "1 次",
       "1"
      ],
      [
       "单笔充值",
       "存款次数（累计）",
       "2 次",
       "1"
      ],
      [
       "累计投注",
       "投注金额（累计）",
       "100 MXN",
       "1"
      ],
      [
       "累计投注",
       "投注金额（累计）",
       "500 MXN",
       "1"
      ],
      [
       "累计投注",
       "投注金额（累计）",
       "1,000 MXN",
       "1"
      ]
     ]
    }
   ],
   "after": [
    "奖池「1.00~5.00 随机金额」权重由0改为2"
   ],
   "afterNote": "其他权重不变：卡片 70、Lucky Wheel × 1 道具 30、谢谢惠顾 0",
   "backendOp": "TOPLerry",
   "larkOp": ""
  },
  {
   "id": "L29",
   "d": "2026-11-07",
   "tm": "",
   "tag": "更新",
   "acts": [
    "*"
   ],
   "extra": [],
   "lines": [
    "所有活动的奖金流水适用游戏类型：由原来的限制体育、老虎机改为不限制任何游戏"
   ],
   "note": "",
   "scope": [
    "app",
    "firstdep",
    "cycle7",
    "dailyloss",
    "wheel",
    "gacha",
    "vipup",
    "vipday",
    "vipweek",
    "vipsport",
    "vipmonth",
    "agent",
    "invite",
    "sportsdaily",
    "sportscombo"
   ],
   "backendOp": "TOPLerry / TOPevan",
   "backendOpCandidate": true,
   "larkOp": ""
  },
  {
   "id": "L28",
   "d": "2026-11-07",
   "tm": "",
   "tag": "更新",
   "acts": [
    "app"
   ],
   "extra": [],
   "lines": [
    "奖励打码由原来的8倍流水改为1倍流水"
   ],
   "note": "",
   "backendOp": "TOPLerry",
   "larkOp": ""
  },
  {
   "id": "L27",
   "d": "2026-11-06",
   "tm": "02:08",
   "tag": "更新",
   "acts": [
    "invite",
    "agent"
   ],
   "extra": [],
   "lines": [
    "更改活动配置",
    "双向邀请：邀请人奖励由37调整为100，奖励流水倍数由5倍调整为8倍；被邀请人奖励由7调整为50，奖励流水倍数由8倍调整为10倍",
    "代理团队：调低各等级返佣比例，日投注流水和有效会员人数要求不变，具体如下"
   ],
   "note": "",
   "tables": [
    {
     "caption": "代理团队返佣：原配置 → 更新配置",
     "cols": [
      "团队等级",
      "日投注流水（MXN）",
      "有效会员人数",
      "一级返佣",
      "二级返佣",
      "三级返佣"
     ],
     "rows": [
      [
       "0",
       "50",
       "1",
       "0.30% → 0.15%",
       "0.20% → 0",
       "0.10% → 0"
      ],
      [
       "1",
       "500",
       "2",
       "0.60% → 0.25%",
       "0.30% → 0.15%",
       "0.15% → 0"
      ],
      [
       "2",
       "5,000",
       "5",
       "1.00% → 0.30%",
       "0.50% → 0.20%",
       "0.25% → 0.10%"
      ],
      [
       "3",
       "50,000",
       "10",
       "1.50% → 0.50%",
       "0.75% → 0.30%",
       "0.35% → 0.20%"
      ],
      [
       "4",
       "500,000",
       "20",
       "2.00% → 1.00%",
       "1.00% → 0.50%",
       "0.50% → 0.25%"
      ],
      [
       "5",
       "5,000,000",
       "50",
       "3.00% → 1.20%",
       "1.50% → 0.75%",
       "0.75% → 0.30%"
      ]
     ]
    }
   ],
   "view": {
    "tablesIn": "奖励",
    "groups": [
     {
      "c": "奖励",
      "items": [
       {
        "t": "更改活动配置"
       },
       {
        "k": "双向邀请 邀请人奖励",
        "a": "37",
        "b": "100"
       },
       {
        "k": "双向邀请 邀请人奖励流水倍数",
        "a": "5倍",
        "b": "8倍"
       },
       {
        "k": "双向邀请 被邀请人奖励",
        "a": "7",
        "b": "50"
       },
       {
        "k": "双向邀请 被邀请人奖励流水倍数",
        "a": "8倍",
        "b": "10倍"
       },
       {
        "k": "代理团队",
        "t": "调低各等级返佣比例，日投注流水和有效会员人数要求不变，具体如下"
       }
      ]
     }
    ]
   },
   "backendOp": "TOPLerry",
   "larkOp": ""
  },
  {
   "id": "L26",
   "d": "2026-11-06",
   "tm": "02:08",
   "tag": "下线",
   "acts": [
    "newwheel",
    "newloss",
    "task7",
    "flipcard"
   ],
   "extra": [],
   "lines": [
    "下线活动：新人转盘、新用户日亏损返现、7天新手任务、幸运翻卡"
   ],
   "note": "",
   "backendOp": "TOPLerry",
   "larkOp": ""
  },
  {
   "id": "L25",
   "d": "2026-11-04",
   "tm": "05:30",
   "tag": "更新",
   "acts": [
    "firstdep"
   ],
   "extra": [],
   "lines": [
    "新增充值满50 MXN赠送奖励",
    "打码类型由“存款＋奖励打码”调整为“奖励打码”",
    "流水倍数由15倍调整为20倍",
    "奖金流水适用游戏类型由老虎机，改为所有游戏均可参与"
   ],
   "note": "",
   "backendOp": "TOPLerry",
   "larkOp": ""
  },
  {
   "id": "L24",
   "d": "2026-11-03",
   "tm": "00:00",
   "tag": "上线",
   "acts": [
    "firstdep"
   ],
   "extra": [],
   "lines": [
    "重新上线：新首存活动"
   ],
   "note": "",
   "backendOp": "TOPLerry",
   "larkOp": ""
  },
  {
   "id": "L23",
   "d": "2026-11-03",
   "tm": "00:00",
   "tag": "下线+更新",
   "acts": [],
   "extra": [
    "亡灵节活动",
    "连续充值"
   ],
   "lines": [
    "下线活动：亡灵节活动、连续充值",
    "活动更改：日亏损加倍（改回原数值）、双向邀请加码（改回原数值）"
   ],
   "note": "",
   "backendOp": "TOPLerry",
   "larkOp": ""
  },
  {
   "id": "L22",
   "d": "2026-11-02",
   "tm": "01:20",
   "tag": "下线",
   "acts": [
    "slotday",
    "slotweek",
    "relief"
   ],
   "extra": [],
   "lines": [
    "下线活动：老虎机日竞标赛、老虎机周竞标赛、投充比救济金"
   ],
   "note": "",
   "backendOp": "TOPLerry",
   "larkOp": ""
  },
  {
   "id": "L21",
   "d": "2026-11-02",
   "tm": "01:00",
   "tag": "下线",
   "acts": [
    "rgday"
   ],
   "extra": [],
   "lines": [
    "下线活动：RG日竞标赛"
   ],
   "note": "",
   "backendOp": "TOPcollin",
   "larkOp": ""
  },
  {
   "id": "L20",
   "d": "2026-10-31",
   "tm": "00:00",
   "tag": "上线+下线",
   "acts": [
    "cycle7",
    "signin7"
   ],
   "extra": [],
   "lines": [
    "上线活动：7日循环签到",
    "下线活动：新人7日签到"
   ],
   "note": "更新原因：配合亡灵节活动上线，同时下线新人七日签到（亡灵节活动结束再重新上线），避免用户重复领取奖励",
   "backendOp": "TOPLerry",
   "larkOp": ""
  },
  {
   "id": "L19",
   "d": "2026-10-31",
   "tm": "00:00",
   "tag": "上线+下线",
   "acts": [
    "firstdep"
   ],
   "extra": [
    "连续充值活动"
   ],
   "lines": [
    "上线活动：连续充值活动",
    "下线活动：新首存活动"
   ],
   "note": "更新原因：配合亡灵节活动上线，同时下线新首存活动（亡灵节活动结束再重新上线），避免用户重复领取奖励",
   "backendOp": "TOPLerry",
   "larkOp": ""
  },
  {
   "id": "L18",
   "d": "2026-10-31",
   "tm": "00:00",
   "tag": "上线",
   "acts": [],
   "extra": [
    "亡灵节主题活动"
   ],
   "lines": [
    "活动周期：10月31日00:00–11月2日23:59:59（墨西哥时间）",
    "进入聚合页入口方式：弹窗、浮窗、侧面菜单栏顶图",
    "聚合页包含4个活动：连续充值、双向邀请、日亏损返现、7天循环签到",
    "双向邀请奖励由原来的邀请人37、被邀请人7，改成邀请人150、被邀请人80",
    "日亏损奖励在原来的基础上全部加一倍"
   ],
   "note": "",
   "backendOp": "TOPLerry",
   "larkOp": ""
  },
  {
   "id": "L17",
   "d": "2026-10-24",
   "tm": "",
   "tag": "更新",
   "acts": [
    "app"
   ],
   "extra": [],
   "lines": [
    "开启同设备参与限制【1】",
    "开启同IP参与数量限制【1】"
   ],
   "note": "更新原因：降低活动套利风险",
   "backendOp": "jeff",
   "larkOp": ""
  },
  {
   "id": "L16",
   "d": "2026-10-24",
   "tm": "",
   "tag": "更新",
   "acts": [
    "newwheel"
   ],
   "extra": [],
   "lines": [
    "开启同设备参与限制【1】"
   ],
   "note": "更新原因：降低活动套利风险",
   "backendOp": "jeff",
   "larkOp": ""
  },
  {
   "id": "L15",
   "d": "2026-10-07",
   "tm": "",
   "tag": "更新",
   "acts": [
    "signin7"
   ],
   "extra": [],
   "lines": [
    "第一天签到新增【20%存款优惠】，去除VIP积分50"
   ],
   "note": "更新原因：让玩家在第一天就有承接意识",
   "backendOp": "jeff",
   "larkOp": ""
  },
  {
   "id": "L14",
   "d": "2026-10-06",
   "tm": "",
   "tag": "更新",
   "acts": [
    "signin7"
   ],
   "extra": [],
   "lines": [
    "第二天签到新增【20%存款优惠】，去除VIP积分50"
   ],
   "note": "更新原因：刺激玩家次日留存",
   "backendOp": "jeff",
   "larkOp": ""
  },
  {
   "id": "L13",
   "d": "2026-10-06",
   "tm": "",
   "tag": "更新",
   "acts": [
    "firstdep"
   ],
   "extra": [],
   "lines": [
    "原有奖励打码（固定金额+道具奖励）改为存款+奖励打码（固定充值比例）"
   ],
   "note": "",
   "backendOp": "TOPLerry",
   "larkOp": ""
  },
  {
   "id": "L12",
   "d": "2026-10-05",
   "tm": "",
   "tag": "更新",
   "acts": [
    "invite"
   ],
   "extra": [],
   "lines": [
    "被邀请人开启KYC认证"
   ],
   "note": "更新原因：KYC接口已接好",
   "backendOp": "TOPLerry",
   "larkOp": ""
  },
  {
   "id": "L11",
   "d": "2026-10-03",
   "tm": "",
   "tag": "更新",
   "acts": [
    "signin7"
   ],
   "extra": [],
   "lines": [
    "去除老虎机免费旋转和存款优惠道具"
   ],
   "note": "更新原因：降低奖励，目前此活动约43%的玩家，单日同时获得7天新手任务和7天签到的奖励",
   "backendOp": "jeff",
   "larkOp": ""
  },
  {
   "id": "L10",
   "d": "2026-10-01",
   "tm": "",
   "tag": "更新",
   "acts": [
    "signin7"
   ],
   "extra": [],
   "lines": [
    "增加充值要求（10 MXN）"
   ],
   "note": "更新原因：没有门槛导致用户容易白嫖，充值一次可以领取7天",
   "backendOp": "TOPLerry",
   "larkOp": ""
  },
  {
   "id": "L09",
   "d": "2026-09-28",
   "tm": "",
   "tag": "上线",
   "acts": [
    "sportsdaily",
    "sportscombo"
   ],
   "extra": [],
   "lines": [
    "上线活动：体育串关活动、体育赔率活动"
   ],
   "note": "更新位置：线下活动、首页banner",
   "backendOp": "TOPLerry",
   "larkOp": ""
  },
  {
   "id": "L08",
   "d": "2026-09-24",
   "tm": "",
   "tag": "更新",
   "acts": [
    "firstdep"
   ],
   "extra": [],
   "lines": [
    "增加道具奖励"
   ],
   "note": "更新原因：测试有道具奖励的活动效果是否会更好",
   "backendOp": "TOPLerry / jeff",
   "backendOpCandidate": true,
   "larkOp": ""
  },
  {
   "id": "L07",
   "d": "2026-09-22",
   "tm": "",
   "tag": "更新",
   "acts": [
    "wheel"
   ],
   "extra": [],
   "lines": [
    "VIP2 奖励权重更新：10%存款优惠权重30升至100；20%存款优惠权重0升至30",
    "VIP8 奖励权重更新：10%存款优惠权重30升至100；20%存款优惠权重5升至30",
    "VIP12 奖励权重更新：10%存款优惠权重30升至100"
   ],
   "note": "更新原因：测试活动效果不佳，次日留存有下降的趋势",
   "backendOp": "jeff",
   "larkOp": ""
  },
  {
   "id": "L06",
   "d": "2026-09-21",
   "tm": "",
   "tag": "更新",
   "acts": [],
   "extra": [
    "有效邀请条件"
   ],
   "lines": [
    "新增有效邀请最低充值 50 MXN"
   ],
   "note": "更新原因：降低套利风险",
   "backendOp": "jeff",
   "larkOp": ""
  },
  {
   "id": "L05",
   "d": "2026-09-19",
   "tm": "",
   "tag": "更新",
   "acts": [
    "wheel"
   ],
   "extra": [],
   "lines": [
    "VIP2 奖励权重更新：0.5*5老虎机免费旋转80降至60；0.5*10老虎机免费旋转40降至10；10%存款优惠100降至30；20%存款优惠10降至0",
    "VIP8 奖励权重更新：1*5老虎机免费旋转80降至60；1*10老虎机免费旋转40降至10；10%存款优惠100降至30；20%存款优惠10降至5",
    "VIP12 奖励权重更新：2*5老虎机免费旋转80降至60；2*10老虎机免费旋转40降至10；10%存款优惠100降至30"
   ],
   "note": "更新原因：降低奖励，测试活动效果",
   "backendOp": "jeff",
   "larkOp": ""
  },
  {
   "id": "L04",
   "d": "2026-09-19",
   "tm": "",
   "tag": "更新",
   "acts": [
    "app"
   ],
   "extra": [],
   "lines": [
    "以下总代无法享受此活动（活动已排除该总代）",
    "谷歌包：14、16",
    "轻量包：7、8、9、10、17、21、22、1003",
    "原始包：2、3、4、5、6、18、19、1002"
   ],
   "note": "更新原因：降低奖励，测试活动效果",
   "backendOp": "jeff",
   "larkOp": ""
  },
  {
   "id": "L03",
   "d": "2026-08-31",
   "tm": "",
   "tag": "更新",
   "acts": [
    "relief"
   ],
   "extra": [],
   "lines": [
    "奖励比例调低",
    "奖励上限调低",
    "适用游戏类型调整为老虎机",
    "启用必须充值"
   ],
   "note": "调整原因：赠送占比较高，适当调低观察效果",
   "backendOp": "TOPFelix1",
   "larkOp": ""
  },
  {
   "id": "L02",
   "d": "2026-08-25",
   "tm": "",
   "tag": "更新",
   "acts": [
    "slotday",
    "slotweek",
    "rgday"
   ],
   "extra": [],
   "lines": [
    "RG日竞标赛",
    "全老虎机日竞标赛",
    "全老虎机周竞标赛"
   ],
   "note": "更新原因：增加首页活动内容，提升玩家留存率和注册率",
   "view": {
    "groups": [
     {
      "c": "入口",
      "items": [
       {
        "t": "RG日竞标赛"
       },
       {
        "t": "全老虎机日竞标赛"
       },
       {
        "t": "全老虎机周竞标赛"
       }
      ]
     }
    ]
   },
   "backendOp": "jeff",
   "larkOp": ""
  },
  {
   "id": "L01",
   "d": "2026-08-25",
   "tm": "",
   "tag": "更新",
   "acts": [
    "firstdep"
   ],
   "extra": [],
   "lines": [
    "打码倍数由8倍提高至20倍",
    "参与限时：注册48小时",
    "有效流水游戏范围调整为仅限老虎机",
    "奖励从百分比优化为固定金额"
   ],
   "note": "更新原因：休闲游戏、自研游戏有套利风险，玩家能快速完成指定流水",
   "backendOp": "jeff",
   "larkOp": ""
  },
  {
   "id": "L48",
   "d": "2026-12-10",
   "tm": "00:04",
   "tag": "更新",
   "acts": [
    "wheel"
   ],
   "extra": [],
   "lines": [
    "三档奖池均由12项改为8项，奖品、权重和投注/充值要求调整（见下表），每档权重合计456",
    "存款优惠改为转盘专用新道具：初级 Depósito +10%（72415，最高 100）、中级 Depósito +10%（72416，最高 500）、高级 Depósito +15%（72417，最高 1,500），均为打码 20 倍",
    "Mega 解锁等级：VIP12改为VIP11"
   ],
   "note": "",
   "tables": [
    {
     "caption": "Lucky 原配置（VIP2）",
     "cols": [
      "排序",
      "权重",
      "奖品名称",
      "昨日+今日投注要求（MXN）",
      "昨日+今日充值要求（MXN）"
     ],
     "rows": [
      [
       "1",
       "40",
       "Free Sports Bet $10",
       "200",
       "0"
      ],
      [
       "2",
       "30",
       "$7.77",
       "500",
       "100"
      ],
      [
       "3",
       "80",
       "Free Sports Bet $5",
       "50",
       "0"
      ],
      [
       "4",
       "10",
       "$17.77",
       "1500",
       "300"
      ],
      [
       "5",
       "10",
       "Free Spins $0.5×10",
       "200",
       "0"
      ],
      [
       "6",
       "100",
       "Deposit +10%",
       "0",
       "0"
      ],
      [
       "7",
       "60",
       "$3.77",
       "200",
       "0"
      ],
      [
       "8",
       "10",
       "Deposit +20%",
       "0",
       "0"
      ],
      [
       "9",
       "100",
       "Evento Gacha*1",
       "50",
       "0"
      ],
      [
       "10",
       "60",
       "Free Spins $0.5×5",
       "50",
       "0"
      ],
      [
       "11",
       "10",
       "Evento Gacha*2",
       "200",
       "0"
      ],
      [
       "12",
       "100",
       "$1.77",
       "50",
       "0"
      ]
     ]
    },
    {
     "caption": "Lucky 更新配置（VIP2）",
     "cols": [
      "排序",
      "权重",
      "奖品名称",
      "昨日+今日投注要求（MXN）",
      "昨日+今日充值要求（MXN）"
     ],
     "rows": [
      [
       "1",
       "45",
       "$6",
       "500",
       "100"
      ],
      [
       "2",
       "60",
       "Giros gratis $0.5*5",
       "50",
       "0"
      ],
      [
       "3",
       "60",
       "Evento Gacha*1",
       "50",
       "0"
      ],
      [
       "4",
       "1",
       "$111",
       "4000",
       "500"
      ],
      [
       "5",
       "155",
       "Depósito +10%",
       "0",
       "0"
      ],
      [
       "6",
       "60",
       "Evento Gacha*1",
       "200",
       "0"
      ],
      [
       "7",
       "15",
       "$12",
       "1500",
       "300"
      ],
      [
       "8",
       "60",
       "Apuestas Deportivas $5",
       "200",
       "0"
      ]
     ]
    },
    {
     "caption": "Super 原配置（VIP8）",
     "cols": [
      "排序",
      "权重",
      "奖品名称",
      "昨日+今日投注要求（MXN）",
      "昨日+今日充值要求（MXN）"
     ],
     "rows": [
      [
       "1",
       "40",
       "Free Sports Bet $20",
       "200",
       "0"
      ],
      [
       "2",
       "30",
       "$17.77",
       "500",
       "100"
      ],
      [
       "3",
       "80",
       "Free Sports Bet $10",
       "50",
       "0"
      ],
      [
       "4",
       "10",
       "$77.77",
       "1500",
       "300"
      ],
      [
       "5",
       "10",
       "Free Spins $1×10",
       "200",
       "0"
      ],
      [
       "6",
       "100",
       "Deposit +10%",
       "0",
       "0"
      ],
      [
       "7",
       "60",
       "$7.77",
       "200",
       "0"
      ],
      [
       "8",
       "10",
       "Deposit +20%",
       "0",
       "0"
      ],
      [
       "9",
       "100",
       "Evento Gacha*1",
       "50",
       "0"
      ],
      [
       "10",
       "60",
       "Free Spins $1×5",
       "50",
       "0"
      ],
      [
       "11",
       "10",
       "Evento Gacha*2",
       "200",
       "0"
      ],
      [
       "12",
       "100",
       "$3.77",
       "50",
       "0"
      ]
     ]
    },
    {
     "caption": "Super 更新配置（VIP8）",
     "cols": [
      "排序",
      "权重",
      "奖品名称",
      "昨日+今日投注要求（MXN）",
      "昨日+今日充值要求（MXN）"
     ],
     "rows": [
      [
       "1",
       "45",
       "$12",
       "500",
       "100"
      ],
      [
       "2",
       "60",
       "Giros gratis $1*5",
       "50",
       "0"
      ],
      [
       "3",
       "60",
       "Evento Gacha*1",
       "50",
       "0"
      ],
      [
       "4",
       "1",
       "$333",
       "11000",
       "2000"
      ],
      [
       "5",
       "155",
       "Depósito +10%",
       "0",
       "0"
      ],
      [
       "6",
       "60",
       "Evento Gacha*1",
       "200",
       "0"
      ],
      [
       "7",
       "15",
       "$52",
       "1500",
       "300"
      ],
      [
       "8",
       "60",
       "Apuestas Deportivas $10",
       "200",
       "0"
      ]
     ]
    },
    {
     "caption": "Mega 原配置（VIP12）",
     "cols": [
      "排序",
      "权重",
      "奖品名称",
      "昨日+今日投注要求（MXN）",
      "昨日+今日充值要求（MXN）"
     ],
     "rows": [
      [
       "1",
       "40",
       "Free Sports Bet $40",
       "200",
       "0"
      ],
      [
       "2",
       "30",
       "$77.77",
       "500",
       "100"
      ],
      [
       "3",
       "80",
       "Free Sports Bet $20",
       "50",
       "0"
      ],
      [
       "4",
       "10",
       "$177.77",
       "1500",
       "300"
      ],
      [
       "5",
       "10",
       "Free Spins $2×10",
       "200",
       "0"
      ],
      [
       "6",
       "100",
       "Deposit +10%",
       "0",
       "0"
      ],
      [
       "7",
       "60",
       "$17.77",
       "200",
       "0"
      ],
      [
       "8",
       "10",
       "Deposit +20%",
       "0",
       "0"
      ],
      [
       "9",
       "100",
       "Evento Gacha*1",
       "50",
       "0"
      ],
      [
       "10",
       "60",
       "Free Spins $2×5",
       "50",
       "0"
      ],
      [
       "11",
       "10",
       "Evento Gacha*2",
       "200",
       "0"
      ],
      [
       "12",
       "100",
       "$7.77",
       "50",
       "0"
      ]
     ]
    },
    {
     "caption": "Mega 更新配置（VIP11）",
     "cols": [
      "排序",
      "权重",
      "奖品名称",
      "昨日+今日投注要求（MXN）",
      "昨日+今日充值要求（MXN）"
     ],
     "rows": [
      [
       "1",
       "45",
       "$52",
       "500",
       "100"
      ],
      [
       "2",
       "60",
       "Giros gratis $2*10",
       "50",
       "0"
      ],
      [
       "3",
       "60",
       "Evento Gacha*1",
       "50",
       "0"
      ],
      [
       "4",
       "1",
       "$777",
       "25000",
       "3000"
      ],
      [
       "5",
       "155",
       "Depósito +15%",
       "0",
       "0"
      ],
      [
       "6",
       "60",
       "Evento Gacha*1",
       "200",
       "0"
      ],
      [
       "7",
       "15",
       "$118",
       "1500",
       "300"
      ],
      [
       "8",
       "60",
       "Apuestas Deportivas $20",
       "200",
       "0"
      ]
     ]
    }
   ],
   "after": [
    "活动说明、活动内容（西语、英语）：解锁等级改为 VIP2/VIP8/VIP11",
    "活动图、轮播图 / 弹窗图（西语、英语）：大奖金额由 177.77 改为 777，仅改数字",
    "替换位置：线下活动活动图；首页、Casino、休闲、真人、iOS、iOS Casino 首页的轮播图 / 弹窗图（Casino组件配置、体育首页配置两处页面原为未发布，仅保存未发布）",
    "真人首页轮播图英文按钮文字：GIRAR AHORA 改为 SPIN NOW"
   ],
   "afterNote": "每日 1 次免费、奖励打码 1 倍、适用游戏不限制不变",
   "view": {
    "tablesIn": "奖励",
    "groups": [
     {
      "c": "奖励",
      "items": [
       {
        "k": "三档奖池",
        "a": "12项",
        "b": "8项",
        "sub": "奖品、权重和投注/充值要求调整（见下表），每档权重合计456"
       },
       {
        "t": "存款优惠改为转盘专用新道具：初级 Depósito +10%（72415，最高 100）、中级 Depósito +10%（72416，最高 500）、高级 Depósito +15%（72417，最高 1,500），均为打码 20 倍"
       }
      ]
     },
     {
      "c": "规则",
      "items": [
       {
        "k": "Mega 解锁等级",
        "a": "VIP12",
        "b": "VIP11"
       }
      ]
     },
     {
      "c": "文案",
      "items": [
       {
        "k": "活动说明、活动内容（西语、英语）解锁等级",
        "b": "VIP2/VIP8/VIP11"
       },
       {
        "k": "真人首页轮播图英文按钮文字",
        "a": "GIRAR AHORA",
        "b": "SPIN NOW"
       }
      ]
     },
     {
      "c": "图片",
      "items": [
       {
        "k": "活动图、轮播图 / 弹窗图（西语、英语）大奖金额",
        "a": "177.77",
        "b": "777",
        "n": "仅改数字"
       },
       {
        "k": "替换位置",
        "t": "线下活动活动图；首页、Casino、休闲、真人、iOS、iOS Casino 首页的轮播图 / 弹窗图",
        "sub": "（Casino组件配置、体育首页配置两处页面原为未发布，仅保存未发布）"
       }
      ]
     }
    ]
   },
   "backendOp": "TOPevan",
   "larkOp": "Evan"
  }
 ],
 "notes": {
  "chips": [
   "金额单位 MXN",
   "时间均为墨西哥时间",
   "打码按倍数计算"
  ],
  "text": "文中所有时间均为墨西哥时间（标注「墨西哥时间」），金额单位为 MXN。「打码 N 倍」指领取奖励后需完成奖励金额 × N 的有效投注。「0 时」指墨西哥时间 0 点。"
 },
 "bannerCards": [
  {
   "id": "b_4_1",
   "g": "Casino",
   "t": "首页轮播",
   "pg": "Casino首页·非默认",
   "so": 1,
   "as": [
    "firstdep"
   ],
   "pt": {
    "firstdep": "首存 100–10,000 MXN，奖励 10%–50%（注册 48 小时内）"
   },
   "es": "assets/banners/b_4_1-es.webp",
   "en": "assets/banners/b_4_1-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_4_1-es.jpg",
     "s": "888×390 · JPG · 59 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_4_1-en.jpg",
     "s": "888×390 · JPG · 55 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › Casino首页组件配置 › 首页轮播图 › 排序1（西语/英语分别配置）",
   "sp_zh": "首存奖金最高 50%",
   "dm": "仅 storea.betroia.com"
  },
  {
   "id": "b_4_2",
   "g": "Casino",
   "t": "首页轮播",
   "pg": "Casino首页·非默认",
   "so": 2,
   "as": [
    "cycle7"
   ],
   "pt": {
    "cycle7": "每天 5 次免费旋转（MX$0.5 × 5），7 天循环"
   },
   "es": "assets/banners/b_4_2-es.webp",
   "en": "assets/banners/b_4_2-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_4_2-es.jpg",
     "s": "888×390 · JPG · 64 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_4_2-en.jpg",
     "s": "888×390 · JPG · 65 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › Casino首页组件配置 › 首页轮播图 › 排序2（西语/英语分别配置）",
   "sp_zh": "7 天签到，5 次免费旋转",
   "dm": "仅 storea.betroia.com"
  },
  {
   "id": "b_4_3",
   "g": "Casino",
   "t": "首页轮播",
   "pg": "Casino首页·非默认",
   "so": 3,
   "as": [
    "chest"
   ],
   "pt": {
    "chest": "邀请好友开宝箱，单个宝箱 50–300,000 MXN"
   },
   "es": "assets/banners/b_4_3-es.webp",
   "en": "assets/banners/b_4_3-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_4_3-es.jpg",
     "s": "888×390 · JPG · 70 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_4_3-en.jpg",
     "s": "888×390 · JPG · 68 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › Casino首页组件配置 › 首页轮播图 › 排序3（西语/英语分别配置）",
   "sp_zh": "邀请宝箱 MXN$1,276,360",
   "ttl": {
    "es": "Cofre del Tesoro por Referidos",
    "en": "Referral Treasure Chest"
   },
   "dm": "仅 storea.betroia.com"
  },
  {
   "id": "b_4_4",
   "g": "Casino",
   "t": "首页轮播",
   "pg": "Casino首页·非默认",
   "so": 4,
   "as": [
    "dailyloss"
   ],
   "pt": {
    "dailyloss": "前一日亏损返固定 3–250 MXN"
   },
   "es": "assets/banners/b_4_4-es.webp",
   "en": "assets/banners/b_4_4-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_4_4-es.jpg",
     "s": "888×390 · JPG · 68 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_4_4-en.jpg",
     "s": "888×390 · JPG · 177 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › Casino首页组件配置 › 首页轮播图 › 排序4（西语/英语分别配置）",
   "sp_zh": "每日返现最高 $250",
   "dm": "仅 storea.betroia.com"
  },
  {
   "id": "b_4_5",
   "g": "Casino",
   "t": "首页轮播",
   "pg": "Casino首页·非默认",
   "so": 5,
   "as": [
    "sportscombo"
   ],
   "pt": {
    "sportscombo": "串关赔率最高 +50%"
   },
   "es": "assets/banners/b_4_5-es.webp",
   "en": "assets/banners/b_4_5-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_4_5-es.jpg",
     "s": "888×390 · JPG · 55 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_4_5-en.jpg",
     "s": "888×390 · JPG · 55 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › Casino首页组件配置 › 首页轮播图 › 排序5（西语/英语分别配置）",
   "sp_zh": "串关加成最高 +50%",
   "dm": "仅 storea.betroia.com"
  },
  {
   "id": "b_4_6",
   "g": "Casino",
   "t": "首页轮播",
   "pg": "Casino首页·非默认",
   "so": 6,
   "as": [
    "wheel"
   ],
   "pt": {
    "wheel": "每天 1 次免费转盘，最高赢 MX$777"
   },
   "es": "assets/banners/b_4_6-es.webp",
   "en": "assets/banners/b_4_6-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_4_6-es.jpg",
     "s": "888×390 · JPG · 108 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_4_6-en.jpg",
     "s": "888×390 · JPG · 104 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › Casino首页组件配置 › 首页轮播图 › 排序6（西语/英语分别配置）",
   "sp_zh": "幸运转盘最高 $777",
   "ot": "2026-12-16 06:07（墨西哥时间）",
   "dm": "仅 storea.betroia.com",
   "off": 1
  },
  {
   "id": "b_6_2",
   "g": "iOS",
   "t": "首页轮播",
   "pg": "iOS Casino",
   "so": 2,
   "as": [
    "firstdep"
   ],
   "pt": {
    "firstdep": "首存 100–10,000 MXN，奖励 10%–50%（注册 48 小时内）"
   },
   "es": "assets/banners/b_6_2-es-1211.webp",
   "en": "assets/banners/b_6_2-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_6_2-es-1211.jpg",
     "s": "1053×585 · JPG · 226 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/b_6_2-en.jpg",
     "s": "970×540 · JPG · 419 KB",
     "d": "970×540"
    }
   },
   "bp": "运营中心 › 前端管理 › IOS_Casino组件配置 › CASINO轮播图 › 排序2（西语/英语分别配置）",
   "sp_zh": "首存奖金最高 50%"
  },
  {
   "id": "b_6_3",
   "g": "iOS",
   "t": "首页轮播",
   "pg": "iOS Casino",
   "so": 3,
   "as": [
    "signin7"
   ],
   "pt": {
    "signin7": "新人前 7 天每日签到领奖"
   },
   "es": "assets/banners/b_6_3-es.webp",
   "en": "assets/banners/b_6_3-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_6_3-es.jpg",
     "s": "1053×585 · JPG · 294 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/b_6_3-en.jpg",
     "s": "970×540 · JPG · 388 KB",
     "d": "970×540"
    }
   },
   "bp": "运营中心 › 前端管理 › IOS_Casino组件配置 › CASINO轮播图 › 排序3（西语/英语分别配置）",
   "sp_zh": "新用户 7 天奖励"
  },
  {
   "id": "b_6_4",
   "g": "iOS",
   "t": "首页轮播",
   "pg": "iOS Casino",
   "so": 4,
   "as": [
    "wheel"
   ],
   "pt": {
    "wheel": "每天 1 次免费转盘，最高赢 MX$777"
   },
   "es": "assets/banners/b_6_4-es.webp",
   "en": "assets/banners/b_6_4-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_6_4-es.jpg",
     "s": "1053×585 · JPG · 132 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/b_6_4-en.jpg",
     "s": "970×540 · JPG · 118 KB",
     "d": "970×540"
    }
   },
   "bp": "运营中心 › 前端管理 › IOS_Casino组件配置 › CASINO轮播图 › 排序4（西语/英语分别配置）",
   "sp_zh": "幸运转盘最高赢 $777",
   "off": 1,
   "ot": "2026-12-16 06:07（墨西哥时间）"
  },
  {
   "id": "b_6_5",
   "g": "iOS",
   "t": "首页轮播",
   "pg": "iOS Casino",
   "so": 5,
   "as": [
    "vipmonth"
   ],
   "pt": {
    "vipmonth": "每月 1 日发工资 7.7–7,777.7 MXN，VIP5 起"
   },
   "es": "assets/banners/b_6_5-es.webp",
   "en": "assets/banners/b_6_5-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_6_5-es.jpg",
     "s": "1053×585 · JPG · 292 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/b_6_5-en.jpg",
     "s": "970×540 · JPG · 400 KB",
     "d": "970×540"
    }
   },
   "bp": "运营中心 › 前端管理 › IOS_Casino组件配置 › CASINO轮播图 › 排序5（西语/英语分别配置）",
   "sp_zh": "月薪最高 $7777.7",
   "iw": [
    "金额写法不一致：$7777.7 / $7,777.70"
   ]
  },
  {
   "id": "b_6_6",
   "g": "iOS",
   "t": "首页轮播",
   "pg": "iOS Casino",
   "so": 6,
   "as": [
    "vipweek"
   ],
   "pt": {
    "vipweek": "上周亏损按 VIP 等级返 1%–20%（VIP3 起，VIP15 才有 20%）"
   },
   "es": "assets/banners/b_6_6-es.webp",
   "en": "assets/banners/b_6_6-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_6_6-es.jpg",
     "s": "1053×585 · JPG · 310 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/b_6_6-en.jpg",
     "s": "970×540 · JPG · 412 KB",
     "d": "970×540"
    }
   },
   "bp": "运营中心 › 前端管理 › IOS_Casino组件配置 › CASINO轮播图 › 排序6（西语/英语分别配置）",
   "sp_zh": "每周亏损返还 20%",
   "iw": [
    "西语 20%，英文 UP TO 20%"
   ]
  },
  {
   "id": "b_6_7",
   "g": "iOS",
   "t": "首页轮播",
   "pg": "iOS Casino",
   "so": 7,
   "as": [
    "vipup"
   ],
   "pt": {
    "vipup": "VIP2–VIP15 升级领固定奖励，最高 MX$100,000"
   },
   "es": "assets/banners/b_6_7-es.webp",
   "en": "assets/banners/b_6_7-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_6_7-es.jpg",
     "s": "878×488 · JPG · 365 KB",
     "d": "878×488"
    },
    "en": {
     "p": "assets/banners/orig/b_6_7-en.jpg",
     "s": "970×540 · JPG · 420 KB",
     "d": "970×540"
    }
   },
   "bp": "运营中心 › 前端管理 › IOS_Casino组件配置 › CASINO轮播图 › 排序7（西语/英语分别配置）",
   "sp_zh": "升级奖励最高 $100,000"
  },
  {
   "id": "b_6_8",
   "g": "iOS",
   "t": "首页轮播",
   "pg": "iOS Casino",
   "so": 8,
   "as": [
    "invite"
   ],
   "pt": {
    "invite": "邀请人每位 100 MXN，被邀请人 50 MXN"
   },
   "es": "assets/banners/b_6_8-es-e80458.webp",
   "en": "assets/banners/b_6_8-en-efd126.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_6_8-es-e80458.jpg",
     "s": "776×432 · JPG · 134 KB",
     "d": "776×432"
    },
    "en": {
     "p": "assets/banners/orig/b_6_8-en-efd126.jpg",
     "s": "776×432 · JPG · 120 KB",
     "d": "776×432"
    }
   },
   "bp": "运营中心 › 前端管理 › IOS_Casino组件配置 › CASINO轮播图 › 排序8（西语/英语分别配置）",
   "sp_zh": "邀请好友，每邀请一位最高赚 MX$150 奖励",
   "iw": [
    "西语槽放的是英文图"
   ]
  },
  {
   "id": "b_5_1",
   "g": "iOS",
   "t": "首页轮播",
   "pg": "iOS 首页",
   "so": 1,
   "as": [
    "invite"
   ],
   "pt": {
    "invite": "邀请人每位 100 MXN，被邀请人 50 MXN"
   },
   "es": "assets/banners/b_5_1-es-e80458.webp",
   "en": "assets/banners/b_5_1-en-efd126.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_5_1-es-e80458.jpg",
     "s": "776×432 · JPG · 134 KB",
     "d": "776×432"
    },
    "en": {
     "p": "assets/banners/orig/b_5_1-en-efd126.jpg",
     "s": "776×432 · JPG · 120 KB",
     "d": "776×432"
    }
   },
   "bp": "运营中心 › 前端管理 › IOS首页组件配置 › 首页轮播图 › 排序1（西语/英语分别配置）",
   "sp_zh": "邀请好友，每邀请一位最高赚 MX$150 奖励",
   "iw": [
    "西语槽放的是英文图"
   ]
  },
  {
   "id": "b_5_3",
   "g": "iOS",
   "t": "首页轮播",
   "pg": "iOS 首页",
   "so": 3,
   "as": [
    "firstdep"
   ],
   "pt": {
    "firstdep": "首存 100–10,000 MXN，奖励 10%–50%（注册 48 小时内）"
   },
   "es": "assets/banners/b_5_3-es-1211.webp",
   "en": "assets/banners/b_5_3-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_5_3-es-1211.jpg",
     "s": "1053×585 · JPG · 226 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/b_5_3-en.jpg",
     "s": "776×432 · JPG · 289 KB",
     "d": "776×432"
    }
   },
   "bp": "运营中心 › 前端管理 › IOS首页组件配置 › 首页轮播图 › 排序3（西语/英语分别配置）",
   "sp_zh": "首存奖金最高 50%"
  },
  {
   "id": "b_5_4",
   "g": "iOS",
   "t": "首页轮播",
   "pg": "iOS 首页",
   "so": 4,
   "as": [
    "signin7"
   ],
   "pt": {
    "signin7": "新人前 7 天每日签到领奖"
   },
   "es": "assets/banners/b_5_4-es.webp",
   "en": "assets/banners/b_5_4-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_5_4-es.jpg",
     "s": "1053×585 · JPG · 294 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/b_5_4-en.jpg",
     "s": "776×432 · JPG · 265 KB",
     "d": "776×432"
    }
   },
   "bp": "运营中心 › 前端管理 › IOS首页组件配置 › 首页轮播图 › 排序4（西语/英语分别配置）",
   "sp_zh": "新用户 7 天奖励"
  },
  {
   "id": "b_5_5",
   "g": "iOS",
   "t": "首页轮播",
   "pg": "iOS 首页",
   "so": 5,
   "as": [
    "wheel"
   ],
   "pt": {
    "wheel": "每天 1 次免费转盘，最高赢 MX$777"
   },
   "es": "assets/banners/b_5_5-es.webp",
   "en": "assets/banners/b_5_5-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_5_5-es.jpg",
     "s": "1053×585 · JPG · 132 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/b_5_5-en.jpg",
     "s": "702×390 · JPG · 73 KB",
     "d": "702×390"
    }
   },
   "bp": "运营中心 › 前端管理 › IOS首页组件配置 › 首页轮播图 › 排序5（西语/英语分别配置）",
   "sp_zh": "幸运转盘最高赢 $777",
   "off": 1,
   "ot": "2026-12-16 06:07（墨西哥时间）"
  },
  {
   "id": "b_5_6",
   "g": "iOS",
   "t": "首页轮播",
   "pg": "iOS 首页",
   "so": 6,
   "as": [
    "vipmonth"
   ],
   "pt": {
    "vipmonth": "每月 1 日发工资 7.7–7,777.7 MXN，VIP5 起"
   },
   "es": "assets/banners/b_5_6-es.webp",
   "en": "assets/banners/b_5_6-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_5_6-es.jpg",
     "s": "1053×585 · JPG · 292 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/b_5_6-en.jpg",
     "s": "702×390 · JPG · 235 KB",
     "d": "702×390"
    }
   },
   "bp": "运营中心 › 前端管理 › IOS首页组件配置 › 首页轮播图 › 排序6（西语/英语分别配置）",
   "sp_zh": "月薪最高 $7777.7",
   "iw": [
    "金额写法不一致 $7777.7 / $7,777.70"
   ]
  },
  {
   "id": "b_5_7",
   "g": "iOS",
   "t": "首页轮播",
   "pg": "iOS 首页",
   "so": 7,
   "as": [
    "vipweek"
   ],
   "pt": {
    "vipweek": "上周亏损按 VIP 等级返 1%–20%（VIP3 起，VIP15 才有 20%）"
   },
   "es": "assets/banners/b_5_7-es.webp",
   "en": "assets/banners/b_5_7-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_5_7-es.jpg",
     "s": "1053×585 · JPG · 310 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/b_5_7-en.jpg",
     "s": "970×540 · JPG · 412 KB",
     "d": "970×540"
    }
   },
   "bp": "运营中心 › 前端管理 › IOS首页组件配置 › 首页轮播图 › 排序7（西语/英语分别配置）",
   "sp_zh": "每周亏损返还 20%",
   "iw": [
    "西语 20%，英文 UP TO 20%"
   ]
  },
  {
   "id": "b_5_8",
   "g": "iOS",
   "t": "首页轮播",
   "pg": "iOS 首页",
   "so": 8,
   "as": [
    "vipup"
   ],
   "pt": {
    "vipup": "VIP2–VIP15 升级领固定奖励，最高 MX$100,000"
   },
   "es": "assets/banners/b_5_8-es.webp",
   "en": "assets/banners/b_5_8-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_5_8-es.jpg",
     "s": "878×488 · JPG · 365 KB",
     "d": "878×488"
    },
    "en": {
     "p": "assets/banners/orig/b_5_8-en.jpg",
     "s": "970×540 · JPG · 420 KB",
     "d": "970×540"
    }
   },
   "bp": "运营中心 › 前端管理 › IOS首页组件配置 › 首页轮播图 › 排序8（西语/英语分别配置）",
   "sp_zh": "升级奖励最高 $100,000"
  },
  {
   "id": "b_5_9",
   "g": "iOS",
   "t": "首页轮播",
   "pg": "iOS 首页",
   "so": 9,
   "as": [
    "vipday"
   ],
   "pt": {
    "vipday": "老虎机日投注返利 0.20%–1.00%，最高 MX$10,000"
   },
   "es": "assets/banners/b_5_9-es.webp",
   "en": "assets/banners/b_5_9-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_5_9-es.jpg",
     "s": "970×540 · JPG · 408 KB",
     "d": "970×540"
    },
    "en": {
     "p": "assets/banners/orig/b_5_9-en.jpg",
     "s": "970×540 · JPG · 397 KB",
     "d": "970×540"
    }
   },
   "bp": "运营中心 › 前端管理 › IOS首页组件配置 › 首页轮播图 › 排序9（西语/英语分别配置）",
   "sp_zh": "VIP 每日返水，最高赢 $10,000"
  },
  {
   "id": "b_5_10",
   "g": "iOS",
   "t": "首页轮播",
   "pg": "iOS 首页",
   "so": 10,
   "as": [
    "gacha"
   ],
   "pt": {
    "gacha": "集齐 5 张不同卡片兑换 MX$50"
   },
   "es": "assets/banners/b_5_10-es-1211.webp",
   "en": "assets/banners/b_5_10-en-1211.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_5_10-es-1211.jpg",
     "s": "1164×648 · JPG · 242 KB",
     "d": "1164×648"
    },
    "en": {
     "p": "assets/banners/orig/b_5_10-en-1211.jpg",
     "s": "970×540 · JPG · 189 KB",
     "d": "970×540"
    }
   },
   "bp": "运营中心 › 前端管理 › IOS首页组件配置 › 首页轮播图 › 排序10（西语/英语分别配置）",
   "sp_zh": "玩扭蛋赢 $50"
  },
  {
   "id": "theme_newbie",
   "g": "主题页",
   "t": "主题页",
   "pg": "新人活动集中展示页",
   "as": [
    "app",
    "signin7",
    "newloss",
    "cycle7",
    "firstdep"
   ],
   "pt": {
    "app": "下载 APP 并登录领 5 MXN",
    "signin7": "新人前 7 天每日签到领奖",
    "newloss": "新人注册 3 天内亏损返 10%，最高 50 MXN",
    "cycle7": "每天 5 次免费旋转（MX$0.5 × 5），7 天循环",
    "firstdep": "首存 100–10,000 MXN，奖励 10%–50%（注册 48 小时内）"
   },
   "es": "assets/banners/theme_newbie-es.webp",
   "en": "assets/banners/theme_newbie-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/theme_newbie-es.jpg",
     "s": "1440×3015 · JPG · 170 KB",
     "d": "1440×3015"
    },
    "en": {
     "p": "assets/banners/orig/theme_newbie-en.jpg",
     "s": "1440×3015 · JPG · 171 KB",
     "d": "1440×3015"
    }
   },
   "vars": [
    {
     "es": {
      "p": "assets/banners/orig/theme_newbie-v1-es.png",
      "s": "231×231 · PNG · 36 KB",
      "d": "231×231",
      "t": "assets/banners/theme_newbie-v1-es.webp",
      "ts": [
       231,
       231
      ]
     },
     "en": {
      "p": "assets/banners/orig/theme_newbie-v1-en.png",
      "s": "231×231 · PNG · 36 KB",
      "d": "231×231",
      "t": "assets/banners/theme_newbie-v1-en.webp",
      "ts": [
       231,
       231
      ]
     },
     "l": "子活动1",
     "a": "firstdep"
    },
    {
     "es": {
      "p": "assets/banners/orig/theme_newbie-v2-es.png",
      "s": "231×231 · PNG · 38 KB",
      "d": "231×231",
      "t": "assets/banners/theme_newbie-v2-es.webp",
      "ts": [
       231,
       231
      ]
     },
     "en": {
      "p": "assets/banners/orig/theme_newbie-v2-en.png",
      "s": "231×231 · PNG · 38 KB",
      "d": "231×231",
      "t": "assets/banners/theme_newbie-v2-en.webp",
      "ts": [
       231,
       231
      ]
     },
     "l": "子活动2",
     "a": "newloss"
    },
    {
     "es": {
      "p": "assets/banners/orig/theme_newbie-v3-es.png",
      "s": "231×231 · PNG · 32 KB",
      "d": "231×231",
      "t": "assets/banners/theme_newbie-v3-es.webp",
      "ts": [
       231,
       231
      ]
     },
     "en": {
      "p": "assets/banners/orig/theme_newbie-v3-en.png",
      "s": "231×231 · PNG · 32 KB",
      "d": "231×231",
      "t": "assets/banners/theme_newbie-v3-en.webp",
      "ts": [
       231,
       231
      ]
     },
     "l": "子活动3",
     "a": "signin7"
    },
    {
     "es": {
      "p": "assets/banners/orig/theme_newbie-v4-es.png",
      "s": "231×231 · PNG · 30 KB",
      "d": "231×231",
      "t": "assets/banners/theme_newbie-v4-es.webp",
      "ts": [
       231,
       231
      ]
     },
     "en": {
      "p": "assets/banners/orig/theme_newbie-v4-en.png",
      "s": "231×231 · PNG · 30 KB",
      "d": "231×231",
      "t": "assets/banners/theme_newbie-v4-en.webp",
      "ts": [
       231,
       231
      ]
     },
     "l": "子活动4",
     "a": "app"
    },
    {
     "es": {
      "p": "assets/banners/orig/theme_newbie-v5-es.png",
      "s": "231×231 · PNG · 104 KB",
      "d": "231×231",
      "t": "assets/banners/theme_newbie-v5-es.webp",
      "ts": [
       231,
       231
      ]
     },
     "en": {
      "p": "assets/banners/orig/theme_newbie-v5-en.png",
      "s": "231×231 · PNG · 104 KB",
      "d": "231×231",
      "t": "assets/banners/theme_newbie-v5-en.webp",
      "ts": [
       231,
       231
      ]
     },
     "l": "子活动5",
     "a": "cycle7"
    }
   ],
   "sub": {
    "app": {
     "es": "assets/banners/theme_newbie-sub-app-es.webp",
     "en": "assets/banners/theme_newbie-sub-app-en.webp",
     "te": "DESCARGA Y RECIBE MXN$5",
     "tn": "DOWNLOAD & GET MXN$5"
    },
    "firstdep": {
     "es": "assets/banners/theme_newbie-sub-firstdep-es.webp",
     "en": "assets/banners/theme_newbie-sub-firstdep-en.webp",
     "te": "HASTA 50% DE BONO",
     "tn": "GET UP TO 50% BONUS"
    },
    "signin7": {
     "es": "assets/banners/theme_newbie-sub-signin7-es.webp",
     "en": "assets/banners/theme_newbie-sub-signin7-en.webp",
     "te": "7 DÍAS DE RECOMPENSAS",
     "tn": "7 DAYS OF REWARDS"
    },
    "newloss": {
     "es": "assets/banners/theme_newbie-sub-newloss-es.webp",
     "en": "assets/banners/theme_newbie-sub-newloss-en.webp",
     "te": "10% DE CASHBACK DIARIO",
     "tn": "10% DAILY CASHBACK"
    },
    "cycle7": {
     "es": "assets/banners/theme_newbie-sub-cycle7-es.webp",
     "en": "assets/banners/theme_newbie-sub-cycle7-en.webp",
     "te": "MÁS DE 100 GIROS GRATIS",
     "tn": "100+ FREE SPINS"
    }
   },
   "bp": "活动中心 › 主题页活动配置 › 新人活动集中展示（主图 + 子活动 1–5）",
   "sp_zh": "4 项新人奖励，总奖励 MXN$5,777+"
  },
  {
   "id": "b_2_1",
   "g": "休闲",
   "t": "首页轮播",
   "pg": "休闲首页",
   "so": 1,
   "as": [
    "vipweek"
   ],
   "pt": {
    "vipweek": "上周亏损按 VIP 等级返 1%–20%（VIP3 起，VIP15 才有 20%）"
   },
   "es": "assets/banners/b_2_1-es.webp",
   "en": "assets/banners/b_2_1-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_2_1-es.jpg",
     "s": "888×390 · JPG · 47 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_2_1-en.jpg",
     "s": "888×390 · JPG · 47 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › 休闲首页配置 › 休闲首页轮播图 › 排序1（西语/英语分别配置）",
   "sp_zh": "返现 20%"
  },
  {
   "id": "b_2_2",
   "g": "休闲",
   "t": "首页轮播",
   "pg": "休闲首页",
   "so": 2,
   "as": [
    "vipup"
   ],
   "pt": {
    "vipup": "VIP2–VIP15 升级领固定奖励，最高 MX$100,000"
   },
   "es": "assets/banners/b_2_2-es.webp",
   "en": "assets/banners/b_2_2-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_2_2-es.jpg",
     "s": "888×390 · JPG · 49 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_2_2-en.jpg",
     "s": "888×390 · JPG · 47 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › 休闲首页配置 › 休闲首页轮播图 › 排序2（西语/英语分别配置）",
   "sp_zh": "升级 $100,000"
  },
  {
   "id": "b_2_3",
   "g": "休闲",
   "t": "首页轮播",
   "pg": "休闲首页",
   "so": 3,
   "as": [
    "vipmonth"
   ],
   "pt": {
    "vipmonth": "每月 1 日发工资 7.7–7,777.7 MXN，VIP5 起"
   },
   "es": "assets/banners/b_2_3-es.webp",
   "en": "assets/banners/b_2_3-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_2_3-es.jpg",
     "s": "888×390 · JPG · 46 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_2_3-en.jpg",
     "s": "888×390 · JPG · 42 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › 休闲首页配置 › 休闲首页轮播图 › 排序3（西语/英语分别配置）",
   "sp_zh": "月度奖励最高 $7,777.70"
  },
  {
   "id": "b_2_4",
   "g": "休闲",
   "t": "首页轮播",
   "pg": "休闲首页",
   "so": 4,
   "as": [
    "gacha"
   ],
   "pt": {
    "gacha": "集齐 5 张不同卡片兑换 MX$50"
   },
   "es": "assets/banners/b_2_4-es.webp",
   "en": "assets/banners/b_2_4-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_2_4-es.jpg",
     "s": "888×390 · JPG · 62 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_2_4-en.jpg",
     "s": "888×390 · JPG · 61 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › 休闲首页配置 › 休闲首页轮播图 › 排序4（西语/英语分别配置）",
   "sp_zh": "扭蛋 MX$50"
  },
  {
   "id": "b_2_5",
   "g": "休闲",
   "t": "首页轮播",
   "pg": "休闲首页",
   "so": 5,
   "as": [
    "signin7"
   ],
   "pt": {
    "signin7": "新人前 7 天每日签到领奖"
   },
   "es": "assets/banners/b_2_5-es.webp",
   "en": "assets/banners/b_2_5-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_2_5-es.jpg",
     "s": "888×390 · JPG · 39 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_2_5-en.jpg",
     "s": "888×390 · JPG · 38 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › 休闲首页配置 › 休闲首页轮播图 › 排序5（西语/英语分别配置）",
   "sp_zh": "每日签到"
  },
  {
   "id": "b_2_6",
   "g": "休闲",
   "t": "首页轮播",
   "pg": "休闲首页",
   "so": 6,
   "as": [
    "wheel"
   ],
   "pt": {
    "wheel": "每天 1 次免费转盘，最高赢 MX$777"
   },
   "es": "assets/banners/b_2_6-es.webp",
   "en": "assets/banners/b_2_6-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_2_6-es.jpg",
     "s": "888×390 · JPG · 45 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_2_6-en.jpg",
     "s": "888×390 · JPG · 43 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › 休闲首页配置 › 休闲首页轮播图 › 排序6（西语/英语分别配置）",
   "sp_zh": "幸运转盘",
   "ot": "2026-12-16 06:07（墨西哥时间）",
   "off": 1
  },
  {
   "id": "sportside_agent",
   "g": "侧边栏",
   "t": "侧边栏",
   "pg": "体育侧边菜单栏",
   "so": 0,
   "as": [
    "agent",
    "invite",
    "chest"
   ],
   "pt": {
    "agent": "邀请好友赚收益，收益可提现",
    "invite": "邀请人每位 100 MXN，被邀请人 50 MXN",
    "chest": "邀请好友开宝箱，单个宝箱 50–300,000 MXN"
   },
   "es": "assets/banners/sportside_agent-es.webp",
   "en": "assets/banners/sportside_agent-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/sportside_agent-es.png",
     "s": "648×231 · PNG · 83 KB",
     "d": "648×231"
    },
    "en": {
     "p": "assets/banners/orig/sportside_agent-en.png",
     "s": "648×231 · PNG · 74 KB",
     "d": "648×231"
    }
   },
   "vars": [
    {
     "es": {
      "p": "assets/banners/orig/sportside_agent-v1-es.png",
      "s": "1053×240 · PNG · 95 KB",
      "d": "1053×240",
      "t": "assets/banners/sportside_agent-v1-es.webp",
      "ts": [
       480,
       109
      ]
     },
     "en": {
      "p": "assets/banners/orig/sportside_agent-v1-en.png",
      "s": "1053×240 · PNG · 97 KB",
      "d": "1053×240",
      "t": "assets/banners/sportside_agent-v1-en.webp",
      "ts": [
       480,
       109
      ]
     },
     "l": "H5"
    },
    {
     "es": {
      "p": "assets/banners/orig/sportside_agent-v2-es.png",
      "s": "126×150 · PNG · 15 KB",
      "d": "126×150",
      "t": "assets/banners/sportside_agent-v2-es.webp",
      "ts": [
       126,
       150
      ]
     },
     "en": {
      "p": "assets/banners/orig/sportside_agent-v2-en.png",
      "s": "126×150 · PNG · 15 KB",
      "d": "126×150",
      "t": "assets/banners/sportside_agent-v2-en.webp",
      "ts": [
       126,
       150
      ]
     },
     "l": "收起态小图"
    }
   ],
   "bp": "运营中心 › 前端管理 › 体育侧边菜单栏 › 体育侧边栏代理邀请（电脑版 / H5 / 收起态小图，西语/英语分别配置）",
   "sp_zh": "邀请赚钱，邀请收益可提现"
  },
  {
   "id": "sportside_dl",
   "g": "侧边栏",
   "t": "侧边栏",
   "pg": "体育侧边菜单栏",
   "so": 0,
   "as": [
    "app"
   ],
   "pt": {
    "app": "下载 APP 并登录领 5 MXN"
   },
   "es": "assets/banners/sportside_dl-es.webp",
   "en": "assets/banners/sportside_dl-en-a77b74.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/sportside_dl-es.png",
     "s": "663×285 · PNG · 74 KB",
     "d": "663×285"
    },
    "en": {
     "p": "assets/banners/orig/sportside_dl-en-a77b74.png",
     "s": "663×285 · PNG · 65 KB",
     "d": "663×285"
    }
   },
   "vars": [
    {
     "es": {
      "p": "assets/banners/orig/sportside_dl-v1-es.png",
      "s": "1053×243 · PNG · 80 KB",
      "d": "1053×243",
      "t": "assets/banners/sportside_dl-v1-es.webp",
      "ts": [
       480,
       111
      ]
     },
     "en": {
      "p": "assets/banners/orig/sportside_dl-v1-en-902441.png",
      "s": "1053×243 · PNG · 93 KB",
      "d": "1053×243",
      "t": "assets/banners/sportside_dl-v1-en-902441.webp",
      "ts": [
       480,
       111
      ]
     },
     "l": "H5"
    },
    {
     "es": {
      "p": "assets/banners/orig/sportside_dl-v2-es.png",
      "s": "126×150 · PNG · 12 KB",
      "d": "126×150",
      "t": "assets/banners/sportside_dl-v2-es.webp",
      "ts": [
       126,
       150
      ]
     },
     "en": {
      "p": "assets/banners/orig/sportside_dl-v2-en.png",
      "s": "126×150 · PNG · 12 KB",
      "d": "126×150",
      "t": "assets/banners/sportside_dl-v2-en.webp",
      "ts": [
       126,
       150
      ]
     },
     "l": "收起态小图"
    }
   ],
   "bp": "运营中心 › 前端管理 › 体育侧边菜单栏 › 体育侧边栏下载APP（电脑版 / H5 / 收起态小图，西语/英语分别配置）",
   "sp_zh": "下载 APP，领取专属奖金",
   "iw": [
    "英文槽放的是西语图"
   ]
  },
  {
   "id": "side_xmas",
   "g": "侧边栏",
   "t": "侧边栏",
   "pg": "侧边菜单栏",
   "so": 0,
   "as": [
    "xmasny"
   ],
   "pt": {
    "xmasny": "集雪花点亮圣诞树 12 盏灯，每盏一份奖励（12-16 ~ 12-27）"
   },
   "es": "assets/banners/side_xmas-es-x317.webp",
   "en": "assets/banners/side_xmas-en-x317.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/side_xmas-es-x317.jpg",
     "s": "648×300 · JPG · 35 KB",
     "d": "648×300"
    },
    "en": {
     "p": "assets/banners/orig/side_xmas-en-x317.jpg",
     "s": "648×300 · JPG · 35 KB",
     "d": "648×300"
    }
   },
   "vars": [
    {
     "es": {
      "p": "assets/banners/orig/side_xmas-v1-es-x317.jpg",
      "s": "1053×240 · JPG · 52 KB",
      "d": "1053×240",
      "t": "assets/banners/side_xmas-v1-es-x317.webp",
      "ts": [
       480,
       109
      ]
     },
     "en": {
      "p": "assets/banners/orig/side_xmas-v1-en-x317.jpg",
      "s": "1053×240 · JPG · 52 KB",
      "d": "1053×240",
      "t": "assets/banners/side_xmas-v1-en-x317.webp",
      "ts": [
       480,
       109
      ]
     },
     "l": "H5"
    },
    {
     "es": {
      "p": "assets/banners/orig/side_xmas-v2-es-x317.jpg",
      "s": "126×150 · JPG · 4 KB",
      "d": "126×150",
      "t": "assets/banners/side_xmas-v2-es-x317.webp",
      "ts": [
       126,
       150
      ]
     },
     "en": {
      "p": "assets/banners/orig/side_xmas-v2-en-x317.jpg",
      "s": "126×150 · JPG · 4 KB",
      "d": "126×150",
      "t": "assets/banners/side_xmas-v2-en-x317.webp",
      "ts": [
       126,
       150
      ]
     },
     "l": "收起态小图"
    }
   ],
   "bp": "运营中心 › 前端管理 › 侧边菜单栏 › 菜单代理图片（电脑版 / H5 / 收起态小图，西语/英语分别配置；点击打开内部弹窗）",
   "sp_zh": "圣诞彩灯：100 次免费旋转 + MX$80 免费",
   "dm": "仅 betroia.com / playx"
  },
  {
   "id": "side_and_xmas",
   "g": "侧边栏",
   "t": "侧边栏",
   "pg": "侧边菜单栏_安卓",
   "so": 0,
   "as": [
    "xmasny"
   ],
   "pt": {
    "xmasny": "集雪花点亮圣诞树 12 盏灯，每盏一份奖励（12-16 ~ 12-27）"
   },
   "es": "assets/banners/side_and_xmas-es-x317.webp",
   "en": "assets/banners/side_and_xmas-en-x317.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/side_and_xmas-es-x317.jpg",
     "s": "648×300 · JPG · 35 KB",
     "d": "648×300"
    },
    "en": {
     "p": "assets/banners/orig/side_and_xmas-en-x317.jpg",
     "s": "648×300 · JPG · 35 KB",
     "d": "648×300"
    }
   },
   "vars": [
    {
     "es": {
      "p": "assets/banners/orig/side_and_xmas-v1-es-x317.jpg",
      "s": "1053×240 · JPG · 52 KB",
      "d": "1053×240",
      "t": "assets/banners/side_and_xmas-v1-es-x317.webp",
      "ts": [
       480,
       109
      ]
     },
     "en": {
      "p": "assets/banners/orig/side_and_xmas-v1-en-x317.jpg",
      "s": "1053×240 · JPG · 52 KB",
      "d": "1053×240",
      "t": "assets/banners/side_and_xmas-v1-en-x317.webp",
      "ts": [
       480,
       109
      ]
     },
     "l": "H5"
    },
    {
     "es": {
      "p": "assets/banners/orig/side_and_xmas-v2-es-x317.jpg",
      "s": "126×150 · JPG · 4 KB",
      "d": "126×150",
      "t": "assets/banners/side_and_xmas-v2-es-x317.webp",
      "ts": [
       126,
       150
      ]
     },
     "en": {
      "p": "assets/banners/orig/side_and_xmas-v2-en-x317.jpg",
      "s": "126×150 · JPG · 4 KB",
      "d": "126×150",
      "t": "assets/banners/side_and_xmas-v2-en-x317.webp",
      "ts": [
       126,
       150
      ]
     },
     "l": "收起态小图"
    }
   ],
   "bp": "运营中心 › 前端管理 › 侧边菜单栏_安卓 › 菜单代理图片（电脑版 / H5 / 收起态小图，西语/英语分别配置；点击打开内部弹窗）",
   "sp_zh": "圣诞彩灯：100 次免费旋转 + MX$80 免费",
   "dm": "仅 storea.betroia.com"
  },
  {
   "id": "side_ios_xmas",
   "g": "侧边栏",
   "t": "侧边栏",
   "pg": "侧边菜单栏_IOS",
   "so": 0,
   "as": [
    "xmasny"
   ],
   "pt": {
    "xmasny": "集雪花点亮圣诞树 12 盏灯，每盏一份奖励（12-16 ~ 12-27）"
   },
   "es": "assets/banners/side_ios_xmas-es-x317.webp",
   "en": "assets/banners/side_ios_xmas-en-x317.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/side_ios_xmas-es-x317.jpg",
     "s": "648×300 · JPG · 35 KB",
     "d": "648×300"
    },
    "en": {
     "p": "assets/banners/orig/side_ios_xmas-en-x317.jpg",
     "s": "648×300 · JPG · 35 KB",
     "d": "648×300"
    }
   },
   "vars": [
    {
     "es": {
      "p": "assets/banners/orig/side_ios_xmas-v1-es-x317.jpg",
      "s": "1053×240 · JPG · 52 KB",
      "d": "1053×240",
      "t": "assets/banners/side_ios_xmas-v1-es-x317.webp",
      "ts": [
       480,
       109
      ]
     },
     "en": {
      "p": "assets/banners/orig/side_ios_xmas-v1-en-x317.jpg",
      "s": "1053×240 · JPG · 52 KB",
      "d": "1053×240",
      "t": "assets/banners/side_ios_xmas-v1-en-x317.webp",
      "ts": [
       480,
       109
      ]
     },
     "l": "H5"
    },
    {
     "es": {
      "p": "assets/banners/orig/side_ios_xmas-v2-es-x317.jpg",
      "s": "126×150 · JPG · 4 KB",
      "d": "126×150",
      "t": "assets/banners/side_ios_xmas-v2-es-x317.webp",
      "ts": [
       126,
       150
      ]
     },
     "en": {
      "p": "assets/banners/orig/side_ios_xmas-v2-en-x317.jpg",
      "s": "126×150 · JPG · 4 KB",
      "d": "126×150",
      "t": "assets/banners/side_ios_xmas-v2-en-x317.webp",
      "ts": [
       126,
       150
      ]
     },
     "l": "收起态小图"
    }
   ],
   "bp": "运营中心 › 前端管理 › 侧边菜单栏_IOS › 菜单代理图片（电脑版 / H5 / 收起态小图，西语/英语分别配置；点击打开内部弹窗）",
   "sp_zh": "圣诞彩灯：100 次免费旋转 + MX$80 免费",
   "dm": "仅 storex.betroia.com"
  },
  {
   "id": "side_lite_xmas",
   "g": "侧边栏",
   "t": "侧边栏",
   "pg": "侧边菜单栏_安卓Lite",
   "so": 0,
   "as": [
    "xmasny"
   ],
   "pt": {
    "xmasny": "集雪花点亮圣诞树 12 盏灯，每盏一份奖励（12-16 ~ 12-27）"
   },
   "es": "assets/banners/side_lite_xmas-es-x317.webp",
   "en": "assets/banners/side_lite_xmas-en-x317.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/side_lite_xmas-es-x317.jpg",
     "s": "648×300 · JPG · 35 KB",
     "d": "648×300"
    },
    "en": {
     "p": "assets/banners/orig/side_lite_xmas-en-x317.jpg",
     "s": "648×300 · JPG · 35 KB",
     "d": "648×300"
    }
   },
   "vars": [
    {
     "es": {
      "p": "assets/banners/orig/side_lite_xmas-v1-es-x317.jpg",
      "s": "1053×240 · JPG · 52 KB",
      "d": "1053×240",
      "t": "assets/banners/side_lite_xmas-v1-es-x317.webp",
      "ts": [
       480,
       109
      ]
     },
     "en": {
      "p": "assets/banners/orig/side_lite_xmas-v1-en-x317.jpg",
      "s": "1053×240 · JPG · 52 KB",
      "d": "1053×240",
      "t": "assets/banners/side_lite_xmas-v1-en-x317.webp",
      "ts": [
       480,
       109
      ]
     },
     "l": "H5"
    },
    {
     "es": {
      "p": "assets/banners/orig/side_lite_xmas-v2-es-x317.jpg",
      "s": "126×150 · JPG · 4 KB",
      "d": "126×150",
      "t": "assets/banners/side_lite_xmas-v2-es-x317.webp",
      "ts": [
       126,
       150
      ]
     },
     "en": {
      "p": "assets/banners/orig/side_lite_xmas-v2-en-x317.jpg",
      "s": "126×150 · JPG · 4 KB",
      "d": "126×150",
      "t": "assets/banners/side_lite_xmas-v2-en-x317.webp",
      "ts": [
       126,
       150
      ]
     },
     "l": "收起态小图"
    }
   ],
   "bp": "运营中心 › 前端管理 › 侧边菜单栏_安卓Lite › 菜单代理图片（电脑版 / H5 / 收起态小图，西语/英语分别配置；点击打开内部弹窗）",
   "sp_zh": "圣诞彩灯：100 次免费旋转 + MX$80 免费",
   "dm": "仅 twa.betroia.com"
  },
  {
   "id": "side_dl",
   "g": "侧边栏",
   "t": "侧边栏",
   "pg": "侧边菜单栏",
   "so": 0,
   "as": [
    "app"
   ],
   "pt": {
    "app": "下载 APP 并登录领 5 MXN"
   },
   "es": "assets/banners/side_dl-es.webp",
   "en": "assets/banners/side_dl-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/side_dl-es.png",
     "s": "663×285 · PNG · 66 KB",
     "d": "663×285"
    },
    "en": {
     "p": "assets/banners/orig/side_dl-en.png",
     "s": "663×285 · PNG · 65 KB",
     "d": "663×285"
    }
   },
   "vars": [
    {
     "es": {
      "p": "assets/banners/orig/side_dl-v1-es.png",
      "s": "1053×243 · PNG · 91 KB",
      "d": "1053×243",
      "t": "assets/banners/side_dl-v1-es.webp",
      "ts": [
       480,
       111
      ]
     },
     "en": {
      "p": "assets/banners/orig/side_dl-v1-en.png",
      "s": "1053×243 · PNG · 93 KB",
      "d": "1053×243",
      "t": "assets/banners/side_dl-v1-en.webp",
      "ts": [
       480,
       111
      ]
     },
     "l": "H5"
    },
    {
     "es": {
      "p": "assets/banners/orig/side_dl-v2-es.png",
      "s": "126×150 · PNG · 12 KB",
      "d": "126×150",
      "t": "assets/banners/side_dl-v2-es.webp",
      "ts": [
       126,
       150
      ]
     },
     "en": {
      "p": "assets/banners/orig/side_dl-v2-en.png",
      "s": "126×150 · PNG · 12 KB",
      "d": "126×150",
      "t": "assets/banners/side_dl-v2-en.webp",
      "ts": [
       126,
       150
      ]
     },
     "l": "收起态小图"
    }
   ],
   "bp": "运营中心 › 前端管理 › 侧边菜单栏 › 菜单下载APP（电脑版 / H5 / 收起态小图，西语/英语分别配置）",
   "sp_zh": "下载 APP，领取专属奖金",
   "dm": "仅 betroia.com / playx"
  },
  {
   "id": "res_depbanner",
   "g": "弹窗",
   "t": "图片资源",
   "pg": "充值弹窗",
   "pl": "充值弹窗 Banner（默认 / 未充值）",
   "as": [
    "firstdep"
   ],
   "pt": {
    "firstdep": "首存 100–10,000 MXN，奖励 10%–50%（注册 48 小时内）"
   },
   "es": "assets/banners/res_depbanner-es-3562f3.webp",
   "en": "assets/banners/res_depbanner-en-aae72b.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/res_depbanner-es-3562f3.jpg",
     "s": "1125×510 · JPG · 107 KB",
     "d": "1125×510"
    },
    "en": {
     "p": "assets/banners/orig/res_depbanner-en-aae72b.jpg",
     "s": "1125×510 · JPG · 94 KB",
     "d": "1125×510"
    }
   },
   "vars": [
    {
     "es": {
      "p": "assets/banners/orig/res_depbanner-v1-es-3562f3.jpg",
      "s": "1125×510 · JPG · 107 KB",
      "d": "1125×510",
      "t": "assets/banners/res_depbanner-v1-es-3562f3.webp",
      "ts": [
       480,
       218
      ]
     },
     "en": {
      "p": "assets/banners/orig/res_depbanner-v1-en-aae72b.jpg",
      "s": "1125×510 · JPG · 94 KB",
      "d": "1125×510",
      "t": "assets/banners/res_depbanner-v1-en-aae72b.webp",
      "ts": [
       480,
       218
      ]
     },
     "l": "默认 Banner 图"
    }
   ],
   "bp": "运营中心 › 图片资源管理 › 充值弹窗Banner图 › 未充值Banner图 / 默认Banner图（西语/英语各一张）",
   "sp_zh": "首存最高送 50% 奖金",
   "off": 1
  },
  {
   "id": "pop_firstdep_L0",
   "g": "弹窗",
   "t": "弹窗",
   "pg": "数数弹窗·已登录",
   "so": 4,
   "as": [
    "firstdep"
   ],
   "pt": {
    "firstdep": "首存 100–10,000 MXN，奖励 10%–50%（注册 48 小时内）"
   },
   "es": "assets/banners/pop_firstdep_L0-es.webp",
   "en": "assets/banners/pop_firstdep_L0-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/pop_firstdep_L0-es.png",
     "s": "2250×2640 · PNG · 2.3 MB",
     "d": "2250×2640"
    },
    "en": {
     "p": "assets/banners/orig/pop_firstdep_L0-en.png",
     "s": "2250×2640 · PNG · 2.3 MB",
     "d": "2250×2640"
    }
   },
   "vars": [
    {
     "es": {
      "p": "assets/banners/orig/pop_firstdep_L0-v1-es.png",
      "s": "2250×2976 · PNG · 583 KB",
      "d": "2250×2976",
      "t": "assets/banners/pop_firstdep_L0-v1-es.webp",
      "ts": [
       363,
       480
      ]
     },
     "en": {
      "p": "assets/banners/orig/pop_firstdep_L0-v1-en.png",
      "s": "2250×2976 · PNG · 568 KB",
      "d": "2250×2976",
      "t": "assets/banners/pop_firstdep_L0-v1-en.webp",
      "ts": [
       363,
       480
      ]
     },
     "l": "L1-首充奖励领取提醒"
    }
   ],
   "bp": "运营中心 › 弹窗配置管理 › 已登录弹窗 › 数数弹窗 › L0-首充未完成-提醒（L1-首充奖励领取提醒 在同一列表）",
   "sp_zh": "首存奖金最高 50%，仅限 48 小时；仅限新用户"
  },
  {
   "id": "res_firstvisit",
   "g": "弹窗",
   "t": "图片资源",
   "pg": "未登录首次访问弹窗",
   "pl": "未登录首次访问弹窗",
   "as": [],
   "es": "assets/banners/res_firstvisit-es.webp",
   "en": "assets/banners/res_firstvisit-en.webp",
   "hint": "图片资源管理「未登录首次访问弹窗」，内容为 TRUSTED ENTERTAINMENT，不是活动",
   "dl": {
    "es": {
     "p": "assets/banners/orig/res_firstvisit-es.png",
     "s": "930×846 · PNG · 1.2 MB",
     "d": "930×846"
    },
    "en": {
     "p": "assets/banners/orig/res_firstvisit-en.png",
     "s": "930×846 · PNG · 1.2 MB",
     "d": "930×846"
    }
   },
   "vars": [
    {
     "es": {
      "p": "assets/banners/orig/res_firstvisit-v1-es.png",
      "s": "1440×1233 · PNG · 2.4 MB",
      "d": "1440×1233",
      "t": "assets/banners/res_firstvisit-v1-es.webp",
      "ts": [
       480,
       411
      ]
     },
     "en": {
      "p": "assets/banners/orig/res_firstvisit-v1-en.png",
      "s": "1440×1233 · PNG · 2.3 MB",
      "d": "1440×1233",
      "t": "assets/banners/res_firstvisit-v1-en.webp",
      "ts": [
       480,
       411
      ]
     },
     "l": "PC"
    }
   ],
   "bp": "运营中心 › 图片资源管理 › 未登录首次访问弹窗 › 未登录首次访问弹窗H5 / PC（西语/英语各一张）",
   "sp_zh": "值得信赖的娱乐",
   "iw": [
    "西语图拼写错误 ENTRETENIMENTO"
   ]
  },
  {
   "id": "pop_agg_login",
   "g": "弹窗",
   "t": "弹窗",
   "pg": "系统弹窗·已登录",
   "as": [
    "app",
    "signin7",
    "newloss",
    "cycle7"
   ],
   "pt": {
    "app": "下载 APP 并登录领 5 MXN",
    "signin7": "新人前 7 天每日签到领奖",
    "newloss": "新人注册 3 天内亏损返 10%，最高 50 MXN",
    "cycle7": "每天 5 次免费旋转（MX$0.5 × 5），7 天循环"
   },
   "es": "assets/banners/pop_agg_login-es.webp",
   "en": "assets/banners/pop_agg_login-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/pop_agg_login-es.png",
     "s": "1305×1728 · PNG · 528 KB",
     "d": "1305×1728"
    },
    "en": {
     "p": "assets/banners/orig/pop_agg_login-en.png",
     "s": "1305×1728 · PNG · 538 KB",
     "d": "1305×1728"
    }
   },
   "bp": "运营中心 › 弹窗配置管理 › 已登录弹窗 › 系统弹窗 › 新用户活动聚合页",
   "sp_zh": "4 项新人奖励，总价值 MXN$5,777+"
  },
  {
   "id": "pop_chest",
   "g": "弹窗",
   "t": "弹窗",
   "pg": "系统弹窗·已登录",
   "as": [
    "chest"
   ],
   "pt": {
    "chest": "邀请好友开宝箱，单个宝箱 50–300,000 MXN"
   },
   "es": "assets/banners/pop_chest-es.webp",
   "en": "assets/banners/pop_chest-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/pop_chest-es.png",
     "s": "1024×1536 · PNG · 303 KB",
     "d": "1024×1536"
    },
    "en": {
     "p": "assets/banners/orig/pop_chest-en.png",
     "s": "1024×1536 · PNG · 328 KB",
     "d": "1024×1536"
    }
   },
   "bp": "运营中心 › 弹窗配置管理 › 已登录弹窗 › 系统弹窗 › 代理宝箱",
   "sp_zh": "邀请好友，双倍奖励，最高赢 $1,276,360",
   "off": 1
  },
  {
   "id": "pop_invite",
   "g": "弹窗",
   "t": "弹窗",
   "pg": "系统弹窗·已登录",
   "as": [
    "invite"
   ],
   "pt": {
    "invite": "邀请人每位 100 MXN，被邀请人 50 MXN"
   },
   "es": "assets/banners/pop_invite-es-b02647.webp",
   "en": "assets/banners/pop_invite-en-b02647.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/pop_invite-es-b02647.jpg",
     "s": "743×446 · JPG · 125 KB",
     "d": "743×446"
    },
    "en": {
     "p": "assets/banners/orig/pop_invite-en-b02647.jpg",
     "s": "743×446 · JPG · 125 KB",
     "d": "743×446"
    }
   },
   "bp": "运营中心 › 弹窗配置管理 › 已登录弹窗 › 系统弹窗 › 605双向邀请",
   "sp_zh": "邀请好友，最高赢 $150 邀请奖励",
   "iw": [
    "英文槽放的是西语图"
   ],
   "off": 1
  },
  {
   "id": "pop_cycle7",
   "g": "弹窗",
   "t": "弹窗",
   "pg": "系统弹窗·已登录 + 未登录",
   "as": [
    "cycle7"
   ],
   "pt": {
    "cycle7": "每天 5 次免费旋转（MX$0.5 × 5），7 天循环"
   },
   "es": "assets/banners/pop_cycle7-es.webp",
   "en": "assets/banners/pop_cycle7-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/pop_cycle7-es.png",
     "s": "1086×1448 · PNG · 410 KB",
     "d": "1086×1448"
    },
    "en": {
     "p": "assets/banners/orig/pop_cycle7-en.png",
     "s": "1086×1448 · PNG · 516 KB",
     "d": "1086×1448"
    }
   },
   "bp": "运营中心 › 弹窗配置管理 › 已登录弹窗、未登录弹窗 › 系统弹窗 › 7日循环签到",
   "sp_zh": "7 天注册奖励：只需下注 MX$1，即得 5 次免费旋转",
   "off": 1
  },
  {
   "id": "pop_jackpot",
   "g": "弹窗",
   "t": "弹窗",
   "pg": "系统弹窗·已登录 + 未登录",
   "as": [
    "jackpot"
   ],
   "pt": {
    "jackpot": "TaDa 竞标赛，基础奖金最高 100,000 MXN"
   },
   "es": "assets/banners/pop_jackpot-es.webp",
   "en": "assets/banners/pop_jackpot-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/pop_jackpot-es.png",
     "s": "1086×1448 · PNG · 303 KB",
     "d": "1086×1448"
    },
    "en": {
     "p": "assets/banners/orig/pop_jackpot-en.png",
     "s": "1086×1448 · PNG · 324 KB",
     "d": "1086×1448"
    }
   },
   "bp": "运营中心 › 弹窗配置管理 › 已登录弹窗、未登录弹窗 › 系统弹窗 › TADA JACKPOT",
   "sp_zh": "TADA Jackpot 总奖池 MXN 20,000,000",
   "off": 1
  },
  {
   "id": "pop_newbie_nologin",
   "g": "弹窗",
   "t": "弹窗",
   "pg": "系统弹窗·未登录",
   "as": [
    "app",
    "signin7",
    "newloss",
    "cycle7"
   ],
   "pt": {
    "app": "下载 APP 并登录领 5 MXN",
    "signin7": "新人前 7 天每日签到领奖",
    "newloss": "新人注册 3 天内亏损返 10%，最高 50 MXN",
    "cycle7": "每天 5 次免费旋转（MX$0.5 × 5），7 天循环"
   },
   "es": "assets/banners/pop_newbie_nologin-es.webp",
   "en": "assets/banners/pop_newbie_nologin-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/pop_newbie_nologin-es.png",
     "s": "1305×1728 · PNG · 528 KB",
     "d": "1305×1728"
    },
    "en": {
     "p": "assets/banners/orig/pop_newbie_nologin-en.png",
     "s": "1305×1728 · PNG · 538 KB",
     "d": "1305×1728"
    }
   },
   "bp": "运营中心 › 弹窗配置管理 › 未登录弹窗 › 系统弹窗 › 新人福利",
   "sp_zh": "4 项新人奖励，总价值 MXN$5,777+"
  },
  {
   "id": "res_vipguest",
   "g": "注册登录",
   "t": "图片资源",
   "pg": "VIP未登录页",
   "pl": "VIP 未登录页头图",
   "as": [],
   "es": "assets/banners/res_vipguest-es.webp",
   "en": "assets/banners/res_vipguest-en.webp",
   "hint": "图片资源管理「VIP未登录」，图里无文字、不分语言（西语英语用同一张）",
   "dl": {
    "es": {
     "p": "assets/banners/orig/res_vipguest-es.png",
     "s": "750×574 · PNG · 428 KB",
     "d": "750×574"
    },
    "en": {
     "p": "assets/banners/orig/res_vipguest-en.png",
     "s": "750×574 · PNG · 428 KB",
     "d": "750×574"
    }
   },
   "vars": [
    {
     "es": {
      "p": "assets/banners/orig/res_vipguest-v1-es.png",
      "s": "2400×560 · PNG · 1.4 MB",
      "d": "2400×560",
      "t": "assets/banners/res_vipguest-v1-es.webp",
      "ts": [
       480,
       112
      ]
     },
     "en": {
      "p": "assets/banners/orig/res_vipguest-v1-en.png",
      "s": "2400×560 · PNG · 1.4 MB",
      "d": "2400×560",
      "t": "assets/banners/res_vipguest-v1-en.webp",
      "ts": [
       480,
       112
      ]
     },
     "l": "PC"
    }
   ],
   "bp": "运营中心 › 图片资源管理 › VIP未登录 › VIP未登录H5 / VIP未登录PC",
   "sp_zh": "（图中无文案）"
  },
  {
   "id": "res_download",
   "g": "注册登录",
   "t": "图片资源",
   "pg": "下载页",
   "pl": "下载页头图",
   "as": [],
   "es": "assets/banners/res_download-es.webp",
   "hint": "图片资源管理「下载页」，后台只有西语版",
   "dl": {
    "es": {
     "p": "assets/banners/orig/res_download-es.png",
     "s": "1128×1518 · PNG · 954 KB",
     "d": "1128×1518"
    }
   },
   "vars": [
    {
     "es": {
      "p": "assets/banners/orig/res_download-v1-es.png",
      "s": "5040×2334 · PNG · 3.8 MB",
      "d": "5040×2334",
      "t": "assets/banners/res_download-v1-es.webp",
      "ts": [
       480,
       222
      ]
     },
     "l": "PC"
    }
   ],
   "bp": "运营中心 › 图片资源管理 › 下载页 › 下载页H5 / 下载页PC（仅西语）",
   "sp_zh": "（图中无文案）"
  },
  {
   "id": "res_register",
   "g": "注册登录",
   "t": "图片资源",
   "pg": "注册页",
   "as": [
    "firstdep"
   ],
   "pt": {
    "firstdep": "首存 100–10,000 MXN，奖励 10%–50%（注册 48 小时内）"
   },
   "es": "assets/banners/res_register-es.webp",
   "en": "assets/banners/res_register-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/res_register-es.jpg",
     "s": "1125×510 · JPG · 259 KB",
     "d": "1125×510"
    },
    "en": {
     "p": "assets/banners/orig/res_register-en.jpg",
     "s": "1125×510 · JPG · 119 KB",
     "d": "1125×510"
    }
   },
   "vars": [
    {
     "es": {
      "p": "assets/banners/orig/res_register-v1-es.jpg",
      "s": "1140×1800 · JPG · 229 KB",
      "d": "1140×1800",
      "t": "assets/banners/res_register-v1-es.webp",
      "ts": [
       304,
       480
      ]
     },
     "en": {
      "p": "assets/banners/orig/res_register-v1-en.jpg",
      "s": "1140×1800 · JPG · 223 KB",
      "d": "1140×1800",
      "t": "assets/banners/res_register-v1-en.webp",
      "ts": [
       304,
       480
      ]
     },
     "l": "PC"
    }
   ],
   "bp": "运营中心 › 图片资源管理 › 注册页 › 注册页H5 / 注册页PC（西语/英语各一张）",
   "sp_zh": "首存奖金最高 50%"
  },
  {
   "id": "res_login",
   "g": "注册登录",
   "t": "图片资源",
   "pg": "登录页",
   "pl": "登录页图",
   "as": [
    "cycle7"
   ],
   "pt": {
    "cycle7": "每天 5 次免费旋转（MX$0.5 × 5），7 天循环"
   },
   "es": "assets/banners/res_login-es.webp",
   "en": "assets/banners/res_login-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/res_login-es.jpg",
     "s": "1125×510 · JPG · 69 KB",
     "d": "1125×510"
    },
    "en": {
     "p": "assets/banners/orig/res_login-en.jpg",
     "s": "1125×510 · JPG · 66 KB",
     "d": "1125×510"
    }
   },
   "vars": [
    {
     "es": {
      "p": "assets/banners/orig/res_login-v1-es.jpg",
      "s": "1140×1800 · JPG · 173 KB",
      "d": "1140×1800",
      "t": "assets/banners/res_login-v1-es.webp",
      "ts": [
       304,
       480
      ]
     },
     "en": {
      "p": "assets/banners/orig/res_login-v1-en.jpg",
      "s": "1140×1800 · JPG · 168 KB",
      "d": "1140×1800",
      "t": "assets/banners/res_login-v1-en.webp",
      "ts": [
       304,
       480
      ]
     },
     "l": "PC"
    }
   ],
   "bp": "运营中心 › 图片资源管理 › 登录页 › 登录页H5 / 登录页PC（西语/英语各一张）",
   "sp_zh": "7 天签到，5 次免费旋转"
  },
  {
   "id": "res_float",
   "g": "浮标",
   "t": "图片资源",
   "pg": "注册页浮标",
   "as": [
    "firstdep"
   ],
   "pt": {
    "firstdep": "首存 100–10,000 MXN，奖励 10%–50%（注册 48 小时内）"
   },
   "es": "assets/banners/res_float-es.webp",
   "en": "assets/banners/res_float-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/res_float-es.png",
     "s": "534×120 · PNG · 13 KB",
     "d": "534×120"
    },
    "en": {
     "p": "assets/banners/orig/res_float-en.png",
     "s": "534×120 · PNG · 12 KB",
     "d": "534×120"
    }
   },
   "vars": [
    {
     "es": {
      "p": "assets/banners/orig/res_float-v1-es.png",
      "s": "576×105 · PNG · 13 KB",
      "d": "576×105",
      "t": "assets/banners/res_float-v1-es.webp",
      "ts": [
       480,
       88
      ]
     },
     "en": {
      "p": "assets/banners/orig/res_float-v1-en.png",
      "s": "450×105 · PNG · 11 KB",
      "d": "450×105",
      "t": "assets/banners/res_float-v1-en.webp",
      "ts": [
       450,
       105
      ]
     },
     "l": "未登录浮标"
    }
   ],
   "bp": "运营中心 › 图片资源管理 › 未登录注册浮标 › 注册页浮标 / 未登录浮标（西语/英语各一张）",
   "sp_zh": "首存 +50%"
  },
  {
   "id": "b_3_1",
   "g": "真人",
   "t": "首页轮播",
   "pg": "真人首页",
   "so": 1,
   "as": [
    "vipweek"
   ],
   "pt": {
    "vipweek": "上周亏损按 VIP 等级返 1%–20%（VIP3 起，VIP15 才有 20%）"
   },
   "es": "assets/banners/b_3_1-es.webp",
   "en": "assets/banners/b_3_1-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_3_1-es.jpg",
     "s": "888×390 · JPG · 47 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_3_1-en.jpg",
     "s": "888×390 · JPG · 47 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › 真人首页配置配置 › 真人首页活动轮播图 › 排序1（西语/英语分别配置）",
   "sp_zh": "返现 20%"
  },
  {
   "id": "b_3_2",
   "g": "真人",
   "t": "首页轮播",
   "pg": "真人首页",
   "so": 2,
   "as": [
    "vipup"
   ],
   "pt": {
    "vipup": "VIP2–VIP15 升级领固定奖励，最高 MX$100,000"
   },
   "es": "assets/banners/b_3_2-es.webp",
   "en": "assets/banners/b_3_2-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_3_2-es.jpg",
     "s": "888×390 · JPG · 49 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_3_2-en.jpg",
     "s": "888×390 · JPG · 47 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › 真人首页配置配置 › 真人首页活动轮播图 › 排序2（西语/英语分别配置）",
   "sp_zh": "升级 $100,000"
  },
  {
   "id": "b_3_3",
   "g": "真人",
   "t": "首页轮播",
   "pg": "真人首页",
   "so": 3,
   "as": [
    "vipmonth"
   ],
   "pt": {
    "vipmonth": "每月 1 日发工资 7.7–7,777.7 MXN，VIP5 起"
   },
   "es": "assets/banners/b_3_3-es.webp",
   "en": "assets/banners/b_3_3-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_3_3-es.jpg",
     "s": "888×390 · JPG · 46 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_3_3-en.jpg",
     "s": "888×390 · JPG · 42 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › 真人首页配置配置 › 真人首页活动轮播图 › 排序3（西语/英语分别配置）",
   "sp_zh": "月度奖励最高 $7,777.70"
  },
  {
   "id": "b_3_4",
   "g": "真人",
   "t": "首页轮播",
   "pg": "真人首页",
   "so": 4,
   "as": [
    "gacha"
   ],
   "pt": {
    "gacha": "集齐 5 张不同卡片兑换 MX$50"
   },
   "es": "assets/banners/b_3_4-es.webp",
   "en": "assets/banners/b_3_4-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_3_4-es.jpg",
     "s": "888×390 · JPG · 62 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_3_4-en.jpg",
     "s": "888×390 · JPG · 61 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › 真人首页配置配置 › 真人首页活动轮播图 › 排序4（西语/英语分别配置）",
   "sp_zh": "扭蛋 MX$50"
  },
  {
   "id": "b_3_5",
   "g": "真人",
   "t": "首页轮播",
   "pg": "真人首页",
   "so": 5,
   "as": [
    "signin7"
   ],
   "pt": {
    "signin7": "新人前 7 天每日签到领奖"
   },
   "es": "assets/banners/b_3_5-es.webp",
   "en": "assets/banners/b_3_5-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_3_5-es.jpg",
     "s": "888×390 · JPG · 39 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_3_5-en.jpg",
     "s": "888×390 · JPG · 38 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › 真人首页配置配置 › 真人首页活动轮播图 › 排序5（西语/英语分别配置）",
   "sp_zh": "每日签到"
  },
  {
   "id": "b_3_6",
   "g": "真人",
   "t": "首页轮播",
   "pg": "真人首页",
   "so": 6,
   "as": [
    "wheel"
   ],
   "pt": {
    "wheel": "每天 1 次免费转盘，最高赢 MX$777"
   },
   "es": "assets/banners/b_3_6-es.webp",
   "en": "assets/banners/b_3_6-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_3_6-es.jpg",
     "s": "888×390 · JPG · 45 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_3_6-en.jpg",
     "s": "888×390 · JPG · 43 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › 真人首页配置配置 › 真人首页活动轮播图 › 排序6（西语/英语分别配置）",
   "sp_zh": "幸运转盘",
   "ot": "2026-12-16 06:07（墨西哥时间）",
   "off": 1
  },
  {
   "id": "off-xmasny",
   "g": "线下活动列表",
   "t": "活动页",
   "pg": "线下活动列表",
   "as": [
    "xmasny"
   ],
   "pt": {
    "xmasny": "集雪花点亮圣诞树 12 盏灯，每盏一份奖励（12-16 ~ 12-27）"
   },
   "es": "assets/banners/off-xmasny-es-x317.webp",
   "en": "assets/banners/off-xmasny-en-x317.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/off-xmasny-es-x317.jpg",
     "s": "1053×510 · JPG · 111 KB",
     "d": "1053×510"
    },
    "en": {
     "p": "assets/banners/orig/off-xmasny-en-x317.jpg",
     "s": "1053×510 · JPG · 111 KB",
     "d": "1053×510"
    }
   },
   "bp": "活动中心 › 线下活动 › 2026圣诞点灯（排序1，2026-12-15 00:00 – 12-27 23:59:59）",
   "sp_zh": "这个圣诞 100 次免费旋转 + MX$80 免费",
   "so": 1
  },
  {
   "id": "off-jackpot",
   "g": "线下活动列表",
   "t": "活动页",
   "pg": "线下活动列表",
   "as": [
    "jackpot"
   ],
   "pt": {
    "jackpot": "TaDa 竞标赛，基础奖金最高 100,000 MXN"
   },
   "es": "assets/banners/off-jackpot-es.webp",
   "en": "assets/banners/off-jackpot-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/off-jackpot-es.jpg",
     "s": "1053×510 · JPG · 105 KB",
     "d": "1053×510"
    },
    "en": {
     "p": "assets/banners/orig/off-jackpot-en.jpg",
     "s": "1053×510 · JPG · 104 KB",
     "d": "1053×510"
    }
   },
   "bp": "活动中心 › 线下活动 › TADA竞标赛 jackpot",
   "sp_zh": "TADA Jackpot 总奖池 MXN20,000,000",
   "so": 2
  },
  {
   "id": "off-firstdep",
   "g": "线下活动列表",
   "t": "活动页",
   "pg": "线下活动列表",
   "as": [
    "firstdep"
   ],
   "pt": {
    "firstdep": "首存 100–10,000 MXN，奖励 10%–50%（注册 48 小时内）"
   },
   "es": "assets/banners/off-firstdep-es.webp",
   "en": "assets/banners/off-firstdep-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/off-firstdep-es.jpg",
     "s": "1053×510 · JPG · 79 KB",
     "d": "1053×510"
    },
    "en": {
     "p": "assets/banners/orig/off-firstdep-en.jpg",
     "s": "1053×510 · JPG · 78 KB",
     "d": "1053×510"
    }
   },
   "bp": "活动中心 › 线下活动 › 新首充活动",
   "sp_zh": "新用户首存最高 50%",
   "so": 4
  },
  {
   "id": "off-signin7",
   "g": "线下活动列表",
   "t": "活动页",
   "pg": "线下活动列表",
   "as": [
    "signin7"
   ],
   "pt": {
    "signin7": "新人前 7 天每日签到领奖"
   },
   "es": "assets/banners/off-signin7-es.webp",
   "en": "assets/banners/off-signin7-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/off-signin7-es.jpg",
     "s": "1053×510 · JPG · 76 KB",
     "d": "1053×510"
    },
    "en": {
     "p": "assets/banners/orig/off-signin7-en.jpg",
     "s": "1053×510 · JPG · 73 KB",
     "d": "1053×510"
    }
   },
   "bp": "活动中心 › 线下活动 › 新人七日签到",
   "sp_zh": "新用户 7 天奖励",
   "so": 5
  },
  {
   "id": "off-newloss",
   "g": "线下活动列表",
   "t": "活动页",
   "pg": "线下活动列表",
   "as": [
    "newloss"
   ],
   "pt": {
    "newloss": "新人注册 3 天内亏损返 10%，最高 50 MXN"
   },
   "es": "assets/banners/off-newloss-es.webp",
   "en": "assets/banners/off-newloss-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/off-newloss-es.jpg",
     "s": "1053×510 · JPG · 85 KB",
     "d": "1053×510"
    },
    "en": {
     "p": "assets/banners/orig/off-newloss-en.jpg",
     "s": "1053×510 · JPG · 84 KB",
     "d": "1053×510"
    }
   },
   "bp": "活动中心 › 线下活动 › 新用户日亏损返现",
   "sp_zh": "新用户奖金每日 10%",
   "so": 6
  },
  {
   "id": "off-cycle7",
   "g": "线下活动列表",
   "t": "活动页",
   "pg": "线下活动列表",
   "as": [
    "cycle7"
   ],
   "pt": {
    "cycle7": "每天 5 次免费旋转（MX$0.5 × 5），7 天循环"
   },
   "es": "assets/banners/off-cycle7-es.webp",
   "en": "assets/banners/off-cycle7-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/off-cycle7-es.jpg",
     "s": "1053×510 · JPG · 115 KB",
     "d": "1053×510"
    },
    "en": {
     "p": "assets/banners/orig/off-cycle7-en.jpg",
     "s": "1053×510 · JPG · 112 KB",
     "d": "1053×510"
    }
   },
   "bp": "活动中心 › 线下活动 › 7日循环签到",
   "sp_zh": "7 天注册奖励：只需下注 MX$1，即得 5 次免费旋转",
   "so": 8
  },
  {
   "id": "off-wheel",
   "g": "线下活动列表",
   "t": "活动页",
   "pg": "线下活动列表",
   "as": [
    "wheel"
   ],
   "pt": {
    "wheel": "每天 1 次免费转盘，最高赢 MX$777"
   },
   "es": "assets/banners/off-wheel-es.webp",
   "en": "assets/banners/off-wheel-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/off-wheel-es.jpg",
     "s": "1053×510 · JPG · 130 KB",
     "d": "1053×510"
    },
    "en": {
     "p": "assets/banners/orig/off-wheel-en.jpg",
     "s": "1053×510 · JPG · 108 KB",
     "d": "1053×510"
    }
   },
   "bp": "活动中心 › 线下活动 › 幸运转盘",
   "sp_zh": "幸运转盘最高赢 $777",
   "so": 9
  },
  {
   "id": "off-gacha",
   "g": "线下活动列表",
   "t": "活动页",
   "pg": "线下活动列表",
   "as": [
    "gacha"
   ],
   "pt": {
    "gacha": "集齐 5 张不同卡片兑换 MX$50"
   },
   "es": "assets/banners/off-gacha-es.webp",
   "en": "assets/banners/off-gacha-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/off-gacha-es.jpg",
     "s": "1053×510 · JPG · 67 KB",
     "d": "1053×510"
    },
    "en": {
     "p": "assets/banners/orig/off-gacha-en.jpg",
     "s": "1053×510 · JPG · 65 KB",
     "d": "1053×510"
    }
   },
   "bp": "活动中心 › 线下活动 › 扭蛋活动",
   "sp_zh": "玩扭蛋赢 $50",
   "so": 10
  },
  {
   "id": "off-dailyloss",
   "g": "线下活动列表",
   "t": "活动页",
   "pg": "线下活动列表",
   "as": [
    "dailyloss"
   ],
   "pt": {
    "dailyloss": "前一日亏损返固定 3–250 MXN"
   },
   "es": "assets/banners/off-dailyloss-es.webp",
   "en": "assets/banners/off-dailyloss-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/off-dailyloss-es.jpg",
     "s": "1053×510 · JPG · 98 KB",
     "d": "1053×510"
    },
    "en": {
     "p": "assets/banners/orig/off-dailyloss-en.jpg",
     "s": "1053×510 · JPG · 94 KB",
     "d": "1053×510"
    }
   },
   "bp": "活动中心 › 线下活动 › 日亏损返现",
   "sp_zh": "每日亏损返现最高 $250",
   "so": 12
  },
  {
   "id": "off-vipweek",
   "g": "线下活动列表",
   "t": "活动页",
   "pg": "线下活动列表",
   "as": [
    "vipweek"
   ],
   "pt": {
    "vipweek": "上周亏损按 VIP 等级返 1%–20%（VIP3 起，VIP15 才有 20%）"
   },
   "es": "assets/banners/off-vipweek-es.webp",
   "en": "assets/banners/off-vipweek-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/off-vipweek-es.jpg",
     "s": "1053×510 · JPG · 71 KB",
     "d": "1053×510"
    },
    "en": {
     "p": "assets/banners/orig/off-vipweek-en.jpg",
     "s": "1053×510 · JPG · 68 KB",
     "d": "1053×510"
    }
   },
   "bp": "活动中心 › 线下活动 › 周亏损返利",
   "sp_zh": "每周亏损返还 20%",
   "iw": [
    "西语 20%，英文 UP TO 20%"
   ],
   "so": 13
  },
  {
   "id": "off-vipup",
   "g": "线下活动列表",
   "t": "活动页",
   "pg": "线下活动列表",
   "as": [
    "vipup"
   ],
   "pt": {
    "vipup": "VIP2–VIP15 升级领固定奖励，最高 MX$100,000"
   },
   "es": "assets/banners/off-vipup-es.webp",
   "en": "assets/banners/off-vipup-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/off-vipup-es.jpg",
     "s": "1053×510 · JPG · 80 KB",
     "d": "1053×510"
    },
    "en": {
     "p": "assets/banners/orig/off-vipup-en.jpg",
     "s": "1053×510 · JPG · 78 KB",
     "d": "1053×510"
    }
   },
   "bp": "活动中心 › 线下活动 › VIP升级奖励",
   "sp_zh": "升级奖励最高 $100,000",
   "so": 14
  },
  {
   "id": "off-vipday",
   "g": "线下活动列表",
   "t": "活动页",
   "pg": "线下活动列表",
   "as": [
    "vipday"
   ],
   "pt": {
    "vipday": "老虎机日投注返利 0.20%–1.00%，最高 MX$10,000"
   },
   "es": "assets/banners/off-vipday-es.webp",
   "en": "assets/banners/off-vipday-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/off-vipday-es.jpg",
     "s": "1053×510 · JPG · 79 KB",
     "d": "1053×510"
    },
    "en": {
     "p": "assets/banners/orig/off-vipday-en.jpg",
     "s": "1053×510 · JPG · 74 KB",
     "d": "1053×510"
    }
   },
   "bp": "活动中心 › 线下活动 › VIP日投注返利",
   "sp_zh": "VIP 每日返水，最高赢 $10,000",
   "so": 15
  },
  {
   "id": "off-vipmonth",
   "g": "线下活动列表",
   "t": "活动页",
   "pg": "线下活动列表",
   "as": [
    "vipmonth"
   ],
   "pt": {
    "vipmonth": "每月 1 日发工资 7.7–7,777.7 MXN，VIP5 起"
   },
   "es": "assets/banners/off-vipmonth-es.webp",
   "en": "assets/banners/off-vipmonth-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/off-vipmonth-es.jpg",
     "s": "1053×510 · JPG · 71 KB",
     "d": "1053×510"
    },
    "en": {
     "p": "assets/banners/orig/off-vipmonth-en.jpg",
     "s": "1053×510 · JPG · 70 KB",
     "d": "1053×510"
    }
   },
   "bp": "活动中心 › 线下活动 › VIP月固定工资",
   "sp_zh": "月薪最高 $7777.7",
   "iw": [
    "金额写法不一致 $7777.7 / $7,777.70"
   ],
   "so": 16
  },
  {
   "id": "off-sportsdaily",
   "g": "线下活动列表",
   "t": "活动页",
   "pg": "线下活动列表",
   "as": [
    "sportsdaily"
   ],
   "pt": {
    "sportsdaily": "指定投注赔率 +5%"
   },
   "es": "assets/banners/off-sportsdaily-es.webp",
   "en": "assets/banners/off-sportsdaily-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/off-sportsdaily-es.jpg",
     "s": "1053×510 · JPG · 76 KB",
     "d": "1053×510"
    },
    "en": {
     "p": "assets/banners/orig/off-sportsdaily-en.jpg",
     "s": "1053×510 · JPG · 74 KB",
     "d": "1053×510"
    }
   },
   "bp": "活动中心 › 线下活动 › 体育每日赔率",
   "sp_zh": "每日赔率提升 +5%",
   "so": 17
  },
  {
   "id": "off-sportscombo",
   "g": "线下活动列表",
   "t": "活动页",
   "pg": "线下活动列表",
   "as": [
    "sportscombo"
   ],
   "pt": {
    "sportscombo": "串关赔率最高 +50%"
   },
   "es": "assets/banners/off-sportscombo-es.webp",
   "en": "assets/banners/off-sportscombo-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/off-sportscombo-es.jpg",
     "s": "1053×510 · JPG · 83 KB",
     "d": "1053×510"
    },
    "en": {
     "p": "assets/banners/orig/off-sportscombo-en.jpg",
     "s": "1053×510 · JPG · 80 KB",
     "d": "1053×510"
    }
   },
   "bp": "活动中心 › 线下活动 › 体育串关活动",
   "sp_zh": "串关加成最高 +50%",
   "so": 18
  },
  {
   "id": "off-vipsport",
   "g": "线下活动列表",
   "t": "活动页",
   "pg": "线下活动列表",
   "as": [
    "vipsport"
   ],
   "pt": {
    "vipsport": "体育上周投注按 VIP 等级返 1%–2%"
   },
   "es": "assets/banners/off-vipsport-es.webp",
   "en": "assets/banners/off-vipsport-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/off-vipsport-es.jpg",
     "s": "1053×510 · JPG · 86 KB",
     "d": "1053×510"
    },
    "en": {
     "p": "assets/banners/orig/off-vipsport-en.jpg",
     "s": "1053×510 · JPG · 83 KB",
     "d": "1053×510"
    }
   },
   "bp": "活动中心 › 线下活动 › 体育周返利",
   "sp_zh": "VIP 体育每周返水，最高 $20000",
   "so": 19
  },
  {
   "id": "off-chest",
   "g": "线下活动列表",
   "t": "活动页",
   "pg": "线下活动列表",
   "as": [
    "chest"
   ],
   "pt": {
    "chest": "邀请好友开宝箱，单个宝箱 50–300,000 MXN"
   },
   "es": "assets/banners/off-chest-es.webp",
   "en": "assets/banners/off-chest-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/off-chest-es.jpg",
     "s": "1053×510 · JPG · 156 KB",
     "d": "1053×510"
    },
    "en": {
     "p": "assets/banners/orig/off-chest-en.jpg",
     "s": "1053×510 · JPG · 153 KB",
     "d": "1053×510"
    }
   },
   "bp": "活动中心 › 线下活动 › 代理宝箱",
   "sp_zh": "邀请宝箱，总奖励 MXN$1,276,360",
   "so": 20
  },
  {
   "id": "b_0_2p",
   "g": "首页",
   "t": "首页轮播",
   "pg": "首页",
   "so": 2,
   "as": [
    "ppxmas"
   ],
   "pt": {
    "ppxmas": "PP 圣诞嘉年华竞标赛，两周现金总奖池 80,000 MXN（12-17 ~ 12-30）"
   },
   "es": "assets/banners/b_0_2p-es-pp80.webp",
   "en": "assets/banners/b_0_2p-en-pp80.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_0_2p-es-pp80.jpg",
     "s": "888×390 · JPG · 63 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_0_2p-en-pp80.jpg",
     "s": "888×390 · JPG · 63 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › 首页组件配置_new › 首页活动轮播图 › 排序2（西语/英语分别配置；点击跳转厂商游戏列表）",
   "sp_zh": "PP 圣诞嘉年华，总奖池 MXN 80,000（12 月 17–30 日）",
   "dm": "storea.betroia.com 不显示",
   "lt": "2026-12-16 23:13（墨西哥时间）"
  },
  {
   "id": "b_0_2",
   "g": "首页",
   "t": "首页轮播",
   "pg": "首页",
   "so": 3,
   "as": [
    "vipweek"
   ],
   "pt": {
    "vipweek": "上周亏损按 VIP 等级返 1%–20%（VIP3 起，VIP15 才有 20%）"
   },
   "es": "assets/banners/b_0_2-es.webp",
   "en": "assets/banners/b_0_2-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_0_2-es.jpg",
     "s": "888×390 · JPG · 47 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_0_2-en.jpg",
     "s": "888×390 · JPG · 47 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › 首页组件配置_new › 首页活动轮播图 › 排序3（西语/英语分别配置）",
   "sp_zh": "返现 20%",
   "dm": "storea.betroia.com 不显示"
  },
  {
   "id": "b_0_3",
   "g": "首页",
   "t": "首页轮播",
   "pg": "首页",
   "so": 4,
   "as": [
    "vipup"
   ],
   "pt": {
    "vipup": "VIP2–VIP15 升级领固定奖励，最高 MX$100,000"
   },
   "es": "assets/banners/b_0_3-es.webp",
   "en": "assets/banners/b_0_3-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_0_3-es.jpg",
     "s": "888×390 · JPG · 49 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_0_3-en.jpg",
     "s": "888×390 · JPG · 47 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › 首页组件配置_new › 首页活动轮播图 › 排序4（西语/英语分别配置）",
   "sp_zh": "升级 $100,000",
   "dm": "storea.betroia.com 不显示"
  },
  {
   "id": "b_0_4",
   "g": "首页",
   "t": "首页轮播",
   "pg": "首页",
   "so": 5,
   "as": [
    "vipmonth"
   ],
   "pt": {
    "vipmonth": "每月 1 日发工资 7.7–7,777.7 MXN，VIP5 起"
   },
   "es": "assets/banners/b_0_4-es.webp",
   "en": "assets/banners/b_0_4-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_0_4-es.jpg",
     "s": "888×390 · JPG · 46 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_0_4-en.jpg",
     "s": "888×390 · JPG · 42 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › 首页组件配置_new › 首页活动轮播图 › 排序5（西语/英语分别配置）",
   "sp_zh": "月度奖励最高 $7,777.70",
   "dm": "storea.betroia.com 不显示"
  },
  {
   "id": "b_0_5",
   "g": "首页",
   "t": "首页轮播",
   "pg": "首页",
   "so": 6,
   "as": [
    "gacha"
   ],
   "pt": {
    "gacha": "集齐 5 张不同卡片兑换 MX$50"
   },
   "es": "assets/banners/b_0_5-es.webp",
   "en": "assets/banners/b_0_5-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_0_5-es.jpg",
     "s": "888×390 · JPG · 62 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_0_5-en.jpg",
     "s": "888×390 · JPG · 61 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › 首页组件配置_new › 首页活动轮播图 › 排序6（西语/英语分别配置）",
   "sp_zh": "扭蛋 MX$50",
   "dm": "storea.betroia.com 不显示"
  },
  {
   "id": "b_0_6",
   "g": "首页",
   "t": "首页轮播",
   "pg": "首页",
   "so": 7,
   "as": [
    "signin7"
   ],
   "pt": {
    "signin7": "新人前 7 天每日签到领奖"
   },
   "es": "assets/banners/b_0_6-es.webp",
   "en": "assets/banners/b_0_6-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_0_6-es.jpg",
     "s": "888×390 · JPG · 39 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_0_6-en.jpg",
     "s": "888×390 · JPG · 38 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › 首页组件配置_new › 首页活动轮播图 › 排序7（西语/英语分别配置）",
   "sp_zh": "每日签到",
   "dm": "storea.betroia.com 不显示"
  },
  {
   "id": "b_0_7",
   "g": "首页",
   "t": "首页轮播",
   "pg": "首页",
   "so": 9,
   "as": [
    "wheel"
   ],
   "pt": {
    "wheel": "每天 1 次免费转盘，最高赢 MX$777"
   },
   "es": "assets/banners/b_0_7-es.webp",
   "en": "assets/banners/b_0_7-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_0_7-es.jpg",
     "s": "888×390 · JPG · 45 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_0_7-en.jpg",
     "s": "888×390 · JPG · 43 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › 首页组件配置_new › 首页活动轮播图 › 排序9（西语/英语分别配置）",
   "sp_zh": "幸运转盘",
   "off": 1,
   "ot": "2026-12-16 06:07（墨西哥时间）",
   "dm": "storea.betroia.com 不显示"
  },
  {
   "id": "b_0_8",
   "g": "首页",
   "t": "首页轮播",
   "pg": "首页",
   "so": 8,
   "as": [],
   "na": 1,
   "es": "assets/banners/b_0_8-es.webp",
   "en": "assets/banners/b_0_8-en-41181b.webp",
   "hint": "首页活动轮播图排序8，WhatsApp VIP 频道入口，不属于任何活动",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_0_8-es.jpg",
     "s": "888×390 · JPG · 44 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_0_8-en-41181b.jpg",
     "s": "888×390 · JPG · 63 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › 首页组件配置_new › 首页活动轮播图 › 排序8（西语/英语分别配置）",
   "sp_zh": "加入 VIP，赢取惊喜！",
   "dm": "storea.betroia.com 不显示"
  },
  {
   "id": "b_1_1",
   "g": "首页",
   "t": "首页轮播",
   "pg": "首页·非默认",
   "so": 1,
   "as": [
    "vipweek"
   ],
   "pt": {
    "vipweek": "上周亏损按 VIP 等级返 1%–20%（VIP3 起，VIP15 才有 20%）"
   },
   "es": "assets/banners/b_1_1-es.webp",
   "en": "assets/banners/b_1_1-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_1_1-es.jpg",
     "s": "1184×520 · JPG · 52 KB",
     "d": "1184×520"
    },
    "en": {
     "p": "assets/banners/orig/b_1_1-en.jpg",
     "s": "1184×520 · JPG · 52 KB",
     "d": "1184×520"
    }
   },
   "bp": "运营中心 › 前端管理 › 首页组件配置 › 首页活动轮播图 › 排序1（西语/英语分别配置）",
   "sp_zh": "返现 20%",
   "off": 1
  },
  {
   "id": "b_1_2",
   "g": "首页",
   "t": "首页轮播",
   "pg": "首页·非默认",
   "so": 2,
   "as": [
    "vipup"
   ],
   "pt": {
    "vipup": "VIP2–VIP15 升级领固定奖励，最高 MX$100,000"
   },
   "es": "assets/banners/b_1_2-es.webp",
   "en": "assets/banners/b_1_2-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_1_2-es.jpg",
     "s": "1184×520 · JPG · 58 KB",
     "d": "1184×520"
    },
    "en": {
     "p": "assets/banners/orig/b_1_2-en.jpg",
     "s": "1184×520 · JPG · 54 KB",
     "d": "1184×520"
    }
   },
   "bp": "运营中心 › 前端管理 › 首页组件配置 › 首页活动轮播图 › 排序2（西语/英语分别配置）",
   "sp_zh": "升级 $100,000",
   "off": 1
  },
  {
   "id": "b_1_3",
   "g": "首页",
   "t": "首页轮播",
   "pg": "首页·非默认",
   "so": 3,
   "as": [
    "vipmonth"
   ],
   "pt": {
    "vipmonth": "每月 1 日发工资 7.7–7,777.7 MXN，VIP5 起"
   },
   "es": "assets/banners/b_1_3-es.webp",
   "en": "assets/banners/b_1_3-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_1_3-es.jpg",
     "s": "1184×520 · JPG · 48 KB",
     "d": "1184×520"
    },
    "en": {
     "p": "assets/banners/orig/b_1_3-en.jpg",
     "s": "1184×520 · JPG · 47 KB",
     "d": "1184×520"
    }
   },
   "bp": "运营中心 › 前端管理 › 首页组件配置 › 首页活动轮播图 › 排序3（西语/英语分别配置）",
   "sp_zh": "月度奖励最高 $7,777.70",
   "off": 1
  },
  {
   "id": "b_1_4",
   "g": "首页",
   "t": "首页轮播",
   "pg": "首页·非默认",
   "so": 4,
   "as": [
    "gacha"
   ],
   "pt": {
    "gacha": "集齐 5 张不同卡片兑换 MX$50"
   },
   "es": "assets/banners/b_1_4-es.webp",
   "en": "assets/banners/b_1_4-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_1_4-es.jpg",
     "s": "1184×520 · JPG · 69 KB",
     "d": "1184×520"
    },
    "en": {
     "p": "assets/banners/orig/b_1_4-en.jpg",
     "s": "1184×520 · JPG · 69 KB",
     "d": "1184×520"
    }
   },
   "bp": "运营中心 › 前端管理 › 首页组件配置 › 首页活动轮播图 › 排序4（西语/英语分别配置）",
   "sp_zh": "扭蛋 MX$50",
   "off": 1
  },
  {
   "id": "b_1_5",
   "g": "首页",
   "t": "首页轮播",
   "pg": "首页·非默认",
   "so": 5,
   "as": [
    "signin7"
   ],
   "pt": {
    "signin7": "新人前 7 天每日签到领奖"
   },
   "es": "assets/banners/b_1_5-es.webp",
   "en": "assets/banners/b_1_5-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_1_5-es.jpg",
     "s": "1184×520 · JPG · 59 KB",
     "d": "1184×520"
    },
    "en": {
     "p": "assets/banners/orig/b_1_5-en.jpg",
     "s": "1184×520 · JPG · 59 KB",
     "d": "1184×520"
    }
   },
   "bp": "运营中心 › 前端管理 › 首页组件配置 › 首页活动轮播图 › 排序5（西语/英语分别配置）",
   "sp_zh": "每日签到",
   "off": 1
  },
  {
   "id": "b_1_6",
   "g": "首页",
   "t": "首页轮播",
   "pg": "首页·非默认",
   "so": 6,
   "as": [
    "wheel"
   ],
   "pt": {
    "wheel": "每天 1 次免费转盘，最高赢 MX$777"
   },
   "es": "assets/banners/b_1_6-es.webp",
   "en": "assets/banners/b_1_6-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_1_6-es.jpg",
     "s": "1184×520 · JPG · 62 KB",
     "d": "1184×520"
    },
    "en": {
     "p": "assets/banners/orig/b_1_6-en.jpg",
     "s": "1184×520 · JPG · 59 KB",
     "d": "1184×520"
    }
   },
   "bp": "运营中心 › 前端管理 › 首页组件配置 › 首页活动轮播图 › 排序6（西语/英语分别配置）",
   "sp_zh": "幸运转盘",
   "off": 1
  },
  {
   "id": "home_competition",
   "g": "首页",
   "t": "其他",
   "pg": "首页竞标赛组件",
   "as": [
    "jackpot"
   ],
   "pt": {
    "jackpot": "TaDa 竞标赛，基础奖金最高 100,000 MXN"
   },
   "es": "assets/banners/home_competition-es.webp",
   "en": "assets/banners/home_competition-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/home_competition-es.png",
     "s": "1146×600 · PNG · 261 KB",
     "d": "1146×600"
    },
    "en": {
     "p": "assets/banners/orig/home_competition-en.png",
     "s": "1146×600 · PNG · 259 KB",
     "d": "1146×600"
    }
   },
   "vars": [
    {
     "es": {
      "p": "assets/banners/orig/home_competition-v1-es.png",
      "s": "2400×464 · PNG · 151 KB",
      "d": "2400×464",
      "t": "assets/banners/home_competition-v1-es.webp",
      "ts": [
       480,
       93
      ]
     },
     "en": {
      "p": "assets/banners/orig/home_competition-v1-en.png",
      "s": "2400×464 · PNG · 150 KB",
      "d": "2400×464",
      "t": "assets/banners/home_competition-v1-en.webp",
      "ts": [
       480,
       93
      ]
     },
     "l": "PC"
    }
   ],
   "bp": "运营中心 › 前端管理 › 首页组件配置_new › 竞标赛（内容按竞标赛配置动态显示）",
   "sp_zh": "竞标赛 TADA JACKPOT $20,000,000.00"
  },
  {
   "id": "c_cas_1",
   "g": "Casino",
   "t": "首页轮播",
   "pg": "Casino首页",
   "so": 1,
   "as": [
    "jackpot"
   ],
   "pt": {
    "jackpot": "TaDa 竞标赛，基础奖金最高 100,000 MXN"
   },
   "es": "assets/banners/c_cas_1-es.webp",
   "en": "assets/banners/c_cas_1-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/c_cas_1-es.jpg",
     "s": "1053×585 · JPG · 220 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/c_cas_1-en.jpg",
     "s": "1053×585 · JPG · 190 KB",
     "d": "1053×585"
    }
   },
   "bp": "运营中心 › 前端管理 › Casino组件配置 › Casino轮播图 › 排序1（西语/英语分别配置）",
   "sp_zh": "TADA Jackpot 总奖池 MXN 20,000,000",
   "dr": 1
  },
  {
   "id": "c_cas_2",
   "g": "Casino",
   "t": "首页轮播",
   "pg": "Casino首页",
   "so": 2,
   "as": [
    "ppweek"
   ],
   "es": "assets/banners/c_cas_2-es.webp",
   "en": "assets/banners/c_cas_2-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/c_cas_2-es.jpg",
     "s": "1053×585 · JPG · 244 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/c_cas_2-en.jpg",
     "s": "1053×585 · JPG · 245 KB",
     "d": "1053×585"
    }
   },
   "bp": "运营中心 › 前端管理 › Casino组件配置 › Casino轮播图 › 排序2（西语/英语分别配置）",
   "sp_zh": "PP 圣诞嘉年华竞标赛，总奖池 MXN 270,000（11 月 19 日–12 月 31 日）",
   "dr": 1
  },
  {
   "id": "c_cas_3",
   "g": "Casino",
   "t": "首页轮播",
   "pg": "Casino首页",
   "so": 3,
   "as": [],
   "es": "assets/banners/c_cas_3-es.webp",
   "en": "assets/banners/c_cas_3-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/c_cas_3-es.jpg",
     "s": "1053×585 · JPG · 319 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/c_cas_3-en.jpg",
     "s": "702×390 · JPG · 333 KB",
     "d": "702×390"
    }
   },
   "hint": "Casino 默认页轮播，连续充值活动（未在活动汇总）；未发布页面，正式前台未展示",
   "bp": "运营中心 › 前端管理 › Casino组件配置 › Casino轮播图 › 排序3（西语/英语分别配置）",
   "sp_zh": "连续充值，奖金最高 60%",
   "dr": 1
  },
  {
   "id": "c_cas_4",
   "g": "Casino",
   "t": "首页轮播",
   "pg": "Casino首页",
   "so": 4,
   "as": [
    "task7"
   ],
   "es": "assets/banners/c_cas_4-es.webp",
   "en": "assets/banners/c_cas_4-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/c_cas_4-es.jpg",
     "s": "1053×585 · JPG · 299 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/c_cas_4-en.jpg",
     "s": "702×390 · JPG · 259 KB",
     "d": "702×390"
    }
   },
   "bp": "运营中心 › 前端管理 › Casino组件配置 › Casino轮播图 › 排序4（西语/英语分别配置）",
   "sp_zh": "新玩家 7 天任务",
   "dr": 1
  },
  {
   "id": "c_cas_5",
   "g": "Casino",
   "t": "首页轮播",
   "pg": "Casino首页",
   "so": 5,
   "as": [
    "agent"
   ],
   "pt": {
    "agent": "邀请好友赚收益，收益可提现"
   },
   "es": "assets/banners/c_cas_5-es.webp",
   "en": "assets/banners/c_cas_5-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/c_cas_5-es.jpg",
     "s": "1053×585 · JPG · 293 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/c_cas_5-en.jpg",
     "s": "1053×585 · JPG · 293 KB",
     "d": "1053×585"
    }
   },
   "bp": "运营中心 › 前端管理 › Casino组件配置 › Casino轮播图 › 排序5（西语/英语分别配置）",
   "sp_zh": "邀请好友，赚取佣金",
   "dr": 1
  },
  {
   "id": "c_cas_6",
   "g": "Casino",
   "t": "首页轮播",
   "pg": "Casino首页",
   "so": 6,
   "as": [],
   "es": "assets/banners/c_cas_6-es.webp",
   "en": "assets/banners/c_cas_6-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/c_cas_6-es.jpg",
     "s": "1053×585 · JPG · 129 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/c_cas_6-en.jpg",
     "s": "1053×585 · JPG · 299 KB",
     "d": "1053×585"
    }
   },
   "bp": "运营中心 › 前端管理 › Casino组件配置 › Casino轮播图 › 排序6（西语/英语分别配置）",
   "sp_zh": "掀开卡片 + 邀请：最高赢 MX$120,000"
  },
  {
   "id": "c_cas_7",
   "g": "Casino",
   "t": "首页轮播",
   "pg": "Casino首页",
   "so": 7,
   "as": [
    "firstdep"
   ],
   "pt": {
    "firstdep": "首存 100–10,000 MXN，奖励 10%–50%（注册 48 小时内）"
   },
   "es": "assets/banners/c_cas_7-es.webp",
   "en": "assets/banners/c_cas_7-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/c_cas_7-es.jpg",
     "s": "1053×585 · JPG · 136 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/c_cas_7-en.jpg",
     "s": "1053×585 · JPG · 309 KB",
     "d": "1053×585"
    }
   },
   "bp": "运营中心 › 前端管理 › Casino组件配置 › Casino轮播图 › 排序7（西语/英语分别配置）",
   "sp_zh": "欢迎奖金：首存 50%"
  },
  {
   "id": "c_cas_8",
   "g": "Casino",
   "t": "首页轮播",
   "pg": "Casino首页",
   "so": 8,
   "as": [
    "signin7"
   ],
   "pt": {
    "signin7": "新人前 7 天每日签到领奖"
   },
   "es": "assets/banners/c_cas_8-es.webp",
   "en": "assets/banners/c_cas_8-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/c_cas_8-es.jpg",
     "s": "1053×585 · JPG · 121 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/c_cas_8-en.jpg",
     "s": "1053×585 · JPG · 277 KB",
     "d": "1053×585"
    }
   },
   "bp": "运营中心 › 前端管理 › Casino组件配置 › Casino轮播图 › 排序8（西语/英语分别配置）",
   "sp_zh": "7 天签到，每日领取奖励"
  },
  {
   "id": "c_cas_9",
   "g": "Casino",
   "t": "首页轮播",
   "pg": "Casino首页",
   "so": 9,
   "as": [
    "wheel"
   ],
   "pt": {
    "wheel": "每天 1 次免费转盘，最高赢 MX$777"
   },
   "es": "assets/banners/c_cas_9-es-09a4ad.webp",
   "en": "assets/banners/c_cas_9-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/c_cas_9-es-09a4ad.jpg",
     "s": "1053×585 · JPG · 143 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/c_cas_9-en.jpg",
     "s": "1053×585 · JPG · 310 KB",
     "d": "1053×585"
    }
   },
   "bp": "运营中心 › 前端管理 › Casino组件配置 › Casino轮播图 › 排序9（西语/英语分别配置）",
   "sp_zh": "幸运转盘：转动赢取最高 MX$177.77",
   "off": 1,
   "ot": "2026-12-16 06:07（墨西哥时间）"
  },
  {
   "id": "c_cas_10",
   "g": "Casino",
   "t": "首页轮播",
   "pg": "Casino首页",
   "so": 10,
   "as": [
    "vipmonth"
   ],
   "pt": {
    "vipmonth": "每月 1 日发工资 7.7–7,777.7 MXN，VIP5 起"
   },
   "es": "assets/banners/c_cas_10-es.webp",
   "en": "assets/banners/c_cas_10-en-ce50a4.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/c_cas_10-es.jpg",
     "s": "1053×585 · JPG · 142 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/c_cas_10-en-ce50a4.jpg",
     "s": "1053×585 · JPG · 302 KB",
     "d": "1053×585"
    }
   },
   "bp": "运营中心 › 前端管理 › Casino组件配置 › Casino轮播图 › 排序10（西语/英语分别配置）",
   "sp_zh": "每月奖金：最高 MX$7,777.70"
  },
  {
   "id": "c_cas_11",
   "g": "Casino",
   "t": "首页轮播",
   "pg": "Casino首页",
   "so": 11,
   "as": [
    "vipweek"
   ],
   "pt": {
    "vipweek": "上周亏损按 VIP 等级返 1%–20%（VIP3 起，VIP15 才有 20%）"
   },
   "es": "assets/banners/c_cas_11-es.webp",
   "en": "assets/banners/c_cas_11-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/c_cas_11-es.jpg",
     "s": "1053×585 · JPG · 150 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/c_cas_11-en.jpg",
     "s": "1053×585 · JPG · 328 KB",
     "d": "1053×585"
    }
   },
   "bp": "运营中心 › 前端管理 › Casino组件配置 › Casino轮播图 › 排序11（西语/英语分别配置）",
   "sp_zh": "每周返现：亏损最高返 20%"
  },
  {
   "id": "c_cas_12",
   "g": "Casino",
   "t": "首页轮播",
   "pg": "Casino首页",
   "so": 12,
   "as": [
    "vipup"
   ],
   "pt": {
    "vipup": "VIP2–VIP15 升级领固定奖励，最高 MX$100,000"
   },
   "es": "assets/banners/c_cas_12-es.webp",
   "en": "assets/banners/c_cas_12-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/c_cas_12-es.jpg",
     "s": "1053×585 · JPG · 151 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/c_cas_12-en.jpg",
     "s": "1053×585 · JPG · 328 KB",
     "d": "1053×585"
    }
   },
   "bp": "运营中心 › 前端管理 › Casino组件配置 › Casino轮播图 › 排序12（西语/英语分别配置）",
   "sp_zh": "升级奖励：最高 MX$100,000"
  },
  {
   "id": "c_cas_13",
   "g": "Casino",
   "t": "首页轮播",
   "pg": "Casino首页",
   "so": 13,
   "as": [
    "invite"
   ],
   "pt": {
    "invite": "邀请人每位 100 MXN，被邀请人 50 MXN"
   },
   "es": "assets/banners/c_cas_13-es.webp",
   "en": "assets/banners/c_cas_13-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/c_cas_13-es.jpg",
     "s": "1053×585 · JPG · 145 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/c_cas_13-en.jpg",
     "s": "1053×585 · JPG · 312 KB",
     "d": "1053×585"
    }
   },
   "bp": "运营中心 › 前端管理 › Casino组件配置 › Casino轮播图 › 排序13（西语/英语分别配置）",
   "sp_zh": "邀请好友，每人自动赚 MX$37 佣金"
  },
  {
   "id": "pop_dead_login",
   "g": "弹窗",
   "t": "弹窗",
   "pg": "系统弹窗·已登录",
   "as": [],
   "es": "assets/banners/pop_dead_login-es.webp",
   "en": "assets/banners/pop_dead_login-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/pop_dead_login-es.png",
     "s": "1305×1728 · PNG · 749 KB",
     "d": "1305×1728"
    },
    "en": {
     "p": "assets/banners/orig/pop_dead_login-en.png",
     "s": "1305×1728 · PNG · 754 KB",
     "d": "1305×1728"
    }
   },
   "hint": "亡灵节主题活动弹窗（Halloween & Día de Muertos 4 REWARDS），活动已结束",
   "off": 1,
   "bp": "运营中心 › 弹窗配置管理 › 已登录弹窗 › 系统弹窗 › 亡灵节主题活动",
   "sp_zh": "万圣节与亡灵节，4 项奖励"
  },
  {
   "id": "pop_dead_nologin",
   "g": "弹窗",
   "t": "弹窗",
   "pg": "系统弹窗·未登录",
   "as": [],
   "es": "assets/banners/pop_dead_nologin-es.webp",
   "en": "assets/banners/pop_dead_nologin-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/pop_dead_nologin-es.png",
     "s": "1305×1728 · PNG · 749 KB",
     "d": "1305×1728"
    },
    "en": {
     "p": "assets/banners/orig/pop_dead_nologin-en.png",
     "s": "1305×1728 · PNG · 754 KB",
     "d": "1305×1728"
    }
   },
   "hint": "亡灵节活动弹窗（未登录），活动已结束",
   "off": 1,
   "bp": "运营中心 › 弹窗配置管理 › 未登录弹窗 › 系统弹窗 › 亡灵节活动",
   "sp_zh": "万圣节与亡灵节，4 项奖励"
  },
  {
   "id": "pop_tadadaily",
   "g": "弹窗",
   "t": "弹窗",
   "pg": "系统弹窗·已登录",
   "as": [
    "tadadaily"
   ],
   "es": "assets/banners/pop_tadadaily-es.webp",
   "en": "assets/banners/pop_tadadaily-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/pop_tadadaily-es.png",
     "s": "1117×1408 · PNG · 314 KB",
     "d": "1117×1408"
    },
    "en": {
     "p": "assets/banners/orig/pop_tadadaily-en.png",
     "s": "1117×1408 · PNG · 307 KB",
     "d": "1117×1408"
    }
   },
   "off": 1,
   "bp": "运营中心 › 弹窗配置管理 › 已登录弹窗 › 系统弹窗 › TADA日竞标赛",
   "sp_zh": "TADA 日竞标赛，每日前 50 名，奖池 MXN$20,000"
  },
  {
   "id": "pop_notice",
   "g": "弹窗",
   "t": "弹窗",
   "pg": "系统弹窗·已登录",
   "as": [],
   "es": "assets/banners/pop_notice-es.webp",
   "en": "assets/banners/pop_notice-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/pop_notice-es.png",
     "s": "1774×887 · PNG · 219 KB",
     "d": "1774×887"
    },
    "en": {
     "p": "assets/banners/orig/pop_notice-en.png",
     "s": "1441×780 · PNG · 185 KB",
     "d": "1441×780"
    }
   },
   "hint": "公告弹窗：Gameline (Sport) 维护通知，非活动",
   "off": 1,
   "bp": "运营中心 › 弹窗配置管理 › 已登录弹窗 › 系统弹窗 › 公告",
   "sp_zh": "Gameline（体育）计划维护通知"
  },
  {
   "id": "pop_firstdep_act",
   "g": "弹窗",
   "t": "弹窗",
   "pg": "活动弹窗·已登录",
   "as": [
    "firstdep"
   ],
   "pt": {
    "firstdep": "首存 100–10,000 MXN，奖励 10%–50%（注册 48 小时内）"
   },
   "es": "assets/banners/pop_firstdep_act-es.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/pop_firstdep_act-es.png",
     "s": "1142×1771 · PNG · 691 KB",
     "d": "1142×1771"
    }
   },
   "vars": [
    {
     "l": "奖励表下半",
     "es": {
      "p": "assets/banners/orig/pop_firstdep_act-v1-es.png",
      "s": "564×875 · PNG · 272 KB",
      "d": "564×875",
      "t": "assets/banners/pop_firstdep_act-v1-es.webp",
      "ts": [
       232,
       360
      ]
     }
    }
   ],
   "bp": "运营中心 › 弹窗配置管理 › 已登录弹窗 › 活动弹窗 › [13]首次充值活动",
   "sp_zh": "首存奖励表，最高 50%"
  },
  {
   "id": "res_homefloat",
   "g": "浮标",
   "t": "图片资源",
   "pg": "未登录首页浮标",
   "as": [
    "firstdep"
   ],
   "pt": {
    "firstdep": "首存 100–10,000 MXN，奖励 10%–50%（注册 48 小时内）"
   },
   "es": "assets/banners/res_homefloat-es.webp",
   "en": "assets/banners/res_homefloat-en.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/res_homefloat-es.png",
     "s": "576×105 · PNG · 13 KB",
     "d": "576×105"
    },
    "en": {
     "p": "assets/banners/orig/res_homefloat-en.png",
     "s": "450×105 · PNG · 11 KB",
     "d": "450×105"
    }
   },
   "bp": "运营中心 › 图片资源管理 › 未登录注册浮标 › 未登录首页浮标（西语/英语各一张）",
   "sp_zh": "首存 +50%"
  },
  {
   "id": "b_0_1x",
   "g": "首页",
   "t": "首页轮播",
   "pg": "首页",
   "so": 1,
   "as": [
    "xmasny"
   ],
   "pt": {
    "xmasny": "集雪花点亮圣诞树 12 盏灯，每盏一份奖励（12-16 ~ 12-27）"
   },
   "es": "assets/banners/b_0_1x-es-x317.webp",
   "en": "assets/banners/b_0_1x-en-x317.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_0_1x-es-x317.jpg",
     "s": "888×390 · JPG · 82 KB",
     "d": "888×390"
    },
    "en": {
     "p": "assets/banners/orig/b_0_1x-en-x317.jpg",
     "s": "888×390 · JPG · 82 KB",
     "d": "888×390"
    }
   },
   "bp": "运营中心 › 前端管理 › 首页组件配置_new › 首页活动轮播图 › 排序1（西语/英语分别配置；点击打开内部弹窗）",
   "sp_zh": "圣诞彩灯",
   "dm": "storea.betroia.com 不显示"
  },
  {
   "id": "b_5_2",
   "g": "iOS",
   "t": "首页轮播",
   "pg": "iOS 首页",
   "so": 2,
   "as": [
    "flipcard"
   ],
   "es": "assets/banners/b_5_2-es.webp",
   "en": "assets/banners/b_5_2-en-86b999.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_5_2-es.jpg",
     "s": "1053×585 · JPG · 310 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/b_5_2-en-86b999.jpg",
     "s": "702×390 · JPG · 229 KB",
     "d": "702×390"
    }
   },
   "off": 1,
   "bp": "运营中心 › 前端管理 › IOS首页组件配置 › 首页轮播图 › 排序2（西语/英语分别配置）",
   "sp_zh": "翻卡赢最高 $100,000"
  },
  {
   "id": "b_6_1",
   "g": "iOS",
   "t": "首页轮播",
   "pg": "iOS Casino",
   "so": 1,
   "as": [
    "flipcard"
   ],
   "es": "assets/banners/b_6_1-es.webp",
   "en": "assets/banners/b_6_1-en-690088.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/b_6_1-es.jpg",
     "s": "1053×585 · JPG · 310 KB",
     "d": "1053×585"
    },
    "en": {
     "p": "assets/banners/orig/b_6_1-en-690088.jpg",
     "s": "970×540 · JPG · 394 KB",
     "d": "970×540"
    }
   },
   "off": 1,
   "bp": "运营中心 › 前端管理 › IOS_Casino组件配置 › CASINO轮播图 › 排序1（西语/英语分别配置）",
   "sp_zh": "翻卡赢最高 $100,000"
  },
  {
   "id": "pop_xmasny",
   "g": "弹窗",
   "t": "弹窗",
   "pg": "系统弹窗·已登录 + 未登录",
   "as": [
    "xmasny"
   ],
   "pt": {
    "xmasny": "集雪花点亮圣诞树 12 盏灯，每盏一份奖励（12-16 ~ 12-27）"
   },
   "es": "assets/banners/pop_xmasny-es-x317.webp",
   "en": "assets/banners/pop_xmasny-en-x317.webp",
   "dl": {
    "es": {
     "p": "assets/banners/orig/pop_xmasny-es-x317.png",
     "s": "750×992 · PNG · 457 KB",
     "d": "750×992"
    },
    "en": {
     "p": "assets/banners/orig/pop_xmasny-en-x317.png",
     "s": "750×992 · PNG · 449 KB",
     "d": "750×992"
    }
   },
   "bp": "运营中心 › 弹窗配置管理 › 已登录弹窗（每日一次）、未登录弹窗（每次弹出） › 系统弹窗 › 2026圣诞点灯（按钮 Light it up！，打开内部弹窗）",
   "sp_zh": "100 次免费旋转 + MX$80 免费投注"
  }
 ],
 "liveOrder": [
  "xmasny",
  "ppxmas",
  "jackpot",
  "app",
  "firstdep",
  "signin7",
  "newloss",
  "wheel",
  "gacha",
  "dailyloss",
  "vipup",
  "vipday",
  "vipweek",
  "vipmonth",
  "vipsport",
  "sportsdaily",
  "sportscombo",
  "chest",
  "invite",
  "agent",
  "smboost",
  "smtg"
 ]
};
