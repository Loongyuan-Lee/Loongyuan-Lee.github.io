window.CLASSIFIED_BANK = {
  "meta": {
    "title": "高压电工作业 · 理论一夜记（3小时90+冲刺库）",
    "raw_total": 1436,
    "dedup_removed": 7,
    "total": 1429,
    "zones": [
      {
        "id": "water",
        "name": "水题速过区",
        "badge": "🌊 25分钟极速全清",
        "target_minutes": 25,
        "mode_hint": "batch10",
        "desc": "政策法规、安全正能量、常识送分题与看图识隐患。10题一屏速刷，全对一键Pass，拿不准点⭐进水题收藏。",
        "count": 331,
        "subgroups": [
          {
            "id": "water_images",
            "name": "看图识隐患（秒杀）",
            "count": 38
          },
          {
            "id": "water_positive",
            "name": "正能量与安全理念",
            "count": 6
          },
          {
            "id": "water_law",
            "name": "政策法规与权责常识",
            "count": 83
          },
          {
            "id": "water_commonsense",
            "name": "安全常识与送分题",
            "count": 204
          }
        ]
      },
      {
        "id": "numbers",
        "name": "数字死记专区",
        "badge": "🔢 40分钟啃透参数",
        "target_minutes": 40,
        "mode_hint": "single",
        "desc": "安全距离、接地/绝缘电阻、试验周期、电压电流温度与时间限值。先背顶部口诀表，再同参数连刷。",
        "count": 173,
        "subgroups": [
          {
            "id": "num_distance",
            "name": "安全距离与跨步电压",
            "count": 10
          },
          {
            "id": "num_resistance",
            "name": "接地与绝缘电阻",
            "count": 19
          },
          {
            "id": "num_cycle",
            "name": "试验·巡视与复审周期",
            "count": 24
          },
          {
            "id": "num_limits",
            "name": "电压·电流·温度与倍数限值",
            "count": 96
          },
          {
            "id": "num_mech",
            "name": "导线截面·高度与机械参数",
            "count": 24
          }
        ]
      },
      {
        "id": "equipment",
        "name": "设备原理与易混专区",
        "badge": "⚡ 55分钟各个击破",
        "target_minutes": 55,
        "mode_hint": "single",
        "desc": "变压器、互感器、高压开关、继电保护、防雷接地、线路电缆与电工基础。同设备聚堆连刷。",
        "count": 678,
        "subgroups": [
          {
            "id": "equip_transformer",
            "name": "变压器与互感器",
            "count": 155
          },
          {
            "id": "equip_switchgear",
            "name": "高压开关设备",
            "count": 106
          },
          {
            "id": "equip_relay",
            "name": "继电保护与二次回路",
            "count": 59
          },
          {
            "id": "equip_grounding",
            "name": "接地·防雷与过电压",
            "count": 97
          },
          {
            "id": "equip_lines",
            "name": "线路·电缆与电容器",
            "count": 73
          },
          {
            "id": "equip_basics",
            "name": "电工基础·仪表与电机",
            "count": 188
          }
        ]
      },
      {
        "id": "traps",
        "name": "规程实操与陷阱专区",
        "badge": "🚨 35分钟专杀坑题",
        "target_minutes": 35,
        "mode_hint": "single",
        "desc": "两票三制、倒闸操作、验电挂接地线、触电急救、安全用具与反直觉文字坑。",
        "count": 247,
        "subgroups": [
          {
            "id": "trap_tickets",
            "name": "两票三制与工作许可",
            "count": 62
          },
          {
            "id": "trap_switching",
            "name": "倒闸操作与验电接地",
            "count": 63
          },
          {
            "id": "trap_ppe_fire",
            "name": "安全用具与触电灭火规程",
            "count": 40
          },
          {
            "id": "trap_law_wording",
            "name": "硬核法规刑责与文字陷阱",
            "count": 82
          }
        ]
      }
    ]
  },
  "questions": [
    {
      "id": 882,
      "sourceId": "243354",
      "type": "judge",
      "stem": "图所示，图中接头处未使用OT接线端子进行处理，且接线2根以上，可正常使用，不存在事故隐患。",
      "images": [
        "data/img/gyb627de0b56.png"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "未用OT接线端子处理且接线超2根，易导致接触不良、发热等问题，存在事故隐患，并非可正常无隐患。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "事故隐患"
      ]
    },
    {
      "id": 1319,
      "sourceId": "288649",
      "type": "judge",
      "stem": "如图所示，暗线敷设时，电线可不穿线管直接埋墙安装。",
      "images": [
        "data/img/gycb9ae8a2f2.png"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "电线可不穿线",
        "管直接埋墙安"
      ]
    },
    {
      "id": 1320,
      "sourceId": "288650",
      "type": "judge",
      "stem": "如图所示，电线敷设时，只要不影响工作，可以使用铁丝将电线绑扎在钢管上。",
      "images": [
        "data/img/gyb9f8aa07c5.png"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "只",
        "可以"
      ]
    },
    {
      "id": 1323,
      "sourceId": "288653",
      "type": "judge",
      "stem": "如图所示，某施工现场中，由于移动设备电源线的插头损坏，为了保证移动设备的正常使用，该现场电工可以将该设备的电源线直接插入到插座板上。",
      "images": [
        "data/img/gyfaef206cb0.png"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "照明与民用电气",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 1324,
      "sourceId": "288654",
      "type": "judge",
      "stem": "如图所示，施工现场因工作需要将电线临时缠绕在脚手架钢管上，不属于事故隐患。",
      "images": [
        "data/img/gyab85ae5afd.png"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "事故隐患"
      ]
    },
    {
      "id": 1326,
      "sourceId": "288656",
      "type": "judge",
      "stem": "如图所示，图中不存在安全隐患。",
      "images": [
        "data/img/gya24a28e553.png"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "安全隐患"
      ]
    },
    {
      "id": 1327,
      "sourceId": "288657",
      "type": "judge",
      "stem": "如图所示，图中插头可以正常使用，无需更换。",
      "images": [
        "data/img/gyd48cbdbf54.png"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "照明与民用电气",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🔍关键词眼",
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "无需",
        "可以"
      ]
    },
    {
      "id": 1328,
      "sourceId": "288658",
      "type": "judge",
      "stem": "如图所示，图中的5股护套线应用于输送三相五线制电源，采用二个插头(一个是三孔、一个四孔)的方法输送，存在电流不匹配、漏插、误插或不插等隐患。",
      "images": [
        "data/img/gy1a919e01d4.png"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "股护套线应用",
        "于输送三相五"
      ]
    },
    {
      "id": 1330,
      "sourceId": "288660",
      "type": "judge",
      "stem": "如图所示，图中的电线使用绝缘胶布将破损处包裹后，可以继续使用。",
      "images": [
        "data/img/gyecaeaf1513.jpg"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "后",
        "可以"
      ]
    },
    {
      "id": 1331,
      "sourceId": "288661",
      "type": "judge",
      "stem": "如图所示，图中的漏电保护器起不到保护作用。",
      "images": [
        "data/img/gy83132731f9.jpg"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "图中的漏电保",
        "护器起不到保"
      ]
    },
    {
      "id": 1334,
      "sourceId": "288664",
      "type": "judge",
      "stem": "如图所示，图中的隐患排查包括配电箱没有门，带电部位裸露。",
      "images": [
        "data/img/gyc630b9bdfe.jpg"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "线路与敷设",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "没有"
      ]
    },
    {
      "id": 1335,
      "sourceId": "288665",
      "type": "judge",
      "stem": "如图所示，图中将配电箱的金属外壳与金属管道有可靠连接，能够保证配电箱的金属外壳可靠接地。",
      "images": [
        "data/img/gybe69fdc380.png"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "图中将配电箱",
        "的金属外壳与"
      ]
    },
    {
      "id": 1336,
      "sourceId": "288666",
      "type": "judge",
      "stem": "如图所示，图中仅有“插座进线颜色未区分”一处事故隐患。",
      "images": [
        "data/img/gya576cf6399.png"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🔍关键词眼",
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "事故隐患",
        "仅"
      ]
    },
    {
      "id": 1337,
      "sourceId": "288667",
      "type": "judge",
      "stem": "如图所示，图中配电柜门可以在外部悬挂和堆放杂物。",
      "images": [
        "data/img/gya7a4a3cff4.png"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 1338,
      "sourceId": "288668",
      "type": "judge",
      "stem": "如图所示，图中配电柜应有警示标识。",
      "images": [
        "data/img/gy82159acb29.png"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "图中配电柜应",
        "有警示标识"
      ]
    },
    {
      "id": 1341,
      "sourceId": "288671",
      "type": "judge",
      "stem": "如图所示，图中配电箱周边备有消防器材，则配电箱周围可以堆放易燃物及设备。",
      "images": [
        "data/img/gyc985492f59.png"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 1343,
      "sourceId": "288673",
      "type": "judge",
      "stem": "如图所示，图中三相电流正常，不存在安全隐患。",
      "images": [
        "data/img/gy77c0c69628.png"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "安全隐患"
      ]
    },
    {
      "id": 1344,
      "sourceId": "288674",
      "type": "judge",
      "stem": "如图所示，图中设备可以正常使用，无需进行整改。",
      "images": [
        "data/img/gya81d62e4c4.png"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🔍关键词眼",
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "无需",
        "可以"
      ]
    },
    {
      "id": 1347,
      "sourceId": "288677",
      "type": "judge",
      "stem": "如图所示，图中应急照明灯电源在未发生事故时，可以临时移为它用。",
      "images": [
        "data/img/gy071baafd39.jpg"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "照明与民用电气",
      "b1_chapter": "电机与照明",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 1351,
      "sourceId": "288681",
      "type": "judge",
      "stem": "如图所示，下图中物品摆放不存在安全隐患。",
      "images": [
        "data/img/gy557f379e83.png"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "安全隐患"
      ]
    },
    {
      "id": 1357,
      "sourceId": "288687",
      "type": "judge",
      "stem": "如图所示，某电工在维修线路的过程中，更换了闸刀内的保险丝后忘记装上胶盖外壳导致带电体外露，但只要没有人去触摸它就不存在安全隐患。",
      "images": [
        "data/img/gy5a5e0d79b3.png"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电器与设备",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "安全隐患",
        "后",
        "只",
        "没有"
      ]
    },
    {
      "id": 1321,
      "sourceId": "288651",
      "type": "single",
      "stem": "如图所示，对图中事故隐患描述正确的是（）。",
      "images": [
        "data/img/gy1a3d68f01e.jpg"
      ],
      "options": [
        "1、2和3",
        "1和2",
        "2和3"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "事故隐患",
        "正确"
      ]
    },
    {
      "id": 1339,
      "sourceId": "288669",
      "type": "single",
      "stem": "如图所示，图中配电箱与水池相邻，易发生的伤害类型是（）。",
      "images": [
        "data/img/gy82025b53b3.png"
      ],
      "options": [
        "触电",
        "物体打击",
        "机械伤害"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "线路与敷设",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "图中配电箱与",
        "易发生的伤害"
      ]
    },
    {
      "id": 1340,
      "sourceId": "288670",
      "type": "single",
      "stem": "如图所示，图中配电箱中接空气自动开关绝缘电线的颜色选择是错误的，正确的应是（）。",
      "images": [
        "data/img/gyd06048edc0.png"
      ],
      "options": [
        "A相—黄色、B相—绿色、C相—红色",
        "A相—黄色、B相—蓝色、C相—红色",
        "A相—红色、B相—绿色、C相—黄色"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "电器与设备",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "错误",
        "正确"
      ]
    },
    {
      "id": 1350,
      "sourceId": "288680",
      "type": "single",
      "stem": "如图所示，下列选项不属于事故隐患的是（）。",
      "images": [
        "data/img/gye85cad8a83.png"
      ],
      "options": [
        "使用白色穿线管",
        "护套管和接线盒连接处没有牢固密封",
        "电线在护套管内有接头"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "看图识隐患",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "事故隐患"
      ]
    },
    {
      "id": 883,
      "sourceId": "243355",
      "type": "judge",
      "stem": "图中红框内所示黄、蓝、红三色导线应短接后用绝缘胶带绑扎固定。",
      "images": [
        "data/img/gy052fd4faed.png"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "不同颜色导线代表不同电位或功能，短接可能引发电路故障或安全事故，不应随意短接绑扎。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "后"
      ]
    },
    {
      "id": 1318,
      "sourceId": "288648",
      "type": "judge",
      "stem": "如图所示，86×86mm暗装接线盒中存在多根相同颜色导线接线时，可不做标记。",
      "images": [
        "data/img/gy74580fcccf.png"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔢背数字",
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "86mm"
      ]
    },
    {
      "id": 1346,
      "sourceId": "288676",
      "type": "judge",
      "stem": "如图所示，图中施工设备中电源线使用绝缘导线，不存在安全隐患。",
      "images": [
        "data/img/gy12be64c084.jpg"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "安全隐患"
      ]
    },
    {
      "id": 1325,
      "sourceId": "288655",
      "type": "single",
      "stem": "如图所示，图中标识出的黄绿色导线为（）。",
      "images": [
        "data/img/gy957cd82e02.png"
      ],
      "options": [
        "保护接零",
        "工作接地",
        "保护接地"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "线路与敷设",
      "b1_chapter": "接地防雷与过电压",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "图中标识出的",
        "黄绿色导线为"
      ]
    },
    {
      "id": 1322,
      "sourceId": "288652",
      "type": "judge",
      "stem": "如图所示，接三孔插座时，由于进线只有火零两根线，没有保护线，为了保证安全，可以将将零线端与上孔接地端直接用导线短接。",
      "images": [
        "data/img/gy02db6b784f.jpg"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "验电与接地线",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "只",
        "可以",
        "没有"
      ]
    },
    {
      "id": 1348,
      "sourceId": "288678",
      "type": "judge",
      "stem": "如图所示，图中正在进行接地线操作，应佩戴棉纱手套。",
      "images": [
        "data/img/gyb86c8ff260.jpg"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "验电与接地线",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "接地线"
      ]
    },
    {
      "id": 1352,
      "sourceId": "288682",
      "type": "judge",
      "stem": "如图所示，只要电路能够正常使用，则不用区分相线、零线、接地线颜色。",
      "images": [
        "data/img/gy732c7a7a57.jpg"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "线路与敷设",
      "b1_chapter": "安全技术措施",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "验电与接地线",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "接地线",
        "只"
      ]
    },
    {
      "id": 1332,
      "sourceId": "288662",
      "type": "judge",
      "stem": "如图所示，图中的灭火器存放符合要求。",
      "images": [
        "data/img/gyc14c2adb89.jpg"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "电气灭火",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "图中的灭火器",
        "存放符合要求"
      ]
    },
    {
      "id": 1333,
      "sourceId": "288663",
      "type": "judge",
      "stem": "如图所示，图中的灭火器完好，可以正常使用。",
      "images": [
        "data/img/gyce787bf351.jpg"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "电气灭火",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 1329,
      "sourceId": "288659",
      "type": "judge",
      "stem": "如图所示，图中的安全隐患包括操作人员未穿戴工装及安全帽。",
      "images": [
        "data/img/gy5c22a0761a.png"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "安全用具与防护",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "安全用具",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "安全帽",
        "安全隐患"
      ]
    },
    {
      "id": 1342,
      "sourceId": "288672",
      "type": "judge",
      "stem": "如图所示，图中人员正在进行跌落式熔断器操作，操作符合要求，无安全隐患。",
      "images": [
        "data/img/gy41810399a3.jpg"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "熔断器",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "熔断器",
        "安全隐患"
      ]
    },
    {
      "id": 1345,
      "sourceId": "288675",
      "type": "single",
      "stem": "如图所示，图中设备由于缺少保养导致生锈，可能导致电路电阻（）。",
      "images": [
        "data/img/gya1fb9287fc.png"
      ],
      "options": [
        "减小",
        "不变",
        "增大"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "图中设备由于",
        "缺少保养导致"
      ]
    },
    {
      "id": 1349,
      "sourceId": "288679",
      "type": "judge",
      "stem": "如图所示，图中直接将电线插在插座上，易造成单边或双边脱落、接触不良而导致触电、火灾事故。",
      "images": [
        "data/img/gy489304d1d0.png"
      ],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "看图识隐患（秒杀）",
      "cluster_key": "触电与急救",
      "trap_tags": [
        "🖼️现场图题"
      ],
      "highlight_terms": [
        "触电"
      ]
    },
    {
      "id": 68,
      "sourceId": "242540",
      "type": "judge",
      "stem": "安全生产工作必须坚持中国共产党的领导。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "中国共产党是领导一切的核心力量，安全生产关乎人民生命财产，坚持党的领导能保障工作正确方向和高效推进。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "正能量与安全理念",
      "cluster_key": "安全理念与道德",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "必须"
      ]
    },
    {
      "id": 502,
      "sourceId": "242974",
      "type": "judge",
      "stem": "发展决不能以牺牲安全为代价，这必须作为一条不可逾越的红线。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "安全是发展的前提和基础，牺牲安全换发展会带来严重后果，保障安全才能实现可持续发展，故不能逾越此红线。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "正能量与安全理念",
      "cluster_key": "安全理念与道德",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "必须",
        "不可",
        "不能"
      ]
    },
    {
      "id": 922,
      "sourceId": "243394",
      "type": "judge",
      "stem": "习近平总书记提出\"人民至上，生命至上\"，这充分体现了总书记强烈的历史担当与深厚的人民情怀。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "“人民至上，生命至上”彰显以人民为中心理念，是担当体现，饱含对人民深情，展现深厚人民情怀。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "正能量与安全理念",
      "cluster_key": "安全理念与道德",
      "trap_tags": [],
      "highlight_terms": [
        "习近平总书记",
        "这充分体现了"
      ]
    },
    {
      "id": 923,
      "sourceId": "243395",
      "type": "judge",
      "stem": "习近平总书记指出，各级党委和政府要牢固树立安全发展理念，坚持人民利益至上，始终把安全生产放在首要位置，切实维护人民群众生命财产安全。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "习近平总书记多次强调安全发展理念，突出人民利益至上，明确安全生产首要位置，维护群众生命财产安全，所以此表述正确。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "正能量与安全理念",
      "cluster_key": "安全理念与道德",
      "trap_tags": [],
      "highlight_terms": [
        "习近平总书记",
        "各级党委和政"
      ]
    },
    {
      "id": 12,
      "sourceId": "242484",
      "type": "judge",
      "stem": "《安全生产法》明确，应当把保护人民生命安全摆在首位，树牢安全发展理念。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《安全生产法》规定要把保护人民生命安全摆在首位，树牢安全发展理念，这体现对生命的重视和安全发展要求。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "正能量与安全理念",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "安全生产法"
      ]
    },
    {
      "id": 1030,
      "sourceId": "243502",
      "type": "judge",
      "stem": "依据《突发事件应对法》，突发事件应对工作实行预防为主、防治结合的原则。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "《突发事件应对法》规定，突发事件应对工作实行预防为主、预防与应急相结合的原则，并非防治结合。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "正能量与安全理念",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "突发事件应对",
        "工作实行预防"
      ]
    },
    {
      "id": 177,
      "sourceId": "242649",
      "type": "judge",
      "stem": "承担职业病诊断的医疗卫生机构因设备或其他问题，可拒绝劳动者进行职业病诊断的要求。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "承担职业病诊断的医疗卫生机构不得拒绝劳动者诊断要求，这是其法定义务，不能因设备等问题推诿。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "职业病"
      ]
    },
    {
      "id": 203,
      "sourceId": "242675",
      "type": "judge",
      "stem": "从业人员发现事故隐患或者其他不安全因素，应当立即向现场安全生产管理人员或者本单位负责人报告;接到报告的人员应当及时予以处理。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "依据安全生产相关规定，从业人员有报告隐患等义务，接报人员要及时处理，这利于保障生产安全。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "事故隐患"
      ]
    },
    {
      "id": 277,
      "sourceId": "242749",
      "type": "judge",
      "stem": "当事人对职业病诊断有异议的，可以向作出诊断的医疗卫生机构所在地地方人民政府卫生行政部门申请鉴定。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "根据相关法规，当事人对职业病诊断有异议，可向诊断机构所在地地方政府卫生行政部门申请鉴定，故该说法正确。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "职业病",
        "可以"
      ]
    },
    {
      "id": 465,
      "sourceId": "242937",
      "type": "judge",
      "stem": "对可能发生急性职业损伤的有毒、有害工作场所，用人单位应当设置报警装置，配置现场急救用品、冲洗设备、应急撤离通道和必要的泄险区。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "为保障劳动者在有毒有害场所安全，应对急性职业损伤，设置报警等装置与区域是用人单位必要责任。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "对可能发生急",
        "性职业损伤的"
      ]
    },
    {
      "id": 485,
      "sourceId": "242957",
      "type": "judge",
      "stem": "对遭受或者可能遭受急性职业病危害的劳动者，用人单位应当及时组织救治、进行健康检查和医学观察，所需费用由用人单位承担。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "依据相关法规，保障劳动者健康权益是用人单位责任，对涉急性职业病危害者救治等费用理应单位承担。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "职业病"
      ]
    },
    {
      "id": 568,
      "sourceId": "243040",
      "type": "judge",
      "stem": "根据《中华人民共和国消防法》规定，对于谎报火警的，应依照《中华人民共和国治安国管理处罚法》的规定予以处罚。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《中华人民共和国消防法》明确规定，谎报火警依《中华人民共和国治安管理处罚法》处罚，所以该说法正确。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "消防法"
      ]
    },
    {
      "id": 570,
      "sourceId": "243042",
      "type": "judge",
      "stem": "工伤职工拒不接受劳动能力鉴定或者拒绝治疗的，停止享受工伤保险待遇。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "依据工伤保险规定，工伤职工拒不接受鉴定或拒绝治疗，无法准确评估与合理治疗，停止享受待遇合情合理。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "工伤保险"
      ]
    },
    {
      "id": 779,
      "sourceId": "243251",
      "type": "judge",
      "stem": "任何单位或者个人发现事故隐患或者安全生产违法行为，均有权向负有安全生产监督管理职责的部门报告或举报。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《安全生产法》鼓励公众参与安全监督，任何单位或个人发现隐患或违法行为，有权向监管部门报告举报。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "事故隐患"
      ]
    },
    {
      "id": 783,
      "sourceId": "243255",
      "type": "judge",
      "stem": "如从业人员自愿与生产经营单位订立协议，则可免除或者减轻其对从业人员因生产安全事故伤亡依法应承担的责任。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "生产经营单位对事故伤亡责任不能通过与从业人员协议免除或减轻，此为法定不可推卸责任。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "如从业人员自",
        "愿与生产经营"
      ]
    },
    {
      "id": 810,
      "sourceId": "243282",
      "type": "judge",
      "stem": "生产经营单位必须为从业人员提供符合国家标准或者行业标准的劳动防护用品，并监督、教育从业人员按照使用规则佩戴、使用。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "依据相关法规，保障从业者安全健康是生产经营单位责任，提供合规劳保用品并监督使用是必要之举。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全用具与防护",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "必须"
      ]
    },
    {
      "id": 813,
      "sourceId": "243285",
      "type": "judge",
      "stem": "生产经营单位的从业人员有依法获得安全生产保障的义务，并适当地行使安全生产方面的权利。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "从业人员有获得安全生产保障的权利，有履行安全生产方面的义务，题干权利义务表述颠倒，所以错误。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "生产经营单位",
        "的从业人员有"
      ]
    },
    {
      "id": 816,
      "sourceId": "243288",
      "type": "judge",
      "stem": "生产经营单位的主要负责人是本单位安全生产第一责任人，对本单位的安全生产工作全面负责。其他负责人对职责范围内的安全生产工作负责。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "依据安全生产相关法规，明确主要负责人为第一责任人全面负责，其他负责人对职责内安全工作负责，符合规定。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "生产经营单位",
        "的主要负责人"
      ]
    },
    {
      "id": 817,
      "sourceId": "243289",
      "type": "judge",
      "stem": "生产经营单位发生生产安全事故后，事故现场有关人员应当立即报告本单位负责人，但不可以直接向当地负有安全生产监督管理职责的部门报告。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "生产经营单位事故后，现场人员可立即报告单位负责人，也能直接向当地负有安全生产监管职责部门报告，并非只能报单位负责人。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "后",
        "可以",
        "不可"
      ]
    },
    {
      "id": 818,
      "sourceId": "243290",
      "type": "judge",
      "stem": "生产经营单位发现从业人员的身体、心理状况和行为习惯出现异常时，应加强对从业人员的心理疏导、精神慰藉。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "从业人员身心行为异常可能影响安全生产，生产经营单位加强心理疏导、精神慰藉，能保障人员和生产安全。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "生产经营单位",
        "发现从业人员"
      ]
    },
    {
      "id": 820,
      "sourceId": "243292",
      "type": "judge",
      "stem": "生产经营单位使用被派遣劳动者的，被派遣劳动者享有《安全生产法》规定的从业人员的权利，并应当履行《安全生产法》规定的从业人员的义务。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《安全生产法》明确，生产经营单位用被派遣劳动者，其享从业人员权利，也应履行相应义务，故表述正确。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "安全生产法"
      ]
    },
    {
      "id": 821,
      "sourceId": "243293",
      "type": "judge",
      "stem": "生产经营单位未制定生产安全事故应急救援预案、未定期组织应急救援预案演练、未对从业人员进行应急教育和培训，生产经营单位的主要负责人在本单位发生生产安全事故时不立即组织抢救的，由县级以上人民政府负有安全生产监督管理职责的部门依照《中华人民共和国安全生产法》有关规定追究法律责任。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《安全生产法》明确规定，上述生产经营单位及负责人的行为违规，应由相关部门追究法律责任。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "安全生产法"
      ]
    },
    {
      "id": 822,
      "sourceId": "243294",
      "type": "judge",
      "stem": "生产经营单位应当对从业人员进行安全生产教育和培训，保证从业人员具备必要的安全生产知识，熟悉有关的安全生产规章制度和安全操作规程，掌握本岗位的安全操作技能，了解事故应急处理措施，知悉自身在安全生产方面的权利和义务。未经安全生产教育和培训合格的从业人员，不得上岗作业。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "生产经营单位对从业人员培训是法定义务，培训合格上岗能保障安全、履行职责，此规定合理必要。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不得"
      ]
    },
    {
      "id": 823,
      "sourceId": "243295",
      "type": "judge",
      "stem": "生产经营单位应当对从业人员进行应急教育和培训，保证从业人员具备必要的应急知识，掌握风险防范技能和事故应急措施。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "生产经营单位有责任提升从业人员应急能力，应急教育和培训可让其掌握应急知识、技能与措施，保障安全生产。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "生产经营单位",
        "应当对从业人"
      ]
    },
    {
      "id": 825,
      "sourceId": "243297",
      "type": "judge",
      "stem": "生产经营单位应当具备安全生产法和有关法律、行政法规和国家标准或者行业标准规定的安全生产条件;不具备安全生产条件的，不得从事生产经营活动。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "安全生产法要求生产经营单位应具备规定条件，不具备就有安全风险，禁止其从事活动保障生产安全。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "安全生产法",
        "不得"
      ]
    },
    {
      "id": 827,
      "sourceId": "243299",
      "type": "judge",
      "stem": "生产经营单位应当针对本单位可能发生的生产安全事故的特点和危害，进行风险辨识和评估，制定相应的生产安全事故应急救援预案，并向本单位从业人员公布。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "生产经营单位进行风险辨识评估、制定应急救援预案并向从业人员公布，可提升应对事故能力，保障人员安全，故规定如此。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "生产经营单位",
        "应当针对本单"
      ]
    },
    {
      "id": 1008,
      "sourceId": "243480",
      "type": "judge",
      "stem": "依据《安全生产法》，任何单位和个人不得阻挠和干涉对事故的依法调查处理。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《安全生产法》保障事故依法调查处理的独立性，任何单位和个人阻挠干涉会破坏公正性，故不得阻挠干涉是对的。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "安全生产法",
        "不得"
      ]
    },
    {
      "id": 1040,
      "sourceId": "243512",
      "type": "judge",
      "stem": "依据《中华人民共和国消防法》，对因参加扑救火灾或者应急救援受伤、致残或者死亡的人员，按照国家有关规定给予医疗、抚恤。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《中华人民共和国消防法》有明确规定，对参救受伤、致残或死亡人员，按国家规定给予医疗、抚恤。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "消防法"
      ]
    },
    {
      "id": 1045,
      "sourceId": "243517",
      "type": "judge",
      "stem": "依据《中华人民共和国消防法》，因施工等特殊情况需要使用明火作业的，应当按照规定事先办理审批手续，采取相应的消防安全措施;作业人员应当遵守消防安全规定。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《中华人民共和国消防法》明确规定，施工等特殊情况用明火作业需办审批、采取措施，作业人员要遵守规定。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "消防法",
        "先"
      ]
    },
    {
      "id": 1092,
      "sourceId": "243564",
      "type": "judge",
      "stem": "用人单位对从事接触职业病危害作业的劳动者，应当给予适当岗位津贴。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "依据《职业病防治法》，为补偿劳动者职业健康损害，用人单位对接触危害作业者应给予适当岗位津贴。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "职业病"
      ]
    },
    {
      "id": 1094,
      "sourceId": "243566",
      "type": "judge",
      "stem": "用人单位应当及时安排对疑似职业病病人进行诊断;在疑似职业病病人诊断或者医学观察期间，不得解除或者终止与其订立的劳动合同。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "依据相关法规，保障疑似职业病病人权益，用人单位应及时诊断，观察期不得解约终止合同，此规定合理必要。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "职业病",
        "不得"
      ]
    },
    {
      "id": 1095,
      "sourceId": "243567",
      "type": "judge",
      "stem": "用人单位应当建立、健全职业病防治责任制，加强对职业病防治的管理，提高职业病防治水平，对本单位产生的职业病危害承担责任。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "用人单位建立健全防治责任制、加强管理，能提升防治水平，对自身产生危害担责是合理且必要的。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "职业病"
      ]
    },
    {
      "id": 1096,
      "sourceId": "243568",
      "type": "judge",
      "stem": "用人单位与劳动者订立劳动合同时，应当将工作过程中可能产生的职业病危害及其后果、职业病防护措施和待遇等如实告知劳动者，并在劳动合同中写明，不得隐瞒或者欺骗。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "依据职业病防治法，用人单位有义务向劳动者如实告知职业病危害等情况并写入合同，不得隐瞒欺骗。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "职业病",
        "不得",
        "后",
        "同时"
      ]
    },
    {
      "id": 1293,
      "sourceId": "243765",
      "type": "judge",
      "stem": "制定《安全生产法》的目的，是为了推动经济加速发展，有利于防止和减少安全生产事故，保障人民生命和财产安全。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "制定《安全生产法》目的是加强安全生产监督管理等，非推动经济加速发展，表述与法律立法目的不符。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "安全生产法"
      ]
    },
    {
      "id": 1361,
      "sourceId": "288691",
      "type": "judge",
      "stem": "从业人员应当接受安全生产教育和培训，掌握本职工作所需的安全生产知识，提高安全生产技能，增强事故预防和应急处理能力。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "从业人员应当",
        "接受安全生产"
      ]
    },
    {
      "id": 207,
      "sourceId": "242679",
      "type": "single",
      "stem": "存在职业病危害因素的用人单位，其工作场所的设立除应当符合法律、行政法规规定的条件外，还应当做到（）。",
      "images": [],
      "options": [
        "设备、工具、用具等设施能满足生产需求",
        "职业病危害因素的强度或者浓度符合国家职业卫生标准",
        "有与职业危害防护相关的宣传栏"
      ],
      "answer": 1,
      "explanation": "工作场所存在职业病危害，首要应保障危害因素强度或浓度符合国家职业卫生标准，这是关键要求。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "职业病"
      ]
    },
    {
      "id": 689,
      "sourceId": "243161",
      "type": "single",
      "stem": "劳动者存在（）情形，用人单位不得解除劳动合同，同时用人单位不得依照本法第四十条、第四十一条的规定解除劳动合同。",
      "images": [],
      "options": [
        "生产经营发生严重困难的",
        "劳动者不能胜任工作，经过培训或者调整工作岗位，仍不能胜任工作的",
        "在本单位患职业病或者因工负伤并被确认丧失或者部分丧失劳动能力的"
      ],
      "answer": 2,
      "explanation": "法律为保障工伤劳动者权益，规定患职业病或因工负伤并部分或全部失能的，单位不得依四十、四十一条解除合同。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不得",
        "同时"
      ]
    },
    {
      "id": 929,
      "sourceId": "243401",
      "type": "single",
      "stem": "下列关于工伤保险保费说法错误的是（）。",
      "images": [],
      "options": [
        "工伤保险费由企业按工资总额的一定比例缴纳，劳动者个人同样需要缴费",
        "生产经营单位不得以任何形式与从业人员订立协议，免除或者减轻其对从业人员因生产安全事故伤亡依法应承担的责任",
        "生产经营单位必须依法参加工伤社会保险，为从业人员缴纳保险费"
      ],
      "answer": 0,
      "explanation": "工伤保险费由企业按比例缴纳，劳动者个人无需缴费，B、C表述正确，所以A说法错误。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "工伤保险",
        "错误"
      ]
    },
    {
      "id": 1031,
      "sourceId": "243503",
      "type": "single",
      "stem": "依据《中华人民共和国安全生产法》，从业人员有权对本单位安全生产工作中存在的问题提出（）。",
      "images": [],
      "options": [
        "建议、检举、批评",
        "上报、批评、建议",
        "批评、检举、控告"
      ],
      "answer": 2,
      "explanation": "《安全生产法》保障从业人员权益，允许其对单位安全问题提批评指出不足、检举违规、控告违法。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "安全生产法"
      ]
    },
    {
      "id": 1032,
      "sourceId": "243504",
      "type": "single",
      "stem": "依据《中华人民共和国安全生产法》，关于从业人员享有的安全生产权利，以下表述正确的是（）。",
      "images": [],
      "options": [
        "从业人员发现直接危及人身安全的紧急情况时，有权停止作业",
        "从业人员有权拒绝接受生产经营单位提供的安全生产教育培训",
        "从业人员发现事故隐患，可以立即报告现场安全管理人员或者本单位负责人"
      ],
      "answer": 0,
      "explanation": "《安全生产法》规定，遇直接危及人身安全紧急情况，从业人员有权停止作业，B无权拒培训，C应“应当”报告非“可以”",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "安全生产法",
        "正确"
      ]
    },
    {
      "id": 1033,
      "sourceId": "243505",
      "type": "single",
      "stem": "依据《中华人民共和国安全生产法》，生产经营单位的（）依法组织职工参加本单位安全生产工作的民主管理和民主监督，维护职工在安全生产方面的合法权益。",
      "images": [],
      "options": [
        "工会",
        "职工代表大会",
        "董事会"
      ],
      "answer": 0,
      "explanation": "《安全生产法》规定工会职责是依法组织职工参与安全生产民主管理监督，维护职工安全合法权益。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "安全生产法"
      ]
    },
    {
      "id": 1034,
      "sourceId": "243506",
      "type": "single",
      "stem": "依据《中华人民共和国安全生产法》，生产经营单位应当（）从业人员严格执行本单位的安全生产规章制度和安全操作规程;并向从业人员如实告知作业场所和工作岗位存在的危险因素、防范措施以及事故应急措施。",
      "images": [],
      "options": [
        "教育和督促",
        "通知",
        "鼓励"
      ],
      "answer": 0,
      "explanation": "生产经营单位有责任提升员工安全意识与执行力，教育督促能让员工依规操作，了解风险及应对措施。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "安全生产法"
      ]
    },
    {
      "id": 1035,
      "sourceId": "243507",
      "type": "single",
      "stem": "依据《中华人民共和国安全生产法》，下列不属于企业主要负责人安全生产工作职责的是（）。",
      "images": [],
      "options": [
        "组织或者参与本单位应急救援演练",
        "组织制定本单位安全生产规章制度和操作规程",
        "及时、如实报告生产安全事故"
      ],
      "answer": 0,
      "explanation": "A选项“组织或参与应急救援演练”是安全生产管理人员职责，B、C是企业主要负责人职责，故答案为A。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "安全生产法"
      ]
    },
    {
      "id": 1036,
      "sourceId": "243508",
      "type": "single",
      "stem": "依据《中华人民共和国安全生产法》，因生产安全事故受到损害的从业人员，除依法享有（）外，依照有关民事法律尚有获得赔偿的权利的，有权提出赔偿要求。",
      "images": [],
      "options": [
        "工伤保险",
        "商业保险",
        "伤残补助"
      ],
      "answer": 0,
      "explanation": "《安全生产法》规定，受事故损害从业人员依法享有工伤保险，还有权依民事法律获额外赔偿。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "安全生产法"
      ]
    },
    {
      "id": 1038,
      "sourceId": "243510",
      "type": "single",
      "stem": "依据《中华人民共和国劳动法》，订立和变更劳动合同，应当遵循（）的原则，不得违反法律、行政法规的规定。",
      "images": [],
      "options": [
        "明确双方权利和义务",
        "平等自愿、协商一致",
        "多方协商"
      ],
      "answer": 1,
      "explanation": "《劳动法》规定，订立和变更劳动合同要保障双方平等自主表意，平等自愿、协商一致可实现此目的且不违法。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不得"
      ]
    },
    {
      "id": 1039,
      "sourceId": "243511",
      "type": "single",
      "stem": "依据《中华人民共和国劳动法》，劳动合同应当以书面形式订立，以下无需订立的条款是（）。",
      "images": [],
      "options": [
        "工作方式",
        "劳动保护和劳动条件",
        "劳动合同期限"
      ],
      "answer": 0,
      "explanation": "《劳动法》规定合同应书面订立，劳动保护、期限是必备条款，工作方式非必须明确写入合同。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "无需"
      ]
    },
    {
      "id": 1043,
      "sourceId": "243515",
      "type": "single",
      "stem": "依据《中华人民共和国消防法》，生产、储存、运输、销售、使用、销毁易燃易爆危险品，必须执行（）和管理规定。",
      "images": [],
      "options": [
        "特种作业技术标准",
        "消防技术标准",
        "无害化处理标准"
      ],
      "answer": 1,
      "explanation": "《消防法》规定，生产等涉易燃易爆危险品活动，关乎消防安全，须执行消防技术标准和管理规定。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "消防法",
        "必须"
      ]
    },
    {
      "id": 1050,
      "sourceId": "243522",
      "type": "single",
      "stem": "依据《中华人民共和国职业病防治法》，（）必须采用有效的职业病防护设施，为劳动者提供个人使用的职业病防护用品。",
      "images": [],
      "options": [
        "用人单位",
        "卫生行政部门",
        "劳动保障行政部门"
      ],
      "answer": 0,
      "explanation": "《中华人民共和国职业病防治法》规定，用人单位对劳动者职业健康负责，要提供防护设施和用品。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全用具与防护",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "职业病",
        "必须"
      ]
    },
    {
      "id": 1051,
      "sourceId": "243523",
      "type": "single",
      "stem": "依据《中华人民共和国职业病防治法》，存在职业病危害因素的用人单位，应当在醒目位置（），公布有关职业病防治的规章制度、操作规程、职业病危害事故应急救援措施和工作场所职业病危害因素检测结果。",
      "images": [],
      "options": [
        "设置公告栏",
        "开展宣传",
        "进行提示"
      ],
      "answer": 0,
      "explanation": "《职业病防治法》要求，有职业病危害因素的用人单位，应在醒目位置设公告栏公布相关防治信息。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "职业病"
      ]
    },
    {
      "id": 459,
      "sourceId": "242931",
      "type": "judge",
      "stem": "对从事接触职业病危害因素的特种作业人员，用人单位应当按照国家颁发的行政法规规定，组织上岗前、在岗期间和离岗时的职业健康检查，并将检查结果书面告知劳动者。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "依据国家行政法规，用人单位对接触职业病危害特种作业人员，应组织三阶段职业健康检查并书面告知结果。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "特种作业复审",
      "trap_tags": [],
      "highlight_terms": [
        "特种作业",
        "职业病"
      ]
    },
    {
      "id": 704,
      "sourceId": "243176",
      "type": "judge",
      "stem": "李某在江苏省取得《特种作业操作证》，到浙江省从事同一工种作业，依据《特种作业人员安全技术培训考核管理规定》，李某应重新参加培训，经考核再次取证，方可上岗作业。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "依据规定，特种作业证全国通用，李某持江苏证到浙江作业，无需重新培训考核取证，可直接上岗。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "特种作业复审",
      "trap_tags": [],
      "highlight_terms": [
        "特种作业",
        "同一"
      ]
    },
    {
      "id": 705,
      "sourceId": "243177",
      "type": "judge",
      "stem": "李某在江苏省取得焊接与热切割作业《特种作业操作证》，到浙江省就业后从事电工作业，依据《特种作业人员安全技术培训考核管理规定》，李某应重新参加培训，经考核取得电工作业《特种作业操作证》，方可上岗作业。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "李某原证是焊接与热切割作业，到浙从事电工作业，不同特种作业须重新培训考核获电工作业证才可上岗。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "特种作业复审",
      "trap_tags": [],
      "highlight_terms": [
        "特种作业",
        "后"
      ]
    },
    {
      "id": 815,
      "sourceId": "243287",
      "type": "judge",
      "stem": "生产经营单位的特种作业人员必须按照国家有关规定经专门的安全作业培训，取得相应资格，方可上岗作业。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "特种作业风险高，经专门安全作业培训获相应资格，能保障作业安全，所以生产单位特种人员应如此。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "特种作业复审",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "特种作业",
        "必须"
      ]
    },
    {
      "id": 869,
      "sourceId": "243341",
      "type": "judge",
      "stem": "特种作业人员应当学习和掌握相关的职业卫生知识，增强职业病防范意识。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "特种作业常接触有害因素易患职业病，学习职业卫生知识、增强防范意识，能保障作业人员健康。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "特种作业复审",
      "trap_tags": [],
      "highlight_terms": [
        "特种作业",
        "职业病"
      ]
    },
    {
      "id": 921,
      "sourceId": "243393",
      "type": "judge",
      "stem": "无特种作业操作证不得从事特种作业。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "特种作业危险性高，无特种作业操作证意味着未获专业认可和培训，不具备相应能力，故不得从事。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "特种作业复审",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "特种作业",
        "不得"
      ]
    },
    {
      "id": 1009,
      "sourceId": "243481",
      "type": "judge",
      "stem": "依据《工贸企业重大事故隐患判定标准》(中华人民共和国应急管理部令第10号)，特种作业人员无证上岗的被判定为重大事故隐患。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《工贸企业重大事故隐患判定标准》明确规定，特种作业具高危险性，人员无证上岗易致事故，属重大事故隐患。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "特种作业复审",
      "trap_tags": [],
      "highlight_terms": [
        "特种作业",
        "事故隐患",
        "重大事故隐患"
      ]
    },
    {
      "id": 1021,
      "sourceId": "243493",
      "type": "judge",
      "stem": "依据《特种作业人员安全技术培训考核管理规定》，具备安全培训条件的生产经营单位可以自主开展特种作业人员安全技术培训。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《特种作业人员安全技术培训考核管理规定》允许具备安全培训条件的生产经营单位，自主开展特种作业人员安全技术培训。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "特种作业复审",
      "trap_tags": [],
      "highlight_terms": [
        "特种作业",
        "可以"
      ]
    },
    {
      "id": 1028,
      "sourceId": "243500",
      "type": "judge",
      "stem": "依据《特种作业人员安全技术培训考核管理规定》，特种作业人员取得特种作业操作证后，定期的复审或者延期复审不需要再参加安全培训，可直接申请考试。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "特种作业人员复审或延期复审前需参加必要安全培训，并非可直接申请考试，所以“不需培训直接考”说法错误。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "特种作业复审",
      "trap_tags": [],
      "highlight_terms": [
        "特种作业",
        "后"
      ]
    },
    {
      "id": 1029,
      "sourceId": "243501",
      "type": "judge",
      "stem": "依据《特种作业人员安全技术培训考核管理规定》，已经取得职业高中、技工学校及中专以上学历的毕业生从事与其所学专业相应的特种作业，持学历证明经考核发证机关同意，可以免予所有的安全培训，直接申请考试。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "取得相应学历毕业生从事对应特种作业，仅可免予初次培训理论学习，并非免所有安全培训，故说法错误。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "特种作业复审",
      "trap_tags": [],
      "highlight_terms": [
        "特种作业",
        "可以"
      ]
    },
    {
      "id": 1054,
      "sourceId": "243526",
      "type": "judge",
      "stem": "依据当前的相关政策，特种作业人员初次取证时应提交本人的体检证明，复审和延期换证时由个人健康书面承诺就可以了。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "特种作业人员复审和延期换证也需提交体检证明，并非仅个人健康书面承诺，所以题干说法错误。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "特种作业复审",
      "trap_tags": [],
      "highlight_terms": [
        "特种作业",
        "可以"
      ]
    },
    {
      "id": 1264,
      "sourceId": "243736",
      "type": "judge",
      "stem": "赵某初中毕业后就业，在平时的工作中自学了很多电工方面的技术知识，打算申领电工作业《特种作业操作证》，依据《特种作业人员安全技术培训考核管理规定》，赵某可以不参加相应的安全培训，直接申请考试。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "即使赵某自学电工知识，按规定申领电工作业《特种作业操作证》，也必须参加安全技术培训，不能直接申请考试。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "特种作业复审",
      "trap_tags": [],
      "highlight_terms": [
        "特种作业",
        "后",
        "可以"
      ]
    },
    {
      "id": 15,
      "sourceId": "242487",
      "type": "single",
      "stem": "《特种作业人员安全技术培训考核管理规定》所称特种作业，是指容易发生人员伤亡事故，对操作者本人、他人及周围设施的安全有重大危害的作业。特种作业不包括（）。",
      "images": [],
      "options": [
        "机动车辆驾驶",
        "电工作业",
        "金属焊接切割作业"
      ],
      "answer": 0,
      "explanation": "《规定》中特种作业有明确范围，电工作业、金属焊接切割作业在列，机动车辆驾驶不在其定义的特种作业范畴。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "特种作业复审",
      "trap_tags": [],
      "highlight_terms": [
        "特种作业"
      ]
    },
    {
      "id": 1020,
      "sourceId": "243492",
      "type": "single",
      "stem": "依据《特种作业人员安全技术培训考核管理规定》，从事电工作业的人员应当具备（）文化程度。",
      "images": [],
      "options": [
        "大学专科及以上",
        "高中或者相当于高中及以上",
        "初中及以上文化程度"
      ],
      "answer": 2,
      "explanation": "《特种作业人员安全技术培训考核管理规定》明确，从事电工作业人员需具备初中及以上文化程度。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "特种作业复审",
      "trap_tags": [],
      "highlight_terms": [
        "特种作业"
      ]
    },
    {
      "id": 1024,
      "sourceId": "243496",
      "type": "single",
      "stem": "依据《特种作业人员安全技术培训考核管理规定》，特种作业操作证申请复审或者延期复审前，特种作业人员应当参加必要的安全培训并考试合格安全培训时间不少于（）个学时。",
      "images": [],
      "options": [
        "16",
        "24",
        "8"
      ],
      "answer": 2,
      "explanation": "《特种作业人员安全技术培训考核管理规定》明确，复审或延期复审前，特种作业人员安全培训时间不少于8个学时。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "特种作业复审",
      "trap_tags": [],
      "highlight_terms": [
        "特种作业"
      ]
    },
    {
      "id": 1026,
      "sourceId": "243498",
      "type": "single",
      "stem": "依据《特种作业人员安全技术培训考核管理规定》，特种作业操作资格考试包括安全技术理论考试和（）两部分。",
      "images": [],
      "options": [
        "面试",
        "能力测试",
        "实际操作考试"
      ],
      "answer": 2,
      "explanation": "《规定》明确特种作业操作资格考试由安全技术理论和实际操作两部分构成，能全面考查人员技能，故为实际操作考试。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "特种作业复审",
      "trap_tags": [],
      "highlight_terms": [
        "特种作业"
      ]
    },
    {
      "id": 1037,
      "sourceId": "243509",
      "type": "single",
      "stem": "依据《中华人民共和国劳动法》，从事特种作业的劳动者必须经过专门培训并取得特种作业（）。",
      "images": [],
      "options": [
        "资格",
        "证书",
        "操作证"
      ],
      "answer": 0,
      "explanation": "《劳动法》规定从事特种作业劳动者经专门培训需取得特种作业资格，强调具备从事该作业的能力与条件，故答案为资格。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "特种作业复审",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "特种作业",
        "必须"
      ]
    },
    {
      "id": 14,
      "sourceId": "242486",
      "type": "judge",
      "stem": "《生产安全事故报告和调查处理条例》规定，事故发生后，事故现场有关人员应当立即向本单位负责人报告。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《生产安全事故报告和调查处理条例》明确要求，事故发生后现场有关人员须立即向本单位负责人报告。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法规",
      "trap_tags": [],
      "highlight_terms": [
        "后"
      ]
    },
    {
      "id": 274,
      "sourceId": "242746",
      "type": "judge",
      "stem": "当生产安全事故发生后，有关职责部门的负责人应立即赶到事故现场，组织事故抢救。任何单位和个人都应当支持、配合事故抢救，并提供一切便利条件。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "生产安全事故发生后，职责部门负责人赶赴现场组织抢救是职责所在，单位和个人配合提供便利是应尽义务。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法规",
      "trap_tags": [],
      "highlight_terms": [
        "后"
      ]
    },
    {
      "id": 819,
      "sourceId": "243291",
      "type": "judge",
      "stem": "生产经营单位进行爆破、吊装、动火、临时用电以及国务院应急管理部门会同国务院有关部门规定的其他危险作业，应当安排专门人员进行现场安全管理，确保操作规程的遵守和安全措施的落实。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "爆破等危险作业风险高，安排专人现场管理，能有效监督遵守规程、落实安全措施，保障作业安全。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法规",
      "trap_tags": [],
      "highlight_terms": [
        "生产经营单位",
        "临时用电以及"
      ]
    },
    {
      "id": 875,
      "sourceId": "243347",
      "type": "judge",
      "stem": "通过巡回检查及时发现事故隐患，防止事故发生。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "巡回检查能全面细致排查，可及时察觉设备等潜在问题，提前消除隐患，有效防止事故发生。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法规",
      "trap_tags": [],
      "highlight_terms": [
        "事故隐患"
      ]
    },
    {
      "id": 905,
      "sourceId": "243377",
      "type": "judge",
      "stem": "为了保证电气作业的安全性，新入厂的工作人员只有接受工厂、车间等部门的两级安全教育，才能从事电气作业。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "新入厂人员从事电气作业，需接受工厂、车间、班组三级安全教育，而非两级，故说法错误。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法规",
      "trap_tags": [],
      "highlight_terms": [
        "只"
      ]
    },
    {
      "id": 933,
      "sourceId": "243405",
      "type": "judge",
      "stem": "县级以上地方人民政府应当按照国家有关规定，对在生产安全事故应急救援中伤亡的人员及时给予救治和抚恤;符合烈士评定条件的，按照国家有关规定评定为烈士。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "国家规定县级以上地方政府要对救援伤亡人员救治抚恤，符合条件评定烈士，题干表述与规定相符。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法规",
      "trap_tags": [],
      "highlight_terms": [
        "县级以上地方",
        "人民政府应当"
      ]
    },
    {
      "id": 980,
      "sourceId": "243452",
      "type": "judge",
      "stem": "巡视检查时应思想集中，一丝不苟，只重点查有事故隐患的设备。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "巡视检查应全面细致，不能仅查有事故隐患设备，需对所有设备都检查，确保无遗漏潜在问题。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法规",
      "trap_tags": [],
      "highlight_terms": [
        "事故隐患",
        "只"
      ]
    },
    {
      "id": 1015,
      "sourceId": "243487",
      "type": "judge",
      "stem": "依据《生产安全事故报告和调查处理条例》，事故报告应当及时、准确、完整，任何单位和个人对事故不得迟报、漏报、谎报或者瞒报。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《生产安全事故报告和调查处理条例》明确要求事故报告要及时、准确、完整，禁止迟报、漏报、谎报或瞒报。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法规",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不得"
      ]
    },
    {
      "id": 1017,
      "sourceId": "243489",
      "type": "judge",
      "stem": "依据《生产安全事故报告和调查处理条例》，事故发生后，有关单位和人员应当妥善保护事故现场以及相关信息，任何单位和个人不得破坏事故现场、毁灭相关证据。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《生产安全事故报告和调查处理条例》明确规定，有关单位和人员应保护现场及信息，不得破坏毁灭证据。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法规",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不得",
        "后"
      ]
    },
    {
      "id": 431,
      "sourceId": "242903",
      "type": "single",
      "stem": "订立劳动合同，应当遵循合法、公平、平等、自愿、（）、诚实信用的原则。",
      "images": [],
      "options": [
        "良性互助",
        "法律为先",
        "协商一致"
      ],
      "answer": 2,
      "explanation": "订立劳动合同需遵循多原则，“协商一致”指双方就合同条款充分沟通达成共识，符合订立合同基本要求。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法规",
      "trap_tags": [],
      "highlight_terms": [
        "订立劳动合同",
        "应当遵循合法"
      ]
    },
    {
      "id": 1018,
      "sourceId": "243490",
      "type": "single",
      "stem": "依据《生产安全事故应急条例》，参加生产安全事故现场应急救援的单位和个人应当服从（）的统一指挥。",
      "images": [],
      "options": [
        "当地政府",
        "现场指挥部",
        "企业主要负责人"
      ],
      "answer": 1,
      "explanation": "《生产安全事故应急条例》规定，现场应急救援情况复杂，现场指挥部能统筹协调，故参救单位和个人应服从其统一指挥。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法规",
      "trap_tags": [],
      "highlight_terms": [
        "生产安全事故",
        "参加生产安全"
      ]
    },
    {
      "id": 1019,
      "sourceId": "243491",
      "type": "single",
      "stem": "依据《生产安全事故应急条例》，生产安全事故的威胁和危害得到控制或者消除后，有关人民政府应当决定（）执行依照本条例和有关法律、法规采取的全部或者部分应急救援措施。",
      "images": [],
      "options": [
        "暂停",
        "停止",
        "继续"
      ],
      "answer": 1,
      "explanation": "威胁和危害消除，应急救援目的达成，继续措施无必要，所以有关政府应决定停止执行。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "安全生产法规",
      "trap_tags": [],
      "highlight_terms": [
        "后"
      ]
    },
    {
      "id": 13,
      "sourceId": "242485",
      "type": "judge",
      "stem": "《工伤保险条例》规定，用人单位应当将参加工伤保险的有关情况在本单位内公示。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《工伤保险条例》要求用人单位保障职工知情权，将参加工伤保险情况在本单位公示，利于职工监督。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [],
      "highlight_terms": [
        "工伤保险"
      ]
    },
    {
      "id": 723,
      "sourceId": "243195",
      "type": "judge",
      "stem": "某企业职工工作日午休时饮酒，因醉酒导致下午上班期间在车间发生事故并受到伤害，依据《工伤保险条例》，该情形不得认定为工伤。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《工伤保险条例》规定，职工因醉酒导致事故伤害不得认定为工伤，该职工午休饮酒醉酒上班出事故，符合此情形，故不得认定。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "工伤保险",
        "不得"
      ]
    },
    {
      "id": 1286,
      "sourceId": "243758",
      "type": "judge",
      "stem": "职工发生工伤事故后，用人单位未在《工伤保险条例》规定的时限内提交工伤认定申请的，在此期间发生符合规定的工伤待遇等有关费用由用人单位负担。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《工伤保险条例》明确，单位未在规定时限提交工伤认定申请，此期间符合规定的工伤待遇等费用由单位负担。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [],
      "highlight_terms": [
        "工伤保险",
        "后"
      ]
    },
    {
      "id": 1010,
      "sourceId": "243482",
      "type": "single",
      "stem": "依据《工伤保险条例》，以下情形可以认定为工伤的是（）。",
      "images": [],
      "options": [
        "以上两种情形都是",
        "职工原在军队服役，因战、因公负伤致残，已取得革命伤残军人证，到用人单位后旧伤复发的",
        "在上下班途中，受到非本人主要责任的交通事故或者城市轨道交通、客运轮渡、火车事故伤害的"
      ],
      "answer": 0,
      "explanation": "B选项旧伤复发、C选项上下班非本人主责交通等事故伤害，都符合《工伤保险条例》认定工伤情形，故A正确",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [],
      "highlight_terms": [
        "工伤保险",
        "可以"
      ]
    },
    {
      "id": 1011,
      "sourceId": "243483",
      "type": "single",
      "stem": "依据《工伤保险条例》，以下情形视同为工伤的是（）。",
      "images": [],
      "options": [
        "工作时间前后在工作场所内，从事与工作有关的预备性或者收尾性工作受到事故伤害的",
        "因工外出期间，由于工作原因受到伤害或者发生事故下落不明的",
        "以上两种情形都是"
      ],
      "answer": 2,
      "explanation": "《工伤保险条例》规定，工作前后预备收尾工作受伤害、因工外出工作受伤害或下落不明，这两种情形都可视同为工伤。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [],
      "highlight_terms": [
        "工伤保险"
      ]
    },
    {
      "id": 1012,
      "sourceId": "243484",
      "type": "single",
      "stem": "依据《工伤保险条例》，在工伤认定申请过程中，职工或者其直系亲属认为是工伤，用人单位不认为是工伤的，由（）承担举证责任。",
      "images": [],
      "options": [
        "职工或其直系亲属",
        "劳动保障部门",
        "用人单位"
      ],
      "answer": 2,
      "explanation": "《工伤保险条例》规定，这种情况下用人单位掌握更多证据，让其举证可保障职工权益、促使用人单位规范管理。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [],
      "highlight_terms": [
        "工伤保险"
      ]
    },
    {
      "id": 1014,
      "sourceId": "243486",
      "type": "single",
      "stem": "依据《工伤保险条例》，职工因工作遭受事故伤害或者患职业病需要暂停工作接受工伤医疗的，在停工留薪期内，原工资福利待遇不变，由（）按月支付。",
      "images": [],
      "options": [
        "工伤保险基金",
        "用人单位",
        "劳动保障部门"
      ],
      "answer": 1,
      "explanation": "《工伤保险条例》规定，停工留薪期职工原工资福利不变，此期间由用人单位保障职工待遇，故费用由其按月支付。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [],
      "highlight_terms": [
        "工伤保险",
        "职业病"
      ]
    },
    {
      "id": 811,
      "sourceId": "243283",
      "type": "judge",
      "stem": "生产经营单位不得因从业人员对本单位安全生产工作提出批评、检举、控告或者拒绝违章指挥、强令冒险作业而降低其工资、福利等待遇或者解除与其订立的劳动合同。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "法律规定保障从业人员安全相关权利，单位若因上述行为降低待遇或解约违法，所以此表述正确。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "刑事责任",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不得"
      ]
    },
    {
      "id": 812,
      "sourceId": "243284",
      "type": "judge",
      "stem": "生产经营单位的安全生产管理机构以及安全生产管理人员有权制止和纠正违章指挥、强令冒险作业、违反操作规程的行为。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "安全生产管理机构及人员职责含监督管理，制止纠正违章指挥等行为是保障安全必要举措，所以表述正确。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "刑事责任",
      "trap_tags": [],
      "highlight_terms": [
        "生产经营单位",
        "的安全生产管"
      ]
    },
    {
      "id": 826,
      "sourceId": "243298",
      "type": "judge",
      "stem": "生产经营单位应当在有较大危险因素的生产经营场所和有关设施、设备上，设置明显的安全警示标志。同时必须对安全设备进行经常性维护、保养，并定期检测，保证正常运转。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "法规要求生产经营单位在危险处设警示标志，且对安全设备常维护保养、定期检测，确保正常运转，所以表述正确。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "必须",
        "同时"
      ]
    },
    {
      "id": 206,
      "sourceId": "242678",
      "type": "single",
      "stem": "存在硫化氢、一氧化碳等中毒风险的有限空间作业的工贸企业存在（）可判定为重大事故隐患。",
      "images": [],
      "options": [
        "对有限空间进行辨识、建立安全管理台账，并且设置明显的安全警示标志的",
        "执行\"先通风、再检测、后作业\"要求的",
        "有限空间作业现场未设置监护人员的"
      ],
      "answer": 2,
      "explanation": "有限空间含毒作业风险高，现场无监护人员，难以及时应对突发中毒等状况，易致严重后果，属重大隐患。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "water",
      "subgroup": "政策法规与权责常识",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [],
      "highlight_terms": [
        "事故隐患",
        "重大事故隐患"
      ]
    },
    {
      "id": 34,
      "sourceId": "242506",
      "type": "judge",
      "stem": "Ⅱ类设备和Ⅲ类设备都要采取接地或接零措施。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "Ⅱ类设备依靠双重绝缘等防护，无需接地或接零；Ⅲ类设备采用安全特低电压，也不用接地或接零，故该说法错。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "类设备都要采",
        "取接地或接零"
      ]
    },
    {
      "id": 106,
      "sourceId": "242578",
      "type": "judge",
      "stem": "变、配电所是电力网中的线路连接点，是用以变换电压、交换功率和汇集、分配电能的设施。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "变、配电所功能就是变换电压、交换功率，还能汇集、分配电能，它是电力网线路连接点，表述正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "配电所是电力",
        "网中的线路连"
      ]
    },
    {
      "id": 179,
      "sourceId": "242651",
      "type": "judge",
      "stem": "城镇的高压配电线路和低压配电线路宜同杆架设，且应是同一回电源。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "城镇高压与低压配电线路不宜同杆架设，因存在安全隐患等问题，即便同杆也不一定是同一回电源。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "同一"
      ]
    },
    {
      "id": 208,
      "sourceId": "242680",
      "type": "judge",
      "stem": "大小不随时间变化的电流称为直流电流。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "直流电流分恒定直流和脉动直流，恒定直流大小方向都不变，脉动直流大小可变，所以此说法错。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "大小不随时间",
        "变化的电流称"
      ]
    },
    {
      "id": 220,
      "sourceId": "242692",
      "type": "judge",
      "stem": "单线制的零线截面，应与相线截面相同。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "单线制中只有一根相线和一根零线，零线需承载与相线相同电流，为保障安全和性能，其截面应与相线相同。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "单线制的零线",
        "应与相线截面"
      ]
    },
    {
      "id": 232,
      "sourceId": "242704",
      "type": "judge",
      "stem": "弹簧储能操作机构的缺点之一是安装调试困难。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "弹簧储能操作机构内部结构复杂，零部件多，精确安装与调试需专业技能和经验，故而安装调试困难。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "弹簧储能操作",
        "机构的缺点之"
      ]
    },
    {
      "id": 266,
      "sourceId": "242738",
      "type": "judge",
      "stem": "当两个物体相互靠近时，同性带电物体互相吸引，异性带电物体相互排斥。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "实际情况是同性带电物体相互排斥，异性带电物体相互吸引，题干说法与事实相反，所以错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "当两个物体相",
        "同性带电物体"
      ]
    },
    {
      "id": 285,
      "sourceId": "242757",
      "type": "judge",
      "stem": "当有异物进入眼内，应及时用手揉眼，把异物揉出来。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "用手揉眼可能使异物划伤角膜或嵌入更深，还会带入细菌，损伤眼睛，有异物入眼不应揉，应正确处理。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "当有异物进入",
        "应及时用手揉"
      ]
    },
    {
      "id": 318,
      "sourceId": "242790",
      "type": "judge",
      "stem": "电工作业人员必须遵守有关安全法规，规程和制度。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电工作业涉及人身与设备安全，有关安全法规、规程和制度是保障，电工作业人员必须遵守。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "必须"
      ]
    },
    {
      "id": 343,
      "sourceId": "242815",
      "type": "judge",
      "stem": "电力系统频率自动调节属于自动调节装置。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电力系统频率自动调节可根据系统频率变化自动调整，能维持频率稳定，符合自动调节装置特征，故说法正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "电力系统频率",
        "自动调节属于"
      ]
    },
    {
      "id": 344,
      "sourceId": "242816",
      "type": "judge",
      "stem": "电力系统在运行中，相与相之间或相与地(或中性线)之间发生短路时流过的电流，其值可远远大于额定电流，并取决于短路点距电源的电气距离。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "短路时电流远超额定电流，其大小受短路点与电源电气距离影响，因距离决定短路回路阻抗大小。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "短路"
      ]
    },
    {
      "id": 384,
      "sourceId": "242856",
      "type": "judge",
      "stem": "电流通过人体，对人的危害程度与通过人体的途径有密切关系。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电流通过人体不同途径，触及重要器官概率不同，对心脏等影响差异大，危害程度自然与途径密切相关。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "电流通过人体",
        "对人的危害程"
      ]
    },
    {
      "id": 388,
      "sourceId": "242860",
      "type": "judge",
      "stem": "电路短路状态是指电流不能构成通路状态。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "短路是电流不经过用电器直接构成回路，并非电流不能构成通路，故该说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "短路",
        "不能"
      ]
    },
    {
      "id": 389,
      "sourceId": "242861",
      "type": "judge",
      "stem": "电路发生短路时，电路中的电流将比通路时大很多倍。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "短路时电阻极小，据欧姆定律I=U/R，电压不变电阻变小，电流会大幅增大，比通路时大很多倍。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "短路"
      ]
    },
    {
      "id": 390,
      "sourceId": "242862",
      "type": "judge",
      "stem": "电路是由电气设备和电器元件按一定方式组成的，是电流的流通路径。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电路的确是由电气设备和电器元件按一定方式组成，能为电流提供流通路径，此表述符合电路定义。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "电路是由电气",
        "设备和电器元"
      ]
    },
    {
      "id": 395,
      "sourceId": "242867",
      "type": "judge",
      "stem": "电能质量降低到不能允许的程度，不属于电力系统的事故。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电能质量降低到不能允许程度会影响电力设备正常运行及用户用电安全，属于电力系统事故范畴。",
      "orig_cat": "其他",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "不能"
      ]
    },
    {
      "id": 409,
      "sourceId": "242881",
      "type": "judge",
      "stem": "电网按其在电力系统中的作用不同，分为输电网和配电网。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电网按作用不同可明确分为输电网和配电网，输电网传输电能，配电网分配电能，此说法符合定义。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "不同"
      ]
    },
    {
      "id": 428,
      "sourceId": "242900",
      "type": "judge",
      "stem": "电源是将其他形式的能量转换为电能的装置。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电源工作时，能把化学能、机械能等其他形式能量转化为电能，如电池、发电机，故“电源将其他能转电能”表述正确。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "电源是将其他",
        "形式的能量转"
      ]
    },
    {
      "id": 434,
      "sourceId": "242906",
      "type": "judge",
      "stem": "短路的常见原因之一是绝缘强度不够而被工作电压击穿。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电气设备绝缘材料长期受环境等因素影响，强度下降，工作电压就可能击穿绝缘，造成短路，此为常见短路原因。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "短路"
      ]
    },
    {
      "id": 436,
      "sourceId": "242908",
      "type": "judge",
      "stem": "短路的常见原因之一是设备本身设计安装和运行维护不良。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "设备设计不合理、安装有误或维护不佳，会使电气绝缘受损等，易引发短路故障，所以此说法正确。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "短路"
      ]
    },
    {
      "id": 437,
      "sourceId": "242909",
      "type": "judge",
      "stem": "短路的常见原因之一是设备长期运行，绝缘自然老化。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "设备长期运行，绝缘材料受温度、湿度等影响自然老化，绝缘性能下降，易造成短路，故该说法正确。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "短路"
      ]
    },
    {
      "id": 467,
      "sourceId": "242939",
      "type": "judge",
      "stem": "对三类负荷供电要求，一般不考虑特殊要求。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "三类负荷重要性低，对供电连续性要求不高，一般无需特殊供电要求，故说法正确。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 469,
      "sourceId": "242941",
      "type": "judge",
      "stem": "对一类负荷的供电要求，应由两个独立电源供电，当一个电源发生故障时，另一个电源不应同时受到损坏。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "一类负荷重要性高，需保障供电连续性，两个独立电源可避免单一故障致停电，一个故障时另一应正常。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不应",
        "同时"
      ]
    },
    {
      "id": 482,
      "sourceId": "242954",
      "type": "judge",
      "stem": "对于在易燃、易爆、易灼烧及有静电发生的场所作业的工作人员，不可以发放和使用化纤防护用品。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "化纤防护用品易产生静电，在易燃、易爆、易灼烧及有静电场所，静电可能引发危险，所以不能发放使用。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "可以",
        "不可"
      ]
    },
    {
      "id": 487,
      "sourceId": "242959",
      "type": "judge",
      "stem": "多用螺钉旋具的规格是以它的全长(手柄加旋杆)表示。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "多用螺钉旋具规格通常以全长（手柄加旋杆）衡量，这是行业通用表示方式，所以该说法正确。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "多用螺钉旋具",
        "的规格是以它"
      ]
    },
    {
      "id": 599,
      "sourceId": "243071",
      "type": "judge",
      "stem": "过负荷、频率降低、单相断线均属于电气设备故障。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "过负荷、频率降低属异常运行状态，非设备故障本质损坏，单相断线才是故障，故说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "单相断线均属",
        "于电气设备故"
      ]
    },
    {
      "id": 706,
      "sourceId": "243178",
      "type": "judge",
      "stem": "利用江河所蕴藏的水力资源来发电，这种电厂称水力发电厂。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "水力发电厂就是利用江河等蕴藏的水力资源转化为电能来发电，这是其基本定义，所以描述正确。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "利用江河所蕴",
        "藏的水力资源"
      ]
    },
    {
      "id": 741,
      "sourceId": "243213",
      "type": "judge",
      "stem": "配备应急电源时，自动投入装置的动作时间能满足允许中断供电时间的系统，可选用带自动投入装置的独立于正常电源的专用馈电线路。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "自动投入装置动作时间满足允许中断供电时间，独立专用馈电线路配该装置可应急，故说法正确。",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "配备应急电源",
        "自动投入装置"
      ]
    },
    {
      "id": 781,
      "sourceId": "243253",
      "type": "judge",
      "stem": "日常电气设备的维护和保养应由设备管理人员负责。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "日常电气设备维护保养不仅是设备管理人员的事，操作人员等也需参与，是多方共同的职责。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "日常电气设备",
        "的维护和保养"
      ]
    },
    {
      "id": 796,
      "sourceId": "243268",
      "type": "judge",
      "stem": "若中断供电时可能造成人身伤亡情况，则称为二类负荷。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "中断供电造成人身伤亡属一类负荷，二类负荷是中断供电会造成较大经济损失等，并非造成人身伤亡。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "若中断供电时",
        "可能造成人身"
      ]
    },
    {
      "id": 852,
      "sourceId": "243324",
      "type": "judge",
      "stem": "视在功率S常用来表征设备的额定容量，并标在铭牌上。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "视在功率S综合反映设备电压与电流能力，能体现其供电容量，常作为额定容量标于设备铭牌。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "常用来表征设",
        "备的额定容量"
      ]
    },
    {
      "id": 902,
      "sourceId": "243374",
      "type": "judge",
      "stem": "为加强防盗工作，企业可以对人员密集场所的窗户加设封闭式防盗窗。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "人员密集场所加封闭式防盗窗，遇火灾等紧急情况会阻碍逃生和救援，不利于人员疏散，所以做法错误。",
      "orig_cat": "电器与设备",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 925,
      "sourceId": "243397",
      "type": "judge",
      "stem": "系统最高工作电压对电气设备和电力系统安全运行危害极大。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "系统最高工作电压是正常运行参数，在设备耐受范围内，一般无危害，异常过电压才危害安全运行。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "系统最高工作",
        "电压对电气设"
      ]
    },
    {
      "id": 941,
      "sourceId": "243413",
      "type": "judge",
      "stem": "线路维护是一种较小规模的检修项目，一般是处理和解决一些直接影响线路安全运行的设备缺陷。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "线路维护旨在保障线路安全运行，规模较小，主要就是处理解决影响线路安全的设备缺陷，表述正确。",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 945,
      "sourceId": "243417",
      "type": "judge",
      "stem": "线路装设自动重合装置后，对提高供电可靠性起很大作用。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "线路故障多为瞬时性，自动重合装置可在故障消除后快速重合恢复供电，减少停电时间，故而能大幅提高供电可靠性。",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "后"
      ]
    },
    {
      "id": 989,
      "sourceId": "243461",
      "type": "judge",
      "stem": "液压操作机构的优点之一是动作速度不受温度影响。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "液压操作机构动作速度会受温度影响，温度变化使液压油黏度改变，影响油流动特性，进而影响动作速度。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "液压操作机构",
        "的优点之一是"
      ]
    },
    {
      "id": 1056,
      "sourceId": "243528",
      "type": "judge",
      "stem": "移动电气设备的电源一般采用架设或穿钢管保护的方式。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "移动电气设备电源采用架设或穿钢管保护，可防外力破坏、环境影响，保障用电安全与设备正常运行。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 1073,
      "sourceId": "243545",
      "type": "judge",
      "stem": "以消弧的观点来看，全补偿应为最佳，但实际上并不采用这种补偿方式。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "全补偿会使系统发生串联谐振，引发过电压，威胁设备安全，所以从实际运行考虑不采用。",
      "orig_cat": "其他",
      "b1_chapter": "接地防雷与过电压",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "以消弧的观点",
        "全补偿应为最"
      ]
    },
    {
      "id": 1193,
      "sourceId": "243665",
      "type": "judge",
      "stem": "在供电要求中，对一类负荷中的特别重要负荷，除由两个独立电源供电外，还应增设应急电源，并可以将其他负荷接入应急供电系统。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "一类负荷特别重要负荷，应急电源不能接入其他负荷，要保证其独立性，防止影响应急供电，题干说可接入其他负荷错误。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 1218,
      "sourceId": "243690",
      "type": "judge",
      "stem": "在实际电路中常以大地作为公共参考点。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "大地电位恒定且为零，实际电路里选其作公共参考点，能方便统一各点电位计算与分析。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "在实际电路中",
        "常以大地作为"
      ]
    },
    {
      "id": 1229,
      "sourceId": "243701",
      "type": "judge",
      "stem": "在一个电路中，电源产生的功率和负载消耗功率以及内阻损耗的功率是平衡的。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "根据能量守恒定律，电源产生的电能一部分供负载消耗，一部分在内阻损耗，三者功率必然平衡。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "在一个电路中",
        "电源产生的功"
      ]
    },
    {
      "id": 1310,
      "sourceId": "243782",
      "type": "judge",
      "stem": "自动操作装置的作用是提高电力系统的供电可靠性和保证安全运行。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "自动操作装置能快速处理故障、恢复供电，避免事故扩大，可有效提升供电可靠性与保障系统安全运行。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "自动操作装置",
        "的作用是提高"
      ]
    },
    {
      "id": 1315,
      "sourceId": "243787",
      "type": "judge",
      "stem": "作为一名电气工作人员，对发现任何人员有违反《电业安全工作规程》，应立即制止。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电气工作危险系数高，《电业安全工作规程》是安全保障，发现违规立即制止可避免事故、保障人员安全。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "作为一名电气",
        "对发现任何人"
      ]
    },
    {
      "id": 1363,
      "sourceId": "288693",
      "type": "judge",
      "stem": "对于容易产生静电的场所，应保持地面潮湿，或者铺设导电性能较好的地板。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "对于容易产生",
        "应保持地面潮"
      ]
    },
    {
      "id": 1364,
      "sourceId": "288694",
      "type": "judge",
      "stem": "工频电流比高频电流更容易引起皮肤灼伤。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "工频电流比高",
        "频电流更容易"
      ]
    },
    {
      "id": 1392,
      "sourceId": "288722",
      "type": "judge",
      "stem": "电流分交流电流和直流电流两大类。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "电流分交流电",
        "流和直流电流"
      ]
    },
    {
      "id": 1420,
      "sourceId": "288750",
      "type": "judge",
      "stem": "用小磁针做实验，小磁针转动静止后指北的一端叫S极。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "后"
      ]
    },
    {
      "id": 91,
      "sourceId": "242563",
      "type": "single",
      "stem": "保险绳的使用应（）。",
      "images": [],
      "options": [
        "高挂低用",
        "低挂调用",
        "保证安全"
      ],
      "answer": 0,
      "explanation": "保险绳高挂低用，人下坠时实际坠落距离短、冲击力小，能有效降低危险，保障使用安全。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "保险绳的使用"
      ]
    },
    {
      "id": 181,
      "sourceId": "242653",
      "type": "single",
      "stem": "除定期巡回检查外，还应根据（）、负荷情况、自然条件及气候情况增加巡查次数。",
      "images": [],
      "options": [
        "运行情况",
        "人员情况",
        "设备情况"
      ],
      "answer": 2,
      "explanation": "设备状况会影响运行安全，不同设备状况需不同巡查频次，根据设备情况增加巡查次数可及时发现隐患保障安全。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "除定期巡回检",
        "自然条件及气"
      ]
    },
    {
      "id": 381,
      "sourceId": "242853",
      "type": "single",
      "stem": "电流强度的单位为（）。",
      "images": [],
      "options": [
        "安培",
        "欧姆",
        "库仑"
      ],
      "answer": 0,
      "explanation": "安培是国际单位制中表示电流强度的基本单位，欧姆是电阻单位，库仑是电荷量单位。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "电流强度的单",
        "位为"
      ]
    },
    {
      "id": 387,
      "sourceId": "242859",
      "type": "single",
      "stem": "电路处于（）状态时，电路中没有电流流过。",
      "images": [],
      "options": [
        "通路",
        "开路",
        "短路"
      ],
      "answer": 1,
      "explanation": "通路有电流正常流通，短路电流很大，而开路意味着电路断开，路径不通，所以无电流流过。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "没有"
      ]
    },
    {
      "id": 414,
      "sourceId": "242886",
      "type": "single",
      "stem": "电压保护属于按（）分类。",
      "images": [],
      "options": [
        "被保护的对象",
        "保护原理",
        "保护所起作用"
      ],
      "answer": 1,
      "explanation": "电压保护依据电压变化判断故障，基于物理量变化原理实现，故而属于按保护原理分类。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "电压保护属于",
        "分类"
      ]
    },
    {
      "id": 585,
      "sourceId": "243057",
      "type": "single",
      "stem": "供电质量指（）与供电可靠性。",
      "images": [],
      "options": [
        "电能质量",
        "电压质量",
        "电流质量"
      ],
      "answer": 0,
      "explanation": "供电质量涵盖电能质量与供电可靠性，电能质量包含电压、频率等多方面指标，能全面反映供电整体状况，故答案选电能质量。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "与供电可靠性",
        "供电质量指"
      ]
    },
    {
      "id": 606,
      "sourceId": "243078",
      "type": "single",
      "stem": "环网供电的目的是为了提高（）。",
      "images": [],
      "options": [
        "供电可靠性",
        "调度灵活性",
        "供电安全性"
      ],
      "answer": 0,
      "explanation": "环网供电在一处故障时可通过其他路径供电，减少停电范围和时间，能有效提高供电可靠性。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "环网供电的目",
        "的是为了提高"
      ]
    },
    {
      "id": 607,
      "sourceId": "243079",
      "type": "single",
      "stem": "环网供电的用电单位，如直接由供电企业的供电线路受电，必须增设（）装置。",
      "images": [],
      "options": [
        "电压监测装置",
        "电能计量装置",
        "电能质量监测装置"
      ],
      "answer": 1,
      "explanation": "环网供电单位直接从供电线路受电，需准确计量用电量以核算电费，电能计量装置可实现此功能。",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "必须"
      ]
    },
    {
      "id": 614,
      "sourceId": "243086",
      "type": "single",
      "stem": "几种线路同杆架设时，必须保证高压线路在低压线路（）。",
      "images": [],
      "options": [
        "左方",
        "右方",
        "上方"
      ],
      "answer": 2,
      "explanation": "高压线路电压高、危险性大，置于低压线路上方可避免对低压线路干扰，减少故障时对下方线路影响。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "必须"
      ]
    },
    {
      "id": 637,
      "sourceId": "243109",
      "type": "single",
      "stem": "检修工作地点，在工作人员上下铁架和梯子上应悬挂:（）。",
      "images": [],
      "options": [
        "从此上下",
        "在此工作",
        "止步，高压危险"
      ],
      "answer": 0,
      "explanation": "“从此上下”标识用于提示工作人员上下铁架和梯子的位置，检修时在这些地方悬挂能指引人员安全通行。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "安全用具与防护",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "检修工作地点",
        "在工作人员上"
      ]
    },
    {
      "id": 670,
      "sourceId": "243142",
      "type": "single",
      "stem": "静电防护的措施比较多，下面常用又行之有效的可消除设备外壳静电的方法是（）。",
      "images": [],
      "options": [
        "接地",
        "接零",
        "串接"
      ],
      "answer": 0,
      "explanation": "接地能将设备外壳静电导入大地，是常用有效消除静电手段，接零多用于防触电，串接与消除静电无关。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "静电防护的措",
        "下面常用又行"
      ]
    },
    {
      "id": 736,
      "sourceId": "243208",
      "type": "single",
      "stem": "镍是一种（）磁性物质。",
      "images": [],
      "options": [
        "反",
        "顺",
        "铁"
      ],
      "answer": 2,
      "explanation": "镍具有显著磁性，能被外磁场强烈磁化，其磁性表现符合铁磁性物质特征，所以选铁磁性。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "镍是一种",
        "磁性物质"
      ]
    },
    {
      "id": 756,
      "sourceId": "243228",
      "type": "single",
      "stem": "铅酸蓄电池是以（）为电解液，属于酸性储蓄池。",
      "images": [],
      "options": [
        "稀硫酸",
        "浓盐酸",
        "浓硫酸"
      ],
      "answer": 0,
      "explanation": "铅酸蓄电池工作需合适导电与反应环境，稀硫酸有良好导电性且能参与电极反应，浓盐酸、浓硫酸不符要求。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "铅酸蓄电池是",
        "属于酸性储蓄"
      ]
    },
    {
      "id": 807,
      "sourceId": "243279",
      "type": "single",
      "stem": "设备编号中，阿拉伯数字表示（）。",
      "images": [],
      "options": [
        "设备顺序号",
        "设备数量",
        "安装单位编号"
      ],
      "answer": 0,
      "explanation": "设备编号里阿拉伯数字常按一定顺序编排，代表设备顺序，并非数量或安装单位编号，所以其表示设备顺序号。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "阿拉伯数字表",
        "设备编号中"
      ]
    },
    {
      "id": 808,
      "sourceId": "243280",
      "type": "single",
      "stem": "设备编号中，罗马数字表示（）。",
      "images": [],
      "options": [
        "设备顺序号",
        "设备数量",
        "安装单位编号"
      ],
      "answer": 2,
      "explanation": "设备编号里，罗马数字用于区分不同安装单位，代表安装单位编号，并非设备顺序号或数量。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "罗马数字表示",
        "设备编号中"
      ]
    },
    {
      "id": 862,
      "sourceId": "243334",
      "type": "single",
      "stem": "属于电气设备不正常运行状态是（）。",
      "images": [],
      "options": [
        "系统振荡",
        "单相短路",
        "单相断线"
      ],
      "answer": 0,
      "explanation": "系统振荡时电气设备仍运行但参数波动不正常；单相短路、断线属故障非正常运行状态，故选系统振荡。",
      "orig_cat": "其他",
      "b1_chapter": "安全技术措施",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "属于电气设备",
        "不正常运行状"
      ]
    },
    {
      "id": 944,
      "sourceId": "243416",
      "type": "single",
      "stem": "线路转角即为（）。",
      "images": [],
      "options": [
        "线路转向内角",
        "线路转向内角的补角",
        "线路转向的补角"
      ],
      "answer": 1,
      "explanation": "线路转角定义是线路转向内角的补角，转向内角与线路转角之和为180°，故线路转角是线路转向内角的补角。",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "线路转角即为"
      ]
    },
    {
      "id": 1084,
      "sourceId": "243556",
      "type": "single",
      "stem": "用电负荷是用户在某一时刻对电力系统所需求的（）。",
      "images": [],
      "options": [
        "电流",
        "电压",
        "功率"
      ],
      "answer": 2,
      "explanation": "用电负荷指用户某时刻对电力系统需求，电流、电压是电路参数，功率才体现用电需求大小。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "用电负荷是用",
        "户在某一时刻"
      ]
    },
    {
      "id": 1135,
      "sourceId": "243607",
      "type": "single",
      "stem": "匝间短路保护属于按（）分类。",
      "images": [],
      "options": [
        "保护原理",
        "保护所反映的故障类型",
        "被保护的对象"
      ],
      "answer": 1,
      "explanation": "匝间短路是具体故障类型，匝间短路保护是针对该故障设的，所以按保护所反映的故障类型分类。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "短路"
      ]
    },
    {
      "id": 1185,
      "sourceId": "243657",
      "type": "single",
      "stem": "在腐蚀性较强的场所引下线应适当（）或采用其他防腐措施。",
      "images": [],
      "options": [
        "减小截面",
        "加大截面",
        "缩短长度"
      ],
      "answer": 1,
      "explanation": "腐蚀性强场所，引下线易被腐蚀，加大截面可在一定程度上弥补被腐蚀损失，保证其导电和机械性能。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "在腐蚀性较强",
        "的场所引下线"
      ]
    },
    {
      "id": 1209,
      "sourceId": "243681",
      "type": "single",
      "stem": "在三相交流电路中，常用颜色（）来表示UVW三相。",
      "images": [],
      "options": [
        "黄绿红",
        "红绿黄",
        "黄红绿"
      ],
      "answer": 0,
      "explanation": "在三相交流电路里，按规定用黄绿红分别对应表示UVW三相，这是行业标准与惯例。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "在三相交流电",
        "常用颜色"
      ]
    },
    {
      "id": 1224,
      "sourceId": "243696",
      "type": "single",
      "stem": "在狭窄场所如锅炉、金属容器、管道内作业时应使用（）工具。",
      "images": [],
      "options": [
        "Ⅰ类",
        "Ⅱ类",
        "Ⅲ类"
      ],
      "answer": 2,
      "explanation": "狭窄场所作业安全要求高，Ⅲ类工具采用安全特低电压，能降低触电风险，更适合此类环境。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "在狭窄场所如",
        "管道内作业时"
      ]
    },
    {
      "id": 1285,
      "sourceId": "243757",
      "type": "single",
      "stem": "值班人员发现任何异常现象应及时消除，不能及时消除时，除及时报告上级领导外，还应记入运行记录簿和（）。",
      "images": [],
      "options": [
        "检修记录簿",
        "缺陷记录薄",
        "事故记录薄"
      ],
      "answer": 1,
      "explanation": "异常现象不能及时消除属设备缺陷，需记入缺陷记录薄，以便后续跟踪处理，而不是检修、事故记录簿。",
      "orig_cat": "其他",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "不能"
      ]
    },
    {
      "id": 1375,
      "sourceId": "288705",
      "type": "single",
      "stem": "PE线或PEN线上除工作接地外其他接地点的再次接地称为（）接地。",
      "images": [],
      "options": [
        "间接",
        "直接",
        "重复"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "线路与敷设",
      "b1_chapter": "接地防雷与过电压",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "线上除工作接",
        "地外其他接地"
      ]
    },
    {
      "id": 1390,
      "sourceId": "288720",
      "type": "single",
      "stem": "电力生产的特点是（）、集中性、适用性、先行性。",
      "images": [],
      "options": [
        "同时性",
        "广泛性",
        "统一性"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "先"
      ]
    },
    {
      "id": 1412,
      "sourceId": "288742",
      "type": "single",
      "stem": "同性磁极相互（）。",
      "images": [],
      "options": [
        "吸引",
        "排斥",
        "无作用力"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "同性磁极相互"
      ]
    },
    {
      "id": 1433,
      "sourceId": "288763",
      "type": "single",
      "stem": "直接将电能送到用户的网络称为（）。",
      "images": [],
      "options": [
        "输电网",
        "配电网",
        "用户网"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气安全常识",
      "trap_tags": [],
      "highlight_terms": [
        "直接将电能送",
        "到用户的网络"
      ]
    },
    {
      "id": 254,
      "sourceId": "242726",
      "type": "judge",
      "stem": "当电气装置或设备发生火灾或引燃附近可燃物时，首先要切断电源。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "切断电源可阻止电流持续，避免火势因电气因素蔓延扩大，减少触电危险，利于安全灭火，所以先切断电源是对的。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [],
      "highlight_terms": [
        "首先"
      ]
    },
    {
      "id": 260,
      "sourceId": "242732",
      "type": "judge",
      "stem": "当发生火灾，火势蔓延时，因立即尽量大声呼喊求救。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "火灾蔓延时大声呼喊易吸入烟雾毒气致呼吸道受伤，且呼喊消耗体力，应先找安全处躲避并采取其他求救方式。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [],
      "highlight_terms": [
        "因立即尽量大",
        "当发生火灾"
      ]
    },
    {
      "id": 261,
      "sourceId": "242733",
      "type": "judge",
      "stem": "当发生火灾，火势蔓延时，应用湿毛巾或湿衣服遮掩口鼻，放低身体姿势，浅呼吸，快速、有序地向安全出口撤离。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "湿毛巾或衣服可过滤烟雾，放低姿势、浅呼吸能减少吸入有毒气体，快速有序撤离可保障安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [],
      "highlight_terms": [
        "应用湿毛巾或",
        "湿衣服遮掩口"
      ]
    },
    {
      "id": 359,
      "sourceId": "242831",
      "type": "judge",
      "stem": "电力线路或电气设备发生火灾后，应该沉着果断，设法切断电源，然后组织扑救。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电力火灾带电扑救危险大，切断电源可防止触电、降低火势蔓延风险，所以应先切断电源再扑救。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [],
      "highlight_terms": [
        "后"
      ]
    },
    {
      "id": 495,
      "sourceId": "242967",
      "type": "judge",
      "stem": "发生火灾时，基本的正确应变措施是:发出警报，疏散，在安全情况下设法扑救。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "发生火灾时，发出警报可通知他人，疏散能保障安全，安全时扑救可控制火势，此为基本正确应变措施。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [],
      "highlight_terms": [
        "正确"
      ]
    },
    {
      "id": 496,
      "sourceId": "242968",
      "type": "judge",
      "stem": "发生火灾时，如各种逃生的路线均被切断，适当的做法应当是退居室内，关闭门窗，同时可向室外发出求救信号。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "火灾逃生路线切断，退居室内关门窗能阻挡火势烟雾，向室外发求救信号利于获援，做法合理可行。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [],
      "highlight_terms": [
        "同时"
      ]
    },
    {
      "id": 497,
      "sourceId": "242969",
      "type": "judge",
      "stem": "发生火灾时若无法通过安全出口撤离，可利用建筑物阳台、避难层、缓降器、应急逃生绳等逃生，也可将被单、台布结成牢固的绳索，牢系在窗栏上，顺绳滑至安全楼层。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "火灾无法经安全出口撤离时，阳台、避难层等是有效逃生途径，用被单等结绳下滑至安全处也是可行方法。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [],
      "highlight_terms": [
        "发生火灾时若",
        "无法通过安全"
      ]
    },
    {
      "id": 498,
      "sourceId": "242970",
      "type": "judge",
      "stem": "发现初起火灾，应及时报警，并利用楼内的消防器材扑灭火源。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "初起火灾火势小易控制，及时报警可获专业救援，利用楼内消防器材扑火能避免小火成灾，保障安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [],
      "highlight_terms": [
        "发现初起火灾",
        "并利用楼内的"
      ]
    },
    {
      "id": 668,
      "sourceId": "243140",
      "type": "judge",
      "stem": "进入陌生环境作业前，要先熟悉周围的疏散通道安全出口及楼梯方位。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "进入陌生环境作业，熟悉疏散通道、安全出口及楼梯方位，能在危险时快速逃生，保障自身生命安全。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [],
      "highlight_terms": [
        "先"
      ]
    },
    {
      "id": 669,
      "sourceId": "243141",
      "type": "judge",
      "stem": "进入生产、储存易燃易爆危险品的场所，必须执行消防安全规定。禁止非法携带易燃易爆危险品进入公共场所或者乘坐公共交通工具。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "生产储存场所执行规定能防事故，禁止非法携带可保公共安全，这是保障消防安全必要举措。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "禁止",
        "必须"
      ]
    },
    {
      "id": 775,
      "sourceId": "243247",
      "type": "judge",
      "stem": "人员密集场所发生火灾，该场所的现场工作人员应当立即组织、引导在场人员进行灭火，控制火情，不得擅自疏散。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "人员密集场所火灾时，现场工作人员应立即组织、引导在场人员疏散，而非先灭火、控制火情且不得擅自疏散。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不得"
      ]
    },
    {
      "id": 776,
      "sourceId": "243248",
      "type": "judge",
      "stem": "人员密集场所发生火灾，该场所的现场工作人员应当立即组织、引导在场人员疏散。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "人员密集场所火灾危险大，现场工作人员熟悉环境，有能力和义务组织引导在场人员疏散，保障生命安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [],
      "highlight_terms": [
        "人员密集场所",
        "该场所的现场"
      ]
    },
    {
      "id": 778,
      "sourceId": "243250",
      "type": "judge",
      "stem": "任何单位、个人都应当无偿为报警提供便利，不得阻拦报警。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "报警关乎公共安全与权益维护，保障报警顺畅很重要，所以任何单位和个人应无偿提供便利且不得阻拦。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不得"
      ]
    },
    {
      "id": 780,
      "sourceId": "243252",
      "type": "judge",
      "stem": "任何人发现火灾时，都应当立即报警。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "火灾危害大，及时报警能争取救援时间、控制火势，减少损失，所以任何人发现都应立即报警。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [],
      "highlight_terms": [
        "任何人发现火",
        "都应当立即报"
      ]
    },
    {
      "id": 788,
      "sourceId": "243260",
      "type": "judge",
      "stem": "如果能够十分小心，则可以在认为安全的前提下，在具有火灾、爆炸危险的场所适当吸烟、使用明火。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "具有火灾、爆炸危险场所，即使小心也不能吸烟、使用明火，微小火星都可能引发严重事故。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 809,
      "sourceId": "243281",
      "type": "judge",
      "stem": "生产经营场所和员工宿舍应当设有符合紧急疏散要求、标志明显、保持畅通的出口、疏散通道。禁止占用、锁闭、封堵生产经营场所或者员工宿舍的出口、疏散通道。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "生产经营场所和员工宿舍设畅通出口与通道，保障紧急疏散，占用封堵会危及安全，所以禁止是必要要求。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "禁止"
      ]
    },
    {
      "id": 896,
      "sourceId": "243368",
      "type": "judge",
      "stem": "危险物品，是指易燃易爆物品、危险化学品、放射性物品等能够危及人身安全和.财产安全的物品。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "危险物品定义涵盖易燃易爆、危险化学品、放射性物品等，这类物品会危及人身和财产安全，此表述正确。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [],
      "highlight_terms": [
        "是指易燃易爆",
        "放射性物品等"
      ]
    },
    {
      "id": 1138,
      "sourceId": "243610",
      "type": "judge",
      "stem": "在安全色标中用红色表示禁止、停止或消防。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "安全色标中红色醒目，能引起警惕，国际和国内标准都规定其代表禁止、停止或消防。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "禁止"
      ]
    },
    {
      "id": 1139,
      "sourceId": "243611",
      "type": "judge",
      "stem": "在安全色标中用绿色表示安全、通过、允许、工作。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "安全色标规定里，绿色代表安全、通行、许可、正常工作状态，这是标准定义，所以此表述正确。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [],
      "highlight_terms": [
        "在安全色标中",
        "用绿色表示安"
      ]
    },
    {
      "id": 1167,
      "sourceId": "243639",
      "type": "judge",
      "stem": "在电气设备发生火灾时，只有在完全切断电源后才可灭火。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电气设备着火时，若未切断电源灭火，电流可能导至灭火者触电，还会使火势蔓延，切断电源能保障灭火安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [],
      "highlight_terms": [
        "后",
        "只"
      ]
    },
    {
      "id": 1234,
      "sourceId": "243706",
      "type": "judge",
      "stem": "在有爆炸和火灾危险场所使用手持式或移动式电动工具时，必须采用有防爆措施的电动工具。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "爆炸和火灾危险场所环境特殊，普通电动工具易引发危险，有防爆措施可降低风险，保障安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "防爆",
        "必须"
      ]
    },
    {
      "id": 1429,
      "sourceId": "288759",
      "type": "judge",
      "stem": "在一类用电负荷中，当中断供电将发生中毒、爆炸和火灾等情况的负荷，以及特别重要场所的不允许中断供电的负荷，称为特别重要的负荷。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不允许"
      ]
    },
    {
      "id": 609,
      "sourceId": "243081",
      "type": "single",
      "stem": "火场逃生的原则是（）。",
      "images": [],
      "options": [
        "救个人财物",
        "全撤离、救助结合",
        "护公共财产"
      ],
      "answer": 1,
      "explanation": "火场逃生首要保生命，全撤离可让人员脱离危险，救助结合能帮有困难者，比救财物、护财产更重要",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [],
      "highlight_terms": [
        "火场逃生的原",
        "则是"
      ]
    },
    {
      "id": 610,
      "sourceId": "243082",
      "type": "single",
      "stem": "火灾的三个基本条件包括（）、助燃物和着火源。",
      "images": [],
      "options": [
        "干燥天气",
        "温度",
        "可燃物质"
      ],
      "answer": 2,
      "explanation": "火灾形成需三个基本条件，可燃物质是燃烧基础，与助燃物、着火源共同构成燃烧必要因素。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [],
      "highlight_terms": [
        "火灾的三个基",
        "助燃物和着火"
      ]
    },
    {
      "id": 1230,
      "sourceId": "243702",
      "type": "single",
      "stem": "在易燃、易爆危险场所，电气设备应安装（）的电气设备。",
      "images": [],
      "options": [
        "安全电压",
        "密封性好",
        "防爆型"
      ],
      "answer": 2,
      "explanation": "易燃、易爆危险场所存在可燃物质，防爆型电气设备可防止电火花等引发爆炸，保障场所安全。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [],
      "highlight_terms": [
        "易爆危险场所",
        "电气设备应安"
      ]
    },
    {
      "id": 1290,
      "sourceId": "243762",
      "type": "single",
      "stem": "指令标志用（）颜色表示。",
      "images": [],
      "options": [
        "黄色",
        "红色",
        "蓝色"
      ],
      "answer": 2,
      "explanation": "安全标志中蓝色表示指令，要求人们必须遵守相关规定，所以指令标志用蓝色。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [],
      "highlight_terms": [
        "指令标志用",
        "颜色表示"
      ]
    },
    {
      "id": 149,
      "sourceId": "242621",
      "type": "judge",
      "stem": "剥线钳是用来剥削小导线头部表面绝缘层的专用工具。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "剥线钳设计目的就是针对小导线，能精准剥去头部表面绝缘层，是完成此操作的专用工具。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "剥线钳是用来",
        "剥削小导线头"
      ]
    },
    {
      "id": 328,
      "sourceId": "242800",
      "type": "judge",
      "stem": "电力电缆保护层的作用是保护电缆免受外界杂质和水分的侵入，以防止外力直接损坏电缆。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电力电缆保护层可阻挡外界杂质与水分侵入，还能在电缆受外力冲击时起到缓冲，避免电缆直接被损坏，故说法正确。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "电力电缆保护",
        "层的作用是保"
      ]
    },
    {
      "id": 331,
      "sourceId": "242803",
      "type": "judge",
      "stem": "电力电缆铠装和护套是用来保护电缆防止外力损坏的。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "铠装可抵御机械外力冲击，护套能防止环境因素侵蚀，二者都起到保护电缆、避免外力损坏作用。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "电力电缆铠装",
        "和护套是用来"
      ]
    },
    {
      "id": 333,
      "sourceId": "242805",
      "type": "judge",
      "stem": "电力电缆线路的巡视检查内容包含并联使用的电缆有无因负荷分配不均匀而导致某根电缆过热。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "并联电缆若负荷分配不均，会使某根电缆电流过大，产生更多热量致过热，故巡视需检查有无此情况。",
      "orig_cat": "电工基础",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "电力电缆线路",
        "的巡视检查内"
      ]
    },
    {
      "id": 336,
      "sourceId": "242808",
      "type": "judge",
      "stem": "电力电缆中，绝缘层是将线芯与大地以及不同相的线芯间在电气上彼此隔离。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "绝缘层的主要作用就是在电气上隔离线芯与大地、不同相的线芯，避免电流异常传导，所以该说法正确。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "不同"
      ]
    },
    {
      "id": 435,
      "sourceId": "242907",
      "type": "judge",
      "stem": "短路的常见原因之一是鸟兽跨越在裸露的相线之间或相线与接地物体之间，或者咬坏设备导线的绝缘等。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "鸟兽跨越裸露相线或接触接地物体，咬坏导线绝缘，会使电流异常流通形成短路，所以“短路常见原因包含此情况”表述正确。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "短路"
      ]
    },
    {
      "id": 516,
      "sourceId": "242988",
      "type": "judge",
      "stem": "杆塔按使用的材料可分为钢筋混凝土杆和金属杆塔。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "杆塔按材料划分，常见类型就是钢筋混凝土杆和金属杆塔，这是电力设施领域的基本分类常识。",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "杆塔按使用的",
        "材料可分为钢"
      ]
    },
    {
      "id": 518,
      "sourceId": "242990",
      "type": "judge",
      "stem": "杆塔基础是将杆塔固定于地下，以保证杆塔不发生倾斜或倒塌。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "杆塔基础作用就是把杆塔固定在地下，增强稳定性，防止其倾斜或倒塌，所以该表述正确。",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "杆塔基础是将",
        "杆塔固定于地"
      ]
    },
    {
      "id": 624,
      "sourceId": "243096",
      "type": "judge",
      "stem": "架空电力线路的接地引下线有无丢失、断股、损伤是接地装置的巡视检查内容之一。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "接地引下线对架空电力线路接地装置至关重要，丢失、断股、损伤会影响接地效果，所以是巡视检查内容。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "架空电力线路",
        "的接地引下线"
      ]
    },
    {
      "id": 684,
      "sourceId": "243156",
      "type": "judge",
      "stem": "跨越杆塔一般用于线路跨越公路、铁路、河流、山谷、电力线、通讯线等交叉跨越的地方。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "跨越杆塔作用就是应对线路跨越复杂场景，公路、铁路等交叉跨越处地形复杂，它能保障线路安全稳定，所以用于此类地方合理。",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 687,
      "sourceId": "243159",
      "type": "judge",
      "stem": "拉线的巡视检查包含拉线有无歪斜，紧固螺丝是否松动，扎线有无松、断。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "该描述不完整，拉线巡视检查还包括拉线锈蚀、断股、基础是否牢固等内容，故答案为错。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "拉线的巡视检",
        "查包含拉线有"
      ]
    },
    {
      "id": 688,
      "sourceId": "243160",
      "type": "judge",
      "stem": "拉线的巡视检查内容包含三相驰度是否平衡，有无过紧、过松现象。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "三相驰度是否平衡等检查是导线巡视内容，拉线主要检查是否断股、松弛、受力不均等，并非此项。",
      "orig_cat": "电工基础",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "拉线的巡视检",
        "查内容包含三"
      ]
    },
    {
      "id": 838,
      "sourceId": "243310",
      "type": "judge",
      "stem": "使用电气设备时，由于导线截面选择过小，当电流较大时也会因发热过大而引发火灾。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "导线截面小，电阻大，根据焦耳定律，电流大时产热多，温度过高就可能引发火灾，所以此说法正确。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "使用电气设备",
        "由于导线截面"
      ]
    },
    {
      "id": 917,
      "sourceId": "243389",
      "type": "judge",
      "stem": "位于线路首端的第一基杆塔属于终端杆，最末端一基杆塔也属于终端杆。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "线路首端和末端杆塔受单侧导线拉力，工况类似终端杆，承担单侧荷载，故首末基杆塔都属终端杆。",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "位于线路首端",
        "的第一基杆塔"
      ]
    },
    {
      "id": 967,
      "sourceId": "243439",
      "type": "judge",
      "stem": "新装电缆线路，须经过验收检查合格，并办理验收手续方可投入运行。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "新装电缆线路存在未知隐患，验收检查合格可确保其符合安全运行标准，办理手续利于规范管理，故需如此。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "新装电缆线路",
        "须经过验收检"
      ]
    },
    {
      "id": 1055,
      "sourceId": "243527",
      "type": "judge",
      "stem": "移动电气设备的电源线单相用三芯电缆，三相用四芯电缆。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "单相移动电气设备需接零或接地，用三芯电缆；三相同理且有中性线，用四芯电缆，符合安全用电要求。",
      "orig_cat": "电工基础",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "移动电气设备",
        "的电源线单相"
      ]
    },
    {
      "id": 1307,
      "sourceId": "243779",
      "type": "judge",
      "stem": "转角杆塔两侧导线拉力不在一条直线上，一般用拉线来平衡转角处的不平衡张力。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "转角杆塔两侧导线拉力方向不同有不平衡张力，拉线可产生反作用力平衡此力，所以用拉线平衡说法正确。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 326,
      "sourceId": "242798",
      "type": "single",
      "stem": "电烙铁用于（）导线接头等。",
      "images": [],
      "options": [
        "铜焊",
        "锡焊",
        "铁焊"
      ],
      "answer": 1,
      "explanation": "电烙铁温度适合，锡熔点低易熔化，能用于导线接头焊接，铜、铁焊不常用电烙铁，故选锡焊。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "电烙铁用于",
        "导线接头等"
      ]
    },
    {
      "id": 386,
      "sourceId": "242858",
      "type": "single",
      "stem": "电路处于（）状态时，电路中的电流会因为过大而造成损坏电源、烧毁导线，甚至造成火灾等严重事故。",
      "images": [],
      "options": [
        "通路",
        "断路",
        "短路"
      ],
      "answer": 2,
      "explanation": "短路时，电路电阻极小，根据欧姆定律，电压一定时电阻小电流大，会损坏电源、导线，引发火灾。",
      "orig_cat": "电工基础",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "电路中的电流",
        "会因为过大而"
      ]
    },
    {
      "id": 837,
      "sourceId": "243309",
      "type": "single",
      "stem": "使用剥线钳时应选用比导线直径（）的刃口。",
      "images": [],
      "options": [
        "相同",
        "稍大",
        "较大"
      ],
      "answer": 1,
      "explanation": "刃口稍大，既能顺利剥线，又不会损伤导线，若相同或过大，可能难剥线或剥不干净。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "使用剥线钳时",
        "应选用比导线"
      ]
    },
    {
      "id": 940,
      "sourceId": "243412",
      "type": "single",
      "stem": "线路维护是一种较小规模的检修项目，一般是（）。",
      "images": [],
      "options": [
        "处理和解决一些直接影响线路安全运行的设备缺陷",
        "线路大型检修",
        "个别杆塔更换"
      ],
      "answer": 0,
      "explanation": "线路维护规模小，旨在及时处理影响线路安全运行的设备缺陷，B属大型检修，C只是个别情况，A符合。",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 1059,
      "sourceId": "243531",
      "type": "single",
      "stem": "移动式电气设备的电源线应采用（）类型软电缆。",
      "images": [],
      "options": [
        "塑胶绝缘",
        "带有屏蔽层",
        "橡皮绝缘"
      ],
      "answer": 2,
      "explanation": "橡皮绝缘软电缆柔韧性、耐磨性、耐候性好，能适应移动设备使用环境，故移动式电气设备电源线用它。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "移动式电气设",
        "备的电源线应"
      ]
    },
    {
      "id": 1284,
      "sourceId": "243756",
      "type": "single",
      "stem": "直线杆塔一般位于线路的（）。",
      "images": [],
      "options": [
        "直线段",
        "终端处",
        "转角处"
      ],
      "answer": 0,
      "explanation": "直线杆塔主要作用是支持导线和避雷线，通常安装在直线段，终端处用终端杆塔，转角处用转角杆塔。",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 1301,
      "sourceId": "243773",
      "type": "single",
      "stem": "终端杆塔用符号（）表示。",
      "images": [],
      "options": [
        "Z",
        "D",
        "N"
      ],
      "answer": 1,
      "explanation": "在电力线路中，终端杆塔主要起承受单侧导线拉力等作用，其符号规定为D，对应选项B 。",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "终端杆塔用符",
        "表示"
      ]
    },
    {
      "id": 1436,
      "sourceId": "288766",
      "type": "single",
      "stem": "转角杆塔一般位于线路的（）。",
      "images": [],
      "options": [
        "终端处",
        "跨越处",
        "转角处"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 315,
      "sourceId": "242787",
      "type": "judge",
      "stem": "电工钳、电工刀、螺丝刀是常用电工基本工具。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电工钳用于剪切导线等，电工刀可剖削电线电缆，螺丝刀能拆卸安装螺丝，它们都是常用电工基本工具。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [],
      "highlight_terms": [
        "螺丝刀是常用",
        "电工基本工具"
      ]
    },
    {
      "id": 634,
      "sourceId": "243106",
      "type": "judge",
      "stem": "尖嘴钳头部尖细，不适用于在狭小空间操作。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "尖嘴钳头部尖细，这种特点使其更适合在狭小空间操作，并非不适用于狭小空间。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [],
      "highlight_terms": [
        "尖嘴钳头部尖",
        "不适用于在狭"
      ]
    },
    {
      "id": 718,
      "sourceId": "243190",
      "type": "judge",
      "stem": "漏电保护器跳闸，应查明原因并消除漏电缺陷，严禁跨越漏电保护器继续工作。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "漏电保护器跳闸是因有漏电隐患，查明消除缺陷可保障安全，跨越使用会让隐患持续，所以应如此做。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "继电保护与二次回路",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "严禁"
      ]
    },
    {
      "id": 719,
      "sourceId": "243191",
      "type": "judge",
      "stem": "螺丝刀使用时要自然拿直，使刀头紧贴螺丝头缺口。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "螺丝刀自然拿直、刀头紧贴螺丝头缺口，能保证力有效传递，避免滑丝，利于顺利拧动螺丝，所以表述正确。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [],
      "highlight_terms": [
        "螺丝刀使用时",
        "使刀头紧贴螺"
      ]
    },
    {
      "id": 828,
      "sourceId": "243300",
      "type": "judge",
      "stem": "剩余电流保护器的额定动作电流是指能使剩余电流保护器动作的最大电流。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "额定动作电流是能使保护器可靠动作的最小电流，并非最大电流，所以该说法错误。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [],
      "highlight_terms": [
        "剩余电流保护",
        "器的额定动作"
      ]
    },
    {
      "id": 829,
      "sourceId": "243301",
      "type": "judge",
      "stem": "剩余电流保护器的选择，必须考虑用电设备和电路正常泄漏电流的影响。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "用电设备和电路正常泄漏电流会影响剩余电流保护器动作，选择时考虑其影响，可确保保护器准确工作、保障用电安全。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "必须"
      ]
    },
    {
      "id": 845,
      "sourceId": "243317",
      "type": "judge",
      "stem": "使用手持式电动工具应当检查电源开关是否失灵、是否破损、是否牢固、接线是否松动。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "使用手持式电动工具前，检查电源开关状态及接线情况很重要，能及时发现隐患，保障操作安全。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [],
      "highlight_terms": [
        "使用手持式电",
        "动工具应当检"
      ]
    },
    {
      "id": 859,
      "sourceId": "243331",
      "type": "judge",
      "stem": "手持式电动工具接线可以随意加长。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "随意加长手持式电动工具接线会使电阻增大、电压降增加，易发热引发安全隐患，所以不能随意加长。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "随意",
        "可以"
      ]
    },
    {
      "id": 1002,
      "sourceId": "243474",
      "type": "judge",
      "stem": "一号电工刀比二号电工刀的刀柄长度短。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "一号电工刀比二号电工刀大，其刀柄长度更长，并非一号刀柄比二号短，所以“一号电工刀比二号电工刀的刀柄长度短”表述错误。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [],
      "highlight_terms": [
        "一号电工刀比",
        "二号电工刀的"
      ]
    },
    {
      "id": 1060,
      "sourceId": "243532",
      "type": "judge",
      "stem": "移动式电气设备的性能与现场使用条件无关。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "现场使用条件如环境湿度、温度、是否有腐蚀性物质等，会影响移动式电气设备性能，故说法错误。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [],
      "highlight_terms": [
        "移动式电气设",
        "备的性能与现"
      ]
    },
    {
      "id": 1221,
      "sourceId": "243693",
      "type": "judge",
      "stem": "在特殊环境如湿热、雨雪以及存在爆炸性或腐蚀性气体的场所，使用的移动式电气设备必须符合相应防护等级的安全技术要求。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "特殊环境有不同安全风险，移动式电气设备符合相应防护等级要求，可避免危险，保障使用安全，所以该说法正确。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "必须"
      ]
    },
    {
      "id": 1223,
      "sourceId": "243695",
      "type": "judge",
      "stem": "在狭窄场所(如锅炉、金属容器内等)使用Ⅰ类工具时，必须装设漏电保护器。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "在狭窄场所用Ⅰ类工具，除装漏电保护器，还需设专人监护等，仅说装漏电保护器不全面。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "必须"
      ]
    },
    {
      "id": 37,
      "sourceId": "242509",
      "type": "single",
      "stem": "Ⅱ类移动式电气设备和Ⅲ类移动式电气设备修理后（）原设计确定的安全技术标准。",
      "images": [],
      "options": [
        "可以降低",
        "不得降低",
        "可以稍微降低"
      ],
      "answer": 1,
      "explanation": "Ⅱ、Ⅲ类移动式电气设备修理后若降低原安全技术标准，会增加安全风险，为保障安全，不得降低。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [],
      "highlight_terms": [
        "后"
      ]
    },
    {
      "id": 1225,
      "sourceId": "243697",
      "type": "single",
      "stem": "在选择漏电保护装置的灵敏度时，要避免由于正常（）引起的不必要的动作而影响正常供电。",
      "images": [],
      "options": [
        "泄漏电流",
        "泄漏电压",
        "泄漏功率"
      ],
      "answer": 0,
      "explanation": "漏电保护装置灵敏度选择需防不必要动作，正常泄漏电流会影响供电，选灵敏度时要避免其致装置误动作。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "继电保护与二次回路",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不必"
      ]
    },
    {
      "id": 1228,
      "sourceId": "243700",
      "type": "single",
      "stem": "在一般场所，为保证使用安全，应选用（）电动工具。",
      "images": [],
      "options": [
        "Ⅱ类",
        "Ⅰ类",
        "Ⅰ类或Ⅱ类"
      ],
      "answer": 0,
      "explanation": "Ⅱ类电动工具具有双重绝缘或加强绝缘，安全性高，一般场所用能保障使用安全，而Ⅰ类安全性稍弱。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 154,
      "sourceId": "242626",
      "type": "judge",
      "stem": "不准使用泡沫灭火器对有电的设备进行灭火。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "泡沫灭火器喷出的泡沫含水导电，用于灭带电设备火易导致触电和短路，所以不准用其灭带电设备火。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气灭火",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "泡沫灭火器",
        "不准"
      ]
    },
    {
      "id": 252,
      "sourceId": "242724",
      "type": "judge",
      "stem": "当电气设备发生火灾时，首先应迅速切断电源。在无法切断电源的情况下，应迅速选择干粉、二氧化碳等不导电的灭火器材进行灭火。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电气火灾带电灭火危险大，先切断电源可防触电，无法切断时用不导电灭火器材能安全有效灭火。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气灭火",
      "trap_tags": [],
      "highlight_terms": [
        "二氧化碳",
        "首先"
      ]
    },
    {
      "id": 441,
      "sourceId": "242913",
      "type": "judge",
      "stem": "断电灭火紧急切断带电线路导线时，剪断的位置应选择在电源方向的支持物附近。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "在电源方向支持物附近剪断，可避免导线掉落造成短路或触电，便于控制故障范围，保障灭火操作安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气灭火",
      "trap_tags": [],
      "highlight_terms": [
        "断电灭火紧急",
        "切断带电线路"
      ]
    },
    {
      "id": 753,
      "sourceId": "243225",
      "type": "judge",
      "stem": "扑救电气火灾，首先应做的是切断电源。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电气火灾时带电灭火危险大，切断电源可避免触电和火势蔓延扩大，是扑救电气火灾首要措施。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气灭火",
      "trap_tags": [],
      "highlight_terms": [
        "首先"
      ]
    },
    {
      "id": 843,
      "sourceId": "243315",
      "type": "judge",
      "stem": "使用灭火器扑灭初起火灾时要对准火焰的中部喷射。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "使用灭火器扑灭初起火灾应对准火焰根部喷射，才能有效灭火，对准中部无法直击火源，难以快速灭火。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气灭火",
      "trap_tags": [],
      "highlight_terms": [
        "使用灭火器扑",
        "灭初起火灾时"
      ]
    },
    {
      "id": 1105,
      "sourceId": "243577",
      "type": "judge",
      "stem": "由于导线截面和设备选择不合理，引起发热并超过设备的长期允许温度而过热会引起电气火灾。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "导线截面与设备选择不合理，易使电流异常，发热超长期允许温度，热量积聚就会引发电气火灾。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气灭火",
      "trap_tags": [],
      "highlight_terms": [
        "由于导线截面",
        "和设备选择不"
      ]
    },
    {
      "id": 246,
      "sourceId": "242718",
      "type": "single",
      "stem": "当低压电气火灾发生时，首先应做的是（）。",
      "images": [],
      "options": [
        "迅速离开现场去报告领导",
        "迅速设法切断电源",
        "迅速用干粉或者二氧化碳灭火器灭火"
      ],
      "answer": 1,
      "explanation": "切断电源可阻止电流持续，避免火势因电气因素蔓延扩大，为后续灭火及救援创造安全条件。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气灭火",
      "trap_tags": [],
      "highlight_terms": [
        "首先"
      ]
    },
    {
      "id": 399,
      "sourceId": "242871",
      "type": "single",
      "stem": "电气火灾的引发是由于危险温度的存在，其中短路、设备故障、设备非正常运行及（）都可能是引发危险温度的因素。",
      "images": [],
      "options": [
        "设备运行时间长",
        "电压正常",
        "导线截面选择不当"
      ],
      "answer": 2,
      "explanation": "导线截面选择不当会使电阻增大、电流异常，产生过多热量，与短路等一样易引发危险温度。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气灭火",
      "trap_tags": [],
      "highlight_terms": [
        "短路"
      ]
    },
    {
      "id": 853,
      "sourceId": "243325",
      "type": "single",
      "stem": "室内电气装置或设备发生火灾时应尽快（），并及时正确选用灭火器进行扑救。",
      "images": [],
      "options": [
        "控制火灾",
        "迅速灭火",
        "拉掉开关切断电源"
      ],
      "answer": 2,
      "explanation": "室内电气火灾带电扑救易触电，拉掉开关切断电源可避免触电风险，为安全有效灭火创造条件。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气灭火",
      "trap_tags": [],
      "highlight_terms": [
        "正确"
      ]
    },
    {
      "id": 1081,
      "sourceId": "243553",
      "type": "single",
      "stem": "引发电气火灾要具备的两个条件为:现场有（）和现场有引燃条件。",
      "images": [],
      "options": [
        "可燃物质",
        "湿度",
        "温度"
      ],
      "answer": 0,
      "explanation": "电气火灾发生需有能燃烧的物质与引燃条件，可燃物质是燃烧基础，湿度、温度非必要，所以选可燃物质。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电气灭火",
      "trap_tags": [],
      "highlight_terms": [
        "引发电气火灾",
        "要具备的两个"
      ]
    },
    {
      "id": 408,
      "sourceId": "242880",
      "type": "judge",
      "stem": "电容器金属外壳应有明显的接地标志。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电容器运行中可能带电，金属外壳接地可防触电，明显接地标志能确保正确接地，保障安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "电工基础",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电容器与无功",
      "trap_tags": [],
      "highlight_terms": [
        "电容器金属外",
        "壳应有明显的"
      ]
    },
    {
      "id": 484,
      "sourceId": "242956",
      "type": "judge",
      "stem": "对运行中的高压电容器巡视检查时，一般不检查高压电容器组的工作电流。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "运行中巡视检查高压电容器，工作电流是重要检查项，能反映运行状态，不检查会有安全隐患。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电容器与无功",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 542,
      "sourceId": "243014",
      "type": "judge",
      "stem": "高压电容器外壳有异形膨胀时，一般不需要将电容器立即退出运行。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "高压电容器外壳异形膨胀是内部故障表现，继续运行有爆炸等危险，应立即退出，所以该说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电容器与无功",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 970,
      "sourceId": "243442",
      "type": "judge",
      "stem": "新装电容器组投运前，应检查电容器的额定电压是否与电网电压相符。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "新装电容器组投运前，检查其额定电压与电网电压相符很关键，若不符可能影响性能甚至损坏设备。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电容器与无功",
      "trap_tags": [],
      "highlight_terms": [
        "新装电容器组",
        "应检查电容器"
      ]
    },
    {
      "id": 1254,
      "sourceId": "243726",
      "type": "judge",
      "stem": "造成高压电容器渗漏油的原因之一是保养不当，外壳严重锈蚀。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "保养不当使高压电容器外壳严重锈蚀，会破坏密封结构，导致密封性能下降，进而出现渗漏油现象。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电容器与无功",
      "trap_tags": [],
      "highlight_terms": [
        "造成高压电容",
        "器渗漏油的原"
      ]
    },
    {
      "id": 1257,
      "sourceId": "243729",
      "type": "single",
      "stem": "造成运行中的高压电容器发热的原因之一是（）。",
      "images": [],
      "options": [
        "内部发生局部放电",
        "频繁投切使电容器反复受浪涌电流影响",
        "外壳机械损伤"
      ],
      "answer": 1,
      "explanation": "频繁投切时电容器反复承受浪涌电流，会使电阻损耗增加，进而产生热量，导致运行中的高压电容器发热。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电容器与无功",
      "trap_tags": [],
      "highlight_terms": [
        "造成运行中的",
        "高压电容器发"
      ]
    },
    {
      "id": 1394,
      "sourceId": "288724",
      "type": "single",
      "stem": "对运行中的高压电容器组进行巡视检查时，应检查（）等。",
      "images": [],
      "options": [
        "电容器的外形尺寸是否合适",
        "接线桩头所用材料是否合理",
        "接线桩头接触是否良好，有无发热现象"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电容器与无功",
      "trap_tags": [],
      "highlight_terms": [
        "对运行中的高",
        "压电容器组进"
      ]
    },
    {
      "id": 396,
      "sourceId": "242868",
      "type": "judge",
      "stem": "电气安全用具都要按规定进行定期试验和检查。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电气安全用具使用中性能会变化，定期试验和检查可及时发现隐患，确保其安全性和可靠性。",
      "orig_cat": "其他",
      "b1_chapter": "安全用具与防护",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [],
      "highlight_terms": [
        "电气安全用具",
        "都要按规定进"
      ]
    },
    {
      "id": 405,
      "sourceId": "242877",
      "type": "judge",
      "stem": "电气设备有三种工作状态，即运行、备用、试验状态。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电气设备三种工作状态是运行、备用、检修，并非运行、备用、试验，题干表述与实际情况不符。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [],
      "highlight_terms": [
        "电气设备有三",
        "种工作状态"
      ]
    },
    {
      "id": 456,
      "sourceId": "242928",
      "type": "judge",
      "stem": "对安全工器具的机械绝缘性能发生疑问时，应进行试验，合格后方可使用。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "安全工器具机械绝缘性能存疑时，试验可准确判断其状态，合格使用能确保操作安全，所以需试验合格后用。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [],
      "highlight_terms": [
        "后"
      ]
    },
    {
      "id": 939,
      "sourceId": "243411",
      "type": "judge",
      "stem": "线路维护的目的是保证线路安全运行到下一个检修周期。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "线路维护可及时排查隐患、处理故障，保障线路稳定，能确保其安全运行至下一个检修周期。",
      "orig_cat": "电工基础",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [],
      "highlight_terms": [
        "线路维护的目",
        "的是保证线路"
      ]
    },
    {
      "id": 72,
      "sourceId": "242544",
      "type": "single",
      "stem": "安全用具经试验合格后，应在（）且醒目的部位粘贴合格证。",
      "images": [],
      "options": [
        "不妨碍绝缘性能",
        "铭牌的下方",
        "手柄处"
      ],
      "answer": 0,
      "explanation": "粘贴合格证不能影响安全用具绝缘性能，A选项不妨碍绝缘性能符合要求，能保证用具正常安全使用。",
      "orig_cat": "其他",
      "b1_chapter": "安全用具与防护",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [],
      "highlight_terms": [
        "后"
      ]
    },
    {
      "id": 968,
      "sourceId": "243440",
      "type": "single",
      "stem": "新装电容器投运前应按（）试验合格。",
      "images": [],
      "options": [
        "预防性试验项目",
        "交接试验项目",
        "企业自行制订的试验项目"
      ],
      "answer": 1,
      "explanation": "新装电容器投运前需经交接试验，它是设备交接时规定的全面检验，能确保其符合投运标准。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [],
      "highlight_terms": [
        "新装电容器投",
        "运前应按"
      ]
    },
    {
      "id": 1367,
      "sourceId": "288697",
      "type": "single",
      "stem": "新电缆敷设前应做交接试验，安装竣工后和投入运行前应做（）。",
      "images": [],
      "options": [
        "交流耐压试验",
        "直流耐压试验",
        "交接试验"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [],
      "highlight_terms": [
        "后"
      ]
    },
    {
      "id": 186,
      "sourceId": "242658",
      "type": "judge",
      "stem": "触电分为直接触电和间接触电。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "触电按方式分直接与间接两类，直接是触及带电体，间接是接触意外带电体，故“触电分两类”说法对。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "触电与急救",
      "trap_tags": [],
      "highlight_terms": [
        "触电"
      ]
    },
    {
      "id": 413,
      "sourceId": "242885",
      "type": "judge",
      "stem": "电线直接勾挂在刀闸上或直接插入插座内可能导致触电或电源短路造成火灾。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电线直接勾挂刀闸或插插座，接触不良易打火，还可能使火线零线相碰，引发触电和电源短路，进而造成火灾。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "触电与急救",
      "trap_tags": [],
      "highlight_terms": [
        "触电",
        "短路"
      ]
    },
    {
      "id": 501,
      "sourceId": "242973",
      "type": "judge",
      "stem": "发现有人触电后，应立即通知医院派救护车来抢救，在医生来到前，现场人员不能对触电者进行抢救，以免造成二次伤害。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "发现触电者，医生来前现场人员应及时开展心肺复苏等急救，争取黄金救援时间，等待会延误救治。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "触电与急救",
      "trap_tags": [],
      "highlight_terms": [
        "触电",
        "后",
        "不能"
      ]
    },
    {
      "id": 860,
      "sourceId": "243332",
      "type": "judge",
      "stem": "手持式电动工具其电源线易受到拖拉、磨损等使设备金属外壳带电，导致触电事故。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "手持式电动工具电源线易拖拉磨损，绝缘损坏会使金属外壳带电，人体接触就会引发触电事故，所以此说法正确。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "触电与急救",
      "trap_tags": [],
      "highlight_terms": [
        "触电"
      ]
    },
    {
      "id": 269,
      "sourceId": "242741",
      "type": "single",
      "stem": "当人体触电时，从外部来看（）的途径是最危险的。",
      "images": [],
      "options": [
        "左手到右手",
        "左手到脚",
        "右手到脚"
      ],
      "answer": 1,
      "explanation": "电流通过心脏等重要器官时更危险，左手到脚途径易使电流流经心脏等关键部位，危害更大。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "触电与急救",
      "trap_tags": [],
      "highlight_terms": [
        "触电"
      ]
    },
    {
      "id": 1359,
      "sourceId": "288689",
      "type": "single",
      "stem": "人体直接接触带电设备或线路中的一相时，电流通过人体流入大地，这种触电现象称为()触电。",
      "images": [],
      "options": [
        "单相",
        "两相",
        "三相"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "触电与急救",
      "trap_tags": [],
      "highlight_terms": [
        "触电"
      ]
    },
    {
      "id": 151,
      "sourceId": "242623",
      "type": "judge",
      "stem": "不可用万用表欧姆档直接测量微安表、检流计或电池的内阻。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "万用表欧姆档测微安表、检流计可能超量程损坏，测电池内阻时其自身电压会影响测量且可能损坏表。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电工仪表",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不可"
      ]
    },
    {
      "id": 893,
      "sourceId": "243365",
      "type": "judge",
      "stem": "万用表使用前的校表包括机械调零和欧姆调零。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "万用表使用前需确保测量准确，机械调零让指针指零位，欧姆调零使电阻测量准确，所以校表含这两项。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "万用表使用前",
        "的校表包括机"
      ]
    },
    {
      "id": 1146,
      "sourceId": "243618",
      "type": "judge",
      "stem": "在测量直流电流时，应使电流从电流表的正端流入，负端流出。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电流表有极性要求，测量直流电流时，让电流从正端流入负端流出，可保证其正常工作并准确测量电流值。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "在测量直流电",
        "应使电流从电"
      ]
    },
    {
      "id": 1282,
      "sourceId": "243754",
      "type": "judge",
      "stem": "直流电流表可以用于交流电路测量。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "直流电流表基于直流特性设计，交流电流方向大小不断变化，其无法准确响应交流信号，不能用于交流电路测量。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 1292,
      "sourceId": "243764",
      "type": "single",
      "stem": "指针式万用表一般可以测量交直流电压、（）电流和电阻。",
      "images": [],
      "options": [
        "交直流",
        "交流",
        "直流"
      ],
      "answer": 2,
      "explanation": "指针式万用表测电流时，通常直接测直流电流，交流电流需转换，所以此处指直流电流。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电工仪表",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般",
        "可以"
      ]
    },
    {
      "id": 39,
      "sourceId": "242511",
      "type": "judge",
      "stem": "Ⅲ类移动式电气设备在外壳上没有接地端子，但在内部有接地端子，自设备内引出带有保护插头的电源线。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "Ⅲ类移动式电气设备采用安全特低电压供电，外壳和内部都无接地端子，也无带保护插头电源线。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "没有"
      ]
    },
    {
      "id": 508,
      "sourceId": "242980",
      "type": "judge",
      "stem": "防雷设施的巡视检查包含各部附件是否锈蚀，接地端焊接处有无开裂、脱落。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "防雷设施巡视检查需关注各部附件状况，锈蚀、接地端焊接处开裂脱落会影响其性能，此检查内容合理。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "防雷设施的巡",
        "视检查包含各"
      ]
    },
    {
      "id": 697,
      "sourceId": "243169",
      "type": "judge",
      "stem": "雷电可通过其他带电体或直接对人体放电，使人的身体遭到巨大的伤害直至死亡。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "雷电能量巨大，能通过带电体或直接对人体放电，强大电流冲击会严重损害身体，甚至致人死亡。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "雷电可通过其",
        "他带电体或直"
      ]
    },
    {
      "id": 972,
      "sourceId": "243444",
      "type": "judge",
      "stem": "新装电容器组投运前，应检查放电电阻的阻值和容量是否符合规程要求。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "新装电容器组投运前，检查放电电阻阻值和容量符合规程要求很必要，可保障安全及正常运行。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "新装电容器组",
        "应检查放电电"
      ]
    },
    {
      "id": 1255,
      "sourceId": "243727",
      "type": "judge",
      "stem": "造成高压电容器外壳膨胀的原因之一是内部发生局部放电。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "高压电容器内部局部放电会产生气体，使内部压力增大，进而造成外壳膨胀，所以该说法正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "造成高压电容",
        "器外壳膨胀的"
      ]
    },
    {
      "id": 71,
      "sourceId": "242543",
      "type": "judge",
      "stem": "安全用具分为绝缘安全用具和一般防护安全用具。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "安全用具按性质可分为绝缘安全用具和一般防护安全用具，此分类是电气安全领域基本常识。",
      "orig_cat": "其他",
      "b1_chapter": "安全用具与防护",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "安全用具",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 587,
      "sourceId": "243059",
      "type": "judge",
      "stem": "挂登高板时，应钩口向外并且向上。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "挂登高板时钩口向外且向上，能防止登高板意外脱出，保障登高者在操作过程中的安全性。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "安全用具与防护",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "安全用具",
      "trap_tags": [],
      "highlight_terms": [
        "应钩口向外并",
        "挂登高板时"
      ]
    },
    {
      "id": 6,
      "sourceId": "242478",
      "type": "single",
      "stem": "（）是登杆作业时必备的保护用具，无论用登高板或脚扣都要用其配合使用。",
      "images": [],
      "options": [
        "安全带",
        "梯子",
        "手套"
      ],
      "answer": 0,
      "explanation": "安全带能在登杆作业时保障人员安全，无论用登高板或脚扣，都需其配合避免高空坠落危险。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "安全用具与防护",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "安全用具",
      "trap_tags": [],
      "highlight_terms": [
        "是登杆作业时",
        "必备的保护用"
      ]
    },
    {
      "id": 841,
      "sourceId": "243313",
      "type": "single",
      "stem": "使用脚扣时，应将脚掌穿入脚扣的皮带与脚扣踏板之间，再在皮带扣的扣压两侧接上一段适当长度的橡胶带，将橡胶带扣在（）。",
      "images": [],
      "options": [
        "脚掌",
        "小腿",
        "脚后跟"
      ],
      "answer": 2,
      "explanation": "在脚扣皮带扣压两侧接橡胶带，扣在脚后跟可防止脚扣滑落，保障使用脚扣登高时的稳定性与安全性。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "安全用具与防护",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "安全用具",
      "trap_tags": [],
      "highlight_terms": [
        "应将脚掌穿入",
        "脚扣的皮带与"
      ]
    },
    {
      "id": 310,
      "sourceId": "242782",
      "type": "judge",
      "stem": "电动合闸操作，必须具有交流或直流操作电源。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电动合闸靠电力驱动执行，交流或直流操作电源能为其提供动力，无电源则无法完成电动合闸操作。",
      "orig_cat": "其他",
      "b1_chapter": "电工基础",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "倒闸操作",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "必须"
      ]
    },
    {
      "id": 440,
      "sourceId": "242912",
      "type": "judge",
      "stem": "短路可造成停电状态，而且越靠近电源，停电范围越大，给国民经济造成的损失也越大。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "短路会使电路异常，靠近电源处短路时，故障影响范围广，致停电范围大，波及面广，会给国民经济带来巨大损失。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "短路"
      ]
    },
    {
      "id": 1279,
      "sourceId": "243751",
      "type": "judge",
      "stem": "正常运行时，由硅整流装置将交流电源变成直流电源，作为操作电源同时向储能电容充电。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "正常运行中，硅整流装置能把交流电源转换为直流电源，此直流电源可作操作电源，还能给储能电容充电。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "同时"
      ]
    },
    {
      "id": 771,
      "sourceId": "243243",
      "type": "judge",
      "stem": "人体电阻由体内电阻和表皮电阻组成。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "人体电阻确实由体内电阻和表皮电阻构成，体内是内部组织电阻，表皮指皮肤角质层等电阻。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "人体电阻由体",
        "内电阻和表皮"
      ]
    },
    {
      "id": 1070,
      "sourceId": "243542",
      "type": "judge",
      "stem": "以煤石油天然气等作为燃料，将化学能转换为热能，借助汽轮机等机械带动发电机发电，这种发电厂称火力发电厂。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "火力发电厂就是用煤、石油、天然气作燃料，把化学能转热能，再借汽轮机等带动发电机发电。",
      "orig_cat": "电器与设备",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "以煤石油天然",
        "气等作为燃料"
      ]
    },
    {
      "id": 586,
      "sourceId": "243058",
      "type": "single",
      "stem": "固定电源或移动式发电机供电的移动式机械设备，应与供电电源的（）有金属性的可靠连接。",
      "images": [],
      "options": [
        "外壳",
        "零线",
        "接地装置"
      ],
      "answer": 2,
      "explanation": "固定或移动设备接电源时，与接地装置金属性可靠连接可保障设备和人员安全，防漏电等事故。",
      "orig_cat": "电器与设备",
      "b1_chapter": "接地防雷与过电压",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "固定电源或移",
        "动式发电机供"
      ]
    },
    {
      "id": 101,
      "sourceId": "242573",
      "type": "judge",
      "stem": "避雷针及其接地装置不能装设在人、畜经常通行的地方。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "避雷针接地装置可能有跨步电压等危险，人、畜经常通行易接触，会危及生命安全，所以不能装在这些地方。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "避雷针",
        "不能"
      ]
    },
    {
      "id": 103,
      "sourceId": "242575",
      "type": "judge",
      "stem": "避雷针通常采用镀锌圆钢或镀锌钢管制成，一般采用圆钢，上部制成针尖形状。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "避雷针常以镀锌圆钢或镀锌钢管制，圆钢常用，为增强引雷效果，其上部会制成针尖形状。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "避雷针",
        "一般"
      ]
    },
    {
      "id": 265,
      "sourceId": "242737",
      "type": "judge",
      "stem": "当雷电侵入波前行时，如遇到前方开路，会发生行波的全反射而可能造成设备损坏。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "雷电侵入波遇开路，前行受阻能量无法传播，发生全反射使电压加倍，易造成设备损坏。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "当雷电侵入波",
        "如遇到前方开"
      ]
    },
    {
      "id": 601,
      "sourceId": "243073",
      "type": "judge",
      "stem": "合理的规章制度是保障安全生产的有效措施，工矿企业等单位有条件的应该建立适合本单位情况的安全生产规章制度。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "所有工矿企业等单位都应建立适合本单位情况的安全生产规章制度，而非有条件才建，所以该说法错误。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "合理的规章制",
        "度是保障安全"
      ]
    },
    {
      "id": 398,
      "sourceId": "242870",
      "type": "single",
      "stem": "电气工作者必须熟知本岗位的（）和施工现场的安全生产制度，不违章作业。",
      "images": [],
      "options": [
        "工作时间",
        "安全操作规程",
        "生产安排"
      ],
      "answer": 1,
      "explanation": "电气工作危险系数高，熟知安全操作规程可保障作业安全，安全生产制度也要求按规程操作，所以选此项。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "必须"
      ]
    },
    {
      "id": 777,
      "sourceId": "243249",
      "type": "judge",
      "stem": "任何单位、个人不得损坏、挪用或者擅自拆除、停用消防设施、器材，不得埋压、圈占、遮挡消火栓或者占用防火间距，不得占用、堵塞、封闭疏散通道、安全出口、消防车通道。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "消防设施等对消防安全至关重要，法律规定任何单位和个人不得有损坏、占用等危害消防安全的行为。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "安全距离",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不得"
      ]
    },
    {
      "id": 1288,
      "sourceId": "243760",
      "type": "judge",
      "stem": "只要多加小心并保持一定的间距，生产、储存、经营易燃易爆危险品的场所可以与居住场所设置在同一建筑物内。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "生产、储存、经营易燃易爆危险品场所与居住场所同建，即使小心并保持间距，仍有极大安全隐患，法规明确禁止。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "安全距离",
      "trap_tags": [],
      "highlight_terms": [
        "同一",
        "只",
        "可以"
      ]
    },
    {
      "id": 104,
      "sourceId": "242576",
      "type": "judge",
      "stem": "避雷针一般安装在支柱(电杆)上或其他构架、建筑物上，必须经引下线与接地体可靠连接。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "避雷针需将雷电引入地下，安装在支柱等上后，经引下线与接地体可靠连接才能发挥避雷作用。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "接地电阻",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "避雷针",
        "必须",
        "一般"
      ]
    },
    {
      "id": 160,
      "sourceId": "242632",
      "type": "single",
      "stem": "采用保护接地后，人体触及带电外壳时，人体电阻与接地装置的接地电阻是（）的。",
      "images": [],
      "options": [
        "串联",
        "既并联又串联",
        "并联"
      ],
      "answer": 2,
      "explanation": "人体触及带电外壳时，电流有通过人体和接地装置两条路径，人体电阻与接地电阻两端电压相同，故为并联。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "接地电阻",
      "trap_tags": [],
      "highlight_terms": [
        "接地电阻",
        "保护接地",
        "后"
      ]
    },
    {
      "id": 112,
      "sourceId": "242584",
      "type": "judge",
      "stem": "变配电设备应有完善的屏护装置。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "变配电设备运行有一定危险性，完善屏护装置可防人员误触、外物侵入，保障设备和人员安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "标示牌与遮栏",
      "trap_tags": [],
      "highlight_terms": [
        "变配电设备应",
        "有完善的屏护"
      ]
    },
    {
      "id": 481,
      "sourceId": "242953",
      "type": "single",
      "stem": "对于用电设备的电气部分，按设备的具体情况常备有电气箱、控制柜，或装于设备的壁龛内作为（）。",
      "images": [],
      "options": [
        "防护装置",
        "接地保护",
        "屏护装置"
      ],
      "answer": 2,
      "explanation": "电气箱、控制柜或装于壁龛内，能将用电设备电气部分与外界隔离，起到屏蔽和防护作用，属屏护装置。",
      "orig_cat": "其他",
      "b1_chapter": "接地防雷与过电压",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "标示牌与遮栏",
      "trap_tags": [],
      "highlight_terms": [
        "对于用电设备",
        "按设备的具体"
      ]
    },
    {
      "id": 952,
      "sourceId": "243424",
      "type": "judge",
      "stem": "相对编号的常用格式是设备编号-接线端子号。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "相对编号常用格式就是设备编号 - 接线端子号，这是电气领域标识连接关系的规范做法。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "综合考点",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "二次回路与图纸",
      "trap_tags": [],
      "highlight_terms": [
        "相对编号的常",
        "用格式是设备"
      ]
    },
    {
      "id": 162,
      "sourceId": "242634",
      "type": "judge",
      "stem": "采用环形网供电所使用的高压开关柜一般习惯上称为环网柜。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "环形网供电中，为实现相关功能而使用的高压开关柜，在行业习惯里就被称作环网柜。",
      "orig_cat": "其他",
      "b1_chapter": "高压开关设备",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 1409,
      "sourceId": "288739",
      "type": "judge",
      "stem": "如图所示，图中的隐患包括一闸多机、带电体明露等。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "其他",
      "b1_chapter": "",
      "zone": "water",
      "subgroup": "安全常识与送分题",
      "cluster_key": "看图识隐患",
      "trap_tags": [],
      "highlight_terms": [
        "图中的隐患包",
        "带电体明露等"
      ]
    },
    {
      "id": 683,
      "sourceId": "243155",
      "type": "judge",
      "stem": "跨越道路的水平拉线，对路面中心的垂直距离，不应小于4m。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "跨越道路水平拉线对路面中心垂直距离不应小于6m，而不是4m，所以该说法错误。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "安全距离与跨步电压",
      "cluster_key": "安全距离",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "4m",
        "不应"
      ]
    },
    {
      "id": 16,
      "sourceId": "242488",
      "type": "single",
      "stem": "10kV及以下与35kV线路同杆架设时，导线间的垂直距离不应小于（）。",
      "images": [],
      "options": [
        "3m",
        "4m",
        "2m"
      ],
      "answer": 2,
      "explanation": "根据相关规定，10kV及以下与35kV线路同杆架设，为保证安全，导线间垂直距离不应小于2m。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "安全距离与跨步电压",
      "cluster_key": "安全距离",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "10kV",
        "35kV",
        "不应"
      ]
    },
    {
      "id": 313,
      "sourceId": "242785",
      "type": "single",
      "stem": "电度表应垂直安装，安装时表箱底部对地面的垂直距离一般为（）m。",
      "images": [],
      "options": [
        "1.4",
        "1.6",
        "1.8"
      ],
      "answer": 2,
      "explanation": "电度表垂直安装，为便于操作与观察，表箱底部距地垂直距离规范要求一般在1.8m 。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "numbers",
      "subgroup": "安全距离与跨步电压",
      "cluster_key": "安全距离",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 909,
      "sourceId": "243381",
      "type": "single",
      "stem": "为了防止跨步电压对人造成伤害，要求防雷接地装置距离建筑物出入口、人行道最小距离不应小于（）m。",
      "images": [],
      "options": [
        "2.5",
        "3",
        "4"
      ],
      "answer": 1,
      "explanation": "防雷接地装置周围会形成跨步电压，规范规定距建筑物出入口、人行道最小距离不小于3m可降低伤害风险。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "安全距离与跨步电压",
      "cluster_key": "安全距离",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "跨步电压",
        "不应"
      ]
    },
    {
      "id": 105,
      "sourceId": "242577",
      "type": "judge",
      "stem": "避雷针在地面上的保护半径是2倍避雷针总高度。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "避雷针地面保护半径与针高、滚球半径等有关，并非简单的2倍针高，其计算需依据相关专业公式和标准。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "安全距离与跨步电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "2倍",
        "避雷针"
      ]
    },
    {
      "id": 919,
      "sourceId": "243391",
      "type": "judge",
      "stem": "屋顶上单支避雷针的保护范围可按45°保护角确定。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "屋顶上单支避雷针保护范围按滚球法确定，非45°保护角，45°法是早期粗略估算，不准确，故该说法错误。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "安全距离与跨步电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "45°",
        "避雷针"
      ]
    },
    {
      "id": 722,
      "sourceId": "243194",
      "type": "single",
      "stem": "某变电站避雷针架设高度为20m，则该避雷针在8m的高度的保护半径是（）。",
      "images": [],
      "options": [
        "14m",
        "18m",
        "12m"
      ],
      "answer": 1,
      "explanation": "根据避雷针保护半径公式，h=20m，hx=8m，计算得rx=(h - hx)P，P=1时rx=(20 - 8)×1.5 = 18m",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "安全距离与跨步电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "20m",
        "8m",
        "避雷针"
      ]
    },
    {
      "id": 1385,
      "sourceId": "288715",
      "type": "single",
      "stem": "单支避雷针的高度为h，其地面保护半径是（）。",
      "images": [],
      "options": [
        "1.8h",
        "1.5h",
        "2.0h"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "安全距离与跨步电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "避雷针"
      ]
    },
    {
      "id": 701,
      "sourceId": "243173",
      "type": "single",
      "stem": "雷季经常运行的进出线路2条时，10kV避雷器与变压器的最大电气距离是（）m。",
      "images": [],
      "options": [
        "23",
        "25",
        "20"
      ],
      "answer": 0,
      "explanation": "雷季2条进出线，10kV系统中，考虑雷电波特性等因素，经相关标准规定及计算，避雷器与变压器最大电气距离为23m。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "安全距离与跨步电压",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "10kV",
        "避雷器",
        "变压器"
      ]
    },
    {
      "id": 628,
      "sourceId": "243100",
      "type": "judge",
      "stem": "架空电力线路跨越架空弱电线路时，其交叉角对于二级弱电线路应≥45°。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "架空电力线路跨越二级弱电线路，交叉角应≥30°，而非≥45°，所以该说法错误。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "安全距离与跨步电压",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "45°"
      ]
    },
    {
      "id": 24,
      "sourceId": "242496",
      "type": "judge",
      "stem": "1焦耳表示1安培电流通过1欧姆电阻在1秒之内产生全部热量时所消耗的电能。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "根据焦耳定律\\(Q = I^{2}Rt\\)，当\\(I = 1A\\)、\\(R = 1Ω\\)、\\(t = 1s\\)时，\\(Q = 1",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "接地与绝缘电阻",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "1秒"
      ]
    },
    {
      "id": 1062,
      "sourceId": "243534",
      "type": "single",
      "stem": "已知电源电动势为24V，电源内阻为2Ω，外接负载电阻为6Ω，则电路电流为（）A。",
      "images": [],
      "options": [
        "12",
        "3",
        "4"
      ],
      "answer": 1,
      "explanation": "根据闭合电路欧姆定律，电流等于电动势除以总电阻，总电阻为内阻与负载电阻之和，即\\(24\\div(2 + 6)=3\\)",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "接地与绝缘电阻",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "24V",
        "2Ω",
        "6Ω"
      ]
    },
    {
      "id": 1063,
      "sourceId": "243535",
      "type": "single",
      "stem": "已知电源电动势为30V，电源内阻为2Ω，外接负载电阻为8Ω，则电源端电压为（）V。",
      "images": [],
      "options": [
        "24",
        "6",
        "12"
      ],
      "answer": 0,
      "explanation": "先据闭合电路欧姆定律求电流$I = E/(R + r)=30/(8 + 2)=3A$，再由$U = IR$得端电压$U = 3×8 = 24V$",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "接地与绝缘电阻",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "30V",
        "2Ω",
        "8Ω"
      ]
    },
    {
      "id": 1064,
      "sourceId": "243536",
      "type": "single",
      "stem": "已知电源内阻为1Ω，外接负载电阻为8Ω，电路电流为5A，则电源电动势为（）V。",
      "images": [],
      "options": [
        "45",
        "40",
        "5"
      ],
      "answer": 0,
      "explanation": "根据闭合电路欧姆定律，电动势等于电流乘以内阻与负载电阻之和，即5×(1 + 8)=45V",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "接地与绝缘电阻",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "1Ω",
        "8Ω",
        "5A"
      ]
    },
    {
      "id": 1065,
      "sourceId": "243537",
      "type": "single",
      "stem": "已知电源内阻为4Ω，外接负载电阻为10Ω，电路电流为5A，则电源端电压为（）V。",
      "images": [],
      "options": [
        "50",
        "70",
        "20"
      ],
      "answer": 0,
      "explanation": "根据欧姆定律，端电压等于负载电阻与电流乘积，10Ω×5A = 50V 。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "接地与绝缘电阻",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "4Ω",
        "10Ω",
        "5A"
      ]
    },
    {
      "id": 1403,
      "sourceId": "288733",
      "type": "single",
      "stem": "两个电阻值为R的等值电阻并联，其等效电阻（即总电阻）等于（）Ω。",
      "images": [],
      "options": [
        "2R",
        "0.5R",
        "R"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "接地与绝缘电阻",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "两个电阻值为",
        "的等值电阻并"
      ]
    },
    {
      "id": 1417,
      "sourceId": "288747",
      "type": "single",
      "stem": "已知电路的电流为4A，电阻为10Ω，则该电路端电压为（）V。",
      "images": [],
      "options": [
        "2.5",
        "0.4",
        "40"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "接地与绝缘电阻",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "4A",
        "10Ω"
      ]
    },
    {
      "id": 784,
      "sourceId": "243256",
      "type": "judge",
      "stem": "如果被测的接地电阻小于1Ω，应使用四端钮的接地电阻表。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "四端钮接地电阻表能消除测量导线电阻影响，被测接地电阻小于1Ω时，精度要求高，用它测量更准确。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "接地与绝缘电阻",
      "cluster_key": "接地电阻",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "1Ω",
        "接地电阻"
      ]
    },
    {
      "id": 102,
      "sourceId": "242574",
      "type": "single",
      "stem": "避雷针是常用的避雷装置，安装时，避雷针宜设独立的接地装置，如果在非高电阻率地区，其接地电阻不宜超过（）Ω。",
      "images": [],
      "options": [
        "2",
        "4",
        "10"
      ],
      "answer": 2,
      "explanation": "依据相关电气安全标准，非高电阻率地区避雷针独立接地装置接地电阻不宜超10Ω，这是保障避雷效果要求。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "接地与绝缘电阻",
      "cluster_key": "接地电阻",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "避雷针",
        "接地电阻",
        "不宜"
      ]
    },
    {
      "id": 173,
      "sourceId": "242645",
      "type": "single",
      "stem": "测量接地电阻时，电位探针应接在距接地端（）m的地方。",
      "images": [],
      "options": [
        "5",
        "20",
        "40"
      ],
      "answer": 1,
      "explanation": "测量接地电阻时，为准确测值，电位探针距接地端20m可使电位分布符合测量原理获可靠结果。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "接地与绝缘电阻",
      "cluster_key": "接地电阻",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "接地电阻"
      ]
    },
    {
      "id": 574,
      "sourceId": "243046",
      "type": "single",
      "stem": "工作接地的接地电阻一般不应超过（）Ω。",
      "images": [],
      "options": [
        "3",
        "4",
        "5"
      ],
      "answer": 1,
      "explanation": "根据电气安全标准，工作接地为保障电气设备正常运行和安全，接地电阻一般不应超过4Ω。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "接地与绝缘电阻",
      "cluster_key": "接地电阻",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "接地电阻",
        "不应",
        "一般"
      ]
    },
    {
      "id": 1155,
      "sourceId": "243627",
      "type": "single",
      "stem": "在低压供电线路保护接地和建筑物防雷接地网，需要共用时，其接地网电阻要求不大于（）Ω。",
      "images": [],
      "options": [
        "2.5",
        "1",
        "10"
      ],
      "answer": 1,
      "explanation": "低压供电保护接地与建筑物防雷接地网共用时，为满足安全要求，接地网电阻需不大于1Ω，确保有效泄流。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "接地与绝缘电阻",
      "cluster_key": "接地电阻",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "保护接地"
      ]
    },
    {
      "id": 19,
      "sourceId": "242491",
      "type": "judge",
      "stem": "10kV以下运行的阀型避雷器的绝缘电阻应每年测量一次。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "10kV 以下运行的阀型避雷器绝缘电阻测量周期不是每年一次，而是每两年测量一次，故说法错误。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "接地与绝缘电阻",
      "cluster_key": "绝缘电阻",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "10kV",
        "避雷器",
        "绝缘电阻"
      ]
    },
    {
      "id": 171,
      "sourceId": "242643",
      "type": "judge",
      "stem": "测量额定电压在500V以下的设备绝缘电阻时，可选用500V摇表来测量。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "500V摇表适用于测量额定电压500V以下设备绝缘电阻，能满足该类设备绝缘检测需求。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "numbers",
      "subgroup": "接地与绝缘电阻",
      "cluster_key": "绝缘电阻",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "500V",
        "绝缘电阻"
      ]
    },
    {
      "id": 988,
      "sourceId": "243460",
      "type": "judge",
      "stem": "摇测大容量设备吸收比是测量(60s)时的绝缘电阻与(15s)时的绝缘电阻之比。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "摇测大容量设备吸收比规定是测60s绝缘电阻值与15s绝缘电阻值之比，此为电气测量基本常识。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "接地与绝缘电阻",
      "cluster_key": "绝缘电阻",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "60s",
        "15s",
        "绝缘电阻"
      ]
    },
    {
      "id": 32,
      "sourceId": "242504",
      "type": "single",
      "stem": "Ⅰ类电动工具的绝缘电阻要求不低于（）。",
      "images": [],
      "options": [
        "1MΩ",
        "2MΩ",
        "3MΩ"
      ],
      "answer": 1,
      "explanation": "Ⅰ类电动工具绝缘需有一定保障，标准规定其绝缘电阻要求不低于2MΩ，能有效防触电保障安全。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "接地与绝缘电阻",
      "cluster_key": "绝缘电阻",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "绝缘电阻"
      ]
    },
    {
      "id": 33,
      "sourceId": "242505",
      "type": "single",
      "stem": "Ⅱ类工具的绝缘电阻要求最小为（）MΩ。",
      "images": [],
      "options": [
        "5",
        "7",
        "9"
      ],
      "answer": 1,
      "explanation": "Ⅱ类工具依靠双重绝缘或加强绝缘，电气安全要求高，标准规定其绝缘电阻最小为7MΩ。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "接地与绝缘电阻",
      "cluster_key": "绝缘电阻",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "绝缘电阻"
      ]
    },
    {
      "id": 1097,
      "sourceId": "243569",
      "type": "judge",
      "stem": "用万用表R×1kΩ欧姆档测量二极管时，红表笔接一只脚，黑表笔接另一只脚测得的电阻值约为几百欧姆，反向测量时电阻值很大，则该二极管是好的。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "万用表测二极管，正向几百欧，反向电阻大，符合二极管单向导电特性，表明其能正常工作，所以是好的。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "numbers",
      "subgroup": "接地与绝缘电阻",
      "cluster_key": "电工仪表",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "1kΩ",
        "只"
      ]
    },
    {
      "id": 289,
      "sourceId": "242761",
      "type": "single",
      "stem": "导线的电阻为4Ω，今把它均匀地拉长到原来的2倍，电阻变为（）Ω。",
      "images": [],
      "options": [
        "24",
        "16",
        "8"
      ],
      "answer": 1,
      "explanation": "导线拉长 2 倍，体积不变则横截面积减半，据电阻公式$R=\\rho\\frac{L}{S}$，$L$变为 2 倍、$S$变为$\\frac{1}{2}$，$R$变为",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "接地与绝缘电阻",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "4Ω",
        "2倍"
      ]
    },
    {
      "id": 475,
      "sourceId": "242947",
      "type": "judge",
      "stem": "对于接触职业危害因素的特种作业人员，如果上岗前未进行职业健康检查，则用人单位必须在上岗后的一个月内开展补救性措施。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "特种作业人员上岗前必须进行职业健康检查，不能上岗后补救，未检查不得安排其从事相关作业。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "特种作业复审",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "特种作业",
        "必须",
        "后"
      ]
    },
    {
      "id": 868,
      "sourceId": "243340",
      "type": "judge",
      "stem": "特种作业操作证需要复审的，应当在期满前60日内，由申请人或者申请人的用人单位向原考核发证机关或者从业所在地考核发证机关提出申请。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "依据特种作业操作证相关规定，需复审时应在期满前60日内，由申请人或单位向原或从业地考核发证机关提出申请，所以表述正确。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "特种作业复审",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "60日",
        "特种作业"
      ]
    },
    {
      "id": 1023,
      "sourceId": "243495",
      "type": "judge",
      "stem": "依据《特种作业人员安全技术培训考核管理规定》，理论考试不及格的，允许补考1次;实操考试不及格的，不得补考。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "依据规定，理论和实操考试不及格均允许补考 1 次，并非实操考试不及格不得补考，所以说法错误。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "特种作业复审",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "1次",
        "特种作业",
        "不得"
      ]
    },
    {
      "id": 1261,
      "sourceId": "243733",
      "type": "judge",
      "stem": "张某从事电工作业已12周年，到了第二轮复审换证时间。依据《特种作业人员安全技术培训考核管理规定》有关要求，张某提出延长复审申请，当地考核发证部门应当同意其申请，免予当次复审，直接发放新证。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "虽张某从事电工作业超10年，但申请延长复审需在有效期内连续从事本工种10年以上且严格遵守规定，题干未表明其符合这些条件。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "特种作业复审",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "特种作业"
      ]
    },
    {
      "id": 317,
      "sourceId": "242789",
      "type": "single",
      "stem": "电工特种作业人员复审培训时间应不少于（）学时。",
      "images": [],
      "options": [
        "4",
        "8",
        "16"
      ],
      "answer": 1,
      "explanation": "依据相关规定，电工特种作业人员复审培训要强化知识技能，规定复审培训时间不少于8学时。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "特种作业复审",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "特种作业"
      ]
    },
    {
      "id": 1022,
      "sourceId": "243494",
      "type": "single",
      "stem": "依据《特种作业人员安全技术培训考核管理规定》，离开特种作业岗位（）以上的特种作业人员，应当重新进行实际操作考试，经确认合格后方可上岗作业。",
      "images": [],
      "options": [
        "一年",
        "三年",
        "6个月"
      ],
      "answer": 2,
      "explanation": "《特种作业人员安全技术培训考核管理规定》明确，离岗6个月以上特种作业人员，需重考实操合格后上岗。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "特种作业复审",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "特种作业",
        "后"
      ]
    },
    {
      "id": 1025,
      "sourceId": "243497",
      "type": "single",
      "stem": "依据《特种作业人员安全技术培训考核管理规定》，特种作业操作证需要复审的，应当在期满前（）日内，由申请人或者申请人的用人单位向原考核发证机关或者从业所在地考核发证机关提出申请。",
      "images": [],
      "options": [
        "60",
        "30",
        "90"
      ],
      "answer": 0,
      "explanation": "《特种作业人员安全技术培训考核管理规定》明确，特种作业操作证复审应期满前60日申请，这是法规具体要求。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "特种作业复审",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "特种作业"
      ]
    },
    {
      "id": 1027,
      "sourceId": "243499",
      "type": "single",
      "stem": "依据《特种作业人员安全技术培训考核管理规定》，特种作业人员的年龄应当年满（）周岁。",
      "images": [],
      "options": [
        "18",
        "20",
        "16"
      ],
      "answer": 0,
      "explanation": "《特种作业人员安全技术培训考核管理规定》要求，特种作业需一定心智体力，年满18周岁身心更成熟，能承担作业责任。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "特种作业复审",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "特种作业"
      ]
    },
    {
      "id": 334,
      "sourceId": "242806",
      "type": "judge",
      "stem": "电力电缆线路的巡视检查有人值班的变电所，每班应检查一次，无人值班的，每月至少检查一次。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "有人值班变电所每班检查一次说法错误，应是每天至少一次；无人值班每月至少检查一次正确，故整体表述错。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "电力电缆线路",
        "的巡视检查有"
      ]
    },
    {
      "id": 513,
      "sourceId": "242985",
      "type": "judge",
      "stem": "敷设在竖井内的电缆，每三个月至少检查一次。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "敷设在竖井内电缆检查周期一般为每半年至少一次，并非每三个月至少检查一次，所以该说法错误。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "三个月"
      ]
    },
    {
      "id": 751,
      "sourceId": "243223",
      "type": "judge",
      "stem": "频率为50Hz的交流电，其周期是0.02s。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "根据周期和频率关系，周期等于频率倒数，50Hz的倒数是0.02s，所以频率50Hz交流电周期为0.02s。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "50Hz",
        "0.02s"
      ]
    },
    {
      "id": 839,
      "sourceId": "243311",
      "type": "judge",
      "stem": "使用过的工作票保存时间不少于1个月。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "使用过的工作票保存时间不少于3个月，而非1个月，所以“使用过的工作票保存时间不少于1个月”表述错误。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "1个月",
        "工作票"
      ]
    },
    {
      "id": 725,
      "sourceId": "243197",
      "type": "single",
      "stem": "某员工因工伤导致残疾，经鉴定为四级伤残，依照《工伤保险条例》有关规定，该员工可领取一次性伤残补助金的标准是（）。",
      "images": [],
      "options": [
        "23个月的本人工资",
        "21个月的本人工资",
        "18个月的本人工资"
      ],
      "answer": 1,
      "explanation": "《工伤保险条例》规定，四级伤残一次性伤残补助金标准为21个月本人工资，所以本题对应选B 。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "工伤保险"
      ]
    },
    {
      "id": 965,
      "sourceId": "243437",
      "type": "single",
      "stem": "新敷设的带有中间接头的电缆线路，在投入运行（）个月后，应进行预防性试验。",
      "images": [],
      "options": [
        "1",
        "3",
        "5"
      ],
      "answer": 1,
      "explanation": "新敷设带中间接头电缆线路，投入运行初期隐患易显现，3个月后试验可及时发现潜在问题保障安全。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "后"
      ]
    },
    {
      "id": 1013,
      "sourceId": "243485",
      "type": "single",
      "stem": "依据《工伤保险条例》，职工发生事故伤害或者按照职业病防治法规定被诊断、鉴定为职业病，所在单位应当自事故伤害发生之日或者被诊断、鉴定为职业病之日起（）日内，向统筹地区劳动保障行政部门提出工伤认定申请。",
      "images": [],
      "options": [
        "30",
        "15",
        "60"
      ],
      "answer": 0,
      "explanation": "《工伤保险条例》规定，单位应在事故伤害或确诊职业病30日内，向统筹地区劳保部门提工伤认定申请。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "工伤保险",
        "职业病"
      ]
    },
    {
      "id": 1041,
      "sourceId": "243513",
      "type": "judge",
      "stem": "依据《中华人民共和国消防法》，个人占用、堵塞、封闭疏散通道、安全出口或者有其他妨碍安全疏散行为的，处警告或者五百元以下罚款。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《中华人民共和国消防法》规定，个人有占用等妨碍安全疏散行为，会处警告或五百元以下罚款，题干表述相符。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "消防法"
      ]
    },
    {
      "id": 1042,
      "sourceId": "243514",
      "type": "judge",
      "stem": "依据《中华人民共和国消防法》，扰乱火灾现场秩序，或者拒不执行火灾现场指挥员指挥，影响灭火救援，情节较轻的，处警告或者五百元以下罚款。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《中华人民共和国消防法》规定，扰乱火灾现场秩序等影响灭火救援且情节较轻的，处警告或五百元以下罚款。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "消防法"
      ]
    },
    {
      "id": 1044,
      "sourceId": "243516",
      "type": "judge",
      "stem": "依据《中华人民共和国消防法》，违反规定使用明火作业或者在具有火灾、爆炸危险的场所吸烟、使用明火的，处警告或五百元以下罚款，情节严重的，处五日以下拘留。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《中华人民共和国消防法》明确，违规用明火作业等行为，处警告或五百元以下罚款，情节严重处五日以下拘留，表述相符。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "消防法"
      ]
    },
    {
      "id": 1074,
      "sourceId": "243546",
      "type": "judge",
      "stem": "易燃易爆物品、危险化学品等危险物品的生产、经营、储存、运输单位，建筑施工单位，商场、娱乐场所、旅游景区等人员密集场所经营单位，应当每年组织1次生产安全事故应急救援预案演练，并将演练情况报送所在地县级以上地方人民政府负有安全生产监督管理职责的部门。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "上述单位应每半年组织1次生产安全事故应急救援预案演练，而非每年1次，所以题干说法错误。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "1次"
      ]
    },
    {
      "id": 1287,
      "sourceId": "243759",
      "type": "judge",
      "stem": "职工在工作时间和工作岗位，突发疾病死亡或者在72小时之内经抢救无效死亡的，视同工伤。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "规定是在工作时间和岗位，突发疾病死亡或在48小时之内经抢救无效死亡视同工伤，不是72小时。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "72小时"
      ]
    },
    {
      "id": 1001,
      "sourceId": "243473",
      "type": "single",
      "stem": "一根直导体沿着磁场磁力线垂直的方向运动，磁感应强度B为5T，导体切割磁力线速度为v为1m／s，导体在磁场中的有效长度L为2m。则感应电动势e为（）V。",
      "images": [],
      "options": [
        "20",
        "5",
        "10"
      ],
      "answer": 2,
      "explanation": "根据公式e=BLv，将B=5T、L=2m、v=1m／s代入，可得e=5×2×1 = 10V",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "1m",
        "2m"
      ]
    },
    {
      "id": 1313,
      "sourceId": "243785",
      "type": "single",
      "stem": "最大值为311V的正弦交流电压，其有效值等于（）。",
      "images": [],
      "options": [
        "200V",
        "220V",
        "311V"
      ],
      "answer": 1,
      "explanation": "正弦交流电压有效值与最大值关系为：有效值=最大值÷√2，311÷√2≈220V。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "311V"
      ]
    },
    {
      "id": 1101,
      "sourceId": "243573",
      "type": "single",
      "stem": "用于电气作业书面依据的工作票应一式（）份。",
      "images": [],
      "options": [
        "2",
        "3",
        "4"
      ],
      "answer": 0,
      "explanation": "电气作业书面依据工作票一式2份，方便工作许可人和工作负责人各执一份，便于作业过程的协调与管理。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "工作票与操作票",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "工作票"
      ]
    },
    {
      "id": 727,
      "sourceId": "243199",
      "type": "single",
      "stem": "目前使用的某些SF6断路器的检修年限可达（）以上。",
      "images": [],
      "options": [
        "5年",
        "10年",
        "20年"
      ],
      "answer": 2,
      "explanation": "SF6断路器性能优、灭弧和绝缘能力强，运行稳定可靠，技术发展使其检修年限可达20年以上。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "numbers",
      "subgroup": "试验·巡视与复审周期",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "断路器",
        "SF6"
      ]
    },
    {
      "id": 26,
      "sourceId": "242498",
      "type": "judge",
      "stem": "220kV以上的输电线路称为超高压输电线路。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "220kV 不属于超高压，通常 330kV及以上输电线路才称为超高压输电线路，所以“220kV以上”表述有误。",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "220kV"
      ]
    },
    {
      "id": 27,
      "sourceId": "242499",
      "type": "judge",
      "stem": "30~40Hz的电流危险性最大。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "通常50~60Hz的电流危险性最大，而非30~40Hz，因其更易与人体生物电频率相互作用致伤害。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "40Hz"
      ]
    },
    {
      "id": 303,
      "sourceId": "242775",
      "type": "judge",
      "stem": "低压电笔的测量范围为400V以下。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "低压电笔测量范围通常是60 - 500V，并非400V以下，表述未涵盖完整准确范围。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "400V"
      ]
    },
    {
      "id": 306,
      "sourceId": "242778",
      "type": "judge",
      "stem": "低压配电线路的电压为10kV及以下。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "低压配电线路电压指1kV及以下，而题干说10kV及以下，10kV属中压，表述错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "10kV"
      ]
    },
    {
      "id": 418,
      "sourceId": "242890",
      "type": "judge",
      "stem": "电压的换算单位1kV=109mV。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电压单位换算中，1kV = 10³V，1V = 10³mV，所以1kV = 10⁶mV，并非10⁹mV。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "1kV",
        "109m"
      ]
    },
    {
      "id": 426,
      "sourceId": "242898",
      "type": "judge",
      "stem": "电压为220V的线路一般称为低压配电线路;电压为380V的线路一般称为中压配电线路。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电压220V和380V线路都属低压配电线路，中压配电电压一般指1kV - 66kV，所以说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "220V",
        "380V",
        "一般"
      ]
    },
    {
      "id": 550,
      "sourceId": "243022",
      "type": "judge",
      "stem": "高压配电线路的电压一般为10kV、20kV。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "高压配电线路电压除10kV、20kV外，还有35kV等，题干表述电压范围不全，所以说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "10kV",
        "20kV",
        "一般"
      ]
    },
    {
      "id": 671,
      "sourceId": "243143",
      "type": "judge",
      "stem": "静电现象是很普遍的电现象，其危害很大，固体静电可达200kV以上，人体静电也可达10kV以上。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "静电现象常见且危害大，固体静电能超200kV，人体静电可超10kV，此表述与实际相符，故说法正确。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "200kV",
        "10kV"
      ]
    },
    {
      "id": 720,
      "sourceId": "243192",
      "type": "judge",
      "stem": "铝及钢芯铝绞线在正常情况下运行的最高温度不得超过70℃。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "铝及钢芯铝绞线有耐热性能限制，正常运行时最高温度超70℃会影响性能和寿命，故不得超70℃。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "综合考点",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "70℃",
        "不得"
      ]
    },
    {
      "id": 750,
      "sourceId": "243222",
      "type": "judge",
      "stem": "频率为50Hz的交流电，其角频率为157rad／s。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "根据角频率公式ω = 2πf，f = 50Hz时，ω = 2×3.14×50 = 314rad／s，非157rad／s。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "50Hz"
      ]
    },
    {
      "id": 801,
      "sourceId": "243273",
      "type": "judge",
      "stem": "三相交流对称电路中，如采用三角形接线时，线电流等于相电流的1.732倍。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "三相交流对称三角形接线时，线电流与相电流存在特定相位关系，经矢量运算可得线电流是相电流的1.732倍。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "1.732倍"
      ]
    },
    {
      "id": 912,
      "sourceId": "243384",
      "type": "judge",
      "stem": "为了考核电气设备的绝缘水平，我国规定:10kV对应的允许最高工作电压为12kV。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "我国相关规定明确，为考核电气设备绝缘水平，10kV系统对应的允许最高工作电压设定为12kV。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "10kV",
        "12kV"
      ]
    },
    {
      "id": 997,
      "sourceId": "243469",
      "type": "judge",
      "stem": "一般情况下，通过人体的工频电流超过30~50mA时，人的心脏就可能停止跳动，发生昏迷和出现致命的电灼伤。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "工频电流超过30 - 50mA，会严重影响心脏功能，使人心脏停跳、昏迷，还可能造成致命电灼伤。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "50mA",
        "一般"
      ]
    },
    {
      "id": 1158,
      "sourceId": "243630",
      "type": "judge",
      "stem": "在电力系统正常状态下，电网装机容量在3000MW及以上，供电频率允许偏差为±0.3Hz。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电网装机容量3000MW及以上时，电力系统正常状态下供电频率允许偏差是±0.2Hz，并非±0.3Hz，说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "0.3Hz"
      ]
    },
    {
      "id": 1179,
      "sourceId": "243651",
      "type": "judge",
      "stem": "在短路后约半个周波(0.01s)时将出现短路电流的最小瞬时值，称为冲击电流。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "短路后约半个周波（0.01s）出现的是短路电流最大瞬时值，叫冲击电流，并非最小瞬时值，故说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "0.01s",
        "短路",
        "后"
      ]
    },
    {
      "id": 1407,
      "sourceId": "288737",
      "type": "judge",
      "stem": "频率是电能质量的重要指标之一，我国电力采用交流60HZ频率，俗称\"工频\"。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "60HZ"
      ]
    },
    {
      "id": 316,
      "sourceId": "242788",
      "type": "single",
      "stem": "电工使用的带塑料套柄的钢丝钳，其耐压等级为（）V。",
      "images": [],
      "options": [
        "500",
        "380",
        "1000"
      ],
      "answer": 0,
      "explanation": "电工常用带塑料套柄钢丝钳耐压等级多为500V，这是基于安全标准与常见作业电压环境设定。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "电工使用的带",
        "塑料套柄的钢"
      ]
    },
    {
      "id": 493,
      "sourceId": "242965",
      "type": "single",
      "stem": "发生短路时，电力系统从正常的稳定状态过渡到短路的稳定状态，一般需（）s。",
      "images": [],
      "options": [
        "1-3",
        "3-5",
        "3-4"
      ],
      "answer": 1,
      "explanation": "电力系统短路过渡中，正常到短路稳定状态需一定时间，经验及研究表明一般为3 - 5s 。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "短路",
        "一般"
      ]
    },
    {
      "id": 681,
      "sourceId": "243153",
      "type": "single",
      "stem": "考虑线路的电压降，线路始端(电源端)电压将高于等级电压，35kV以下的要高（），35kV及以上的高10%。",
      "images": [],
      "options": [
        "7%",
        "6%",
        "5%"
      ],
      "answer": 2,
      "explanation": "按规定，考虑电压降时35kV以下线路始端电压高于等级电压5%，35kV及以上高10% 。",
      "orig_cat": "电工基础",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "35kV",
        "10%"
      ]
    },
    {
      "id": 728,
      "sourceId": "243200",
      "type": "single",
      "stem": "脑细胞对缺氧最敏感，一般缺氧超过（）min就会造成不可逆转的损害。",
      "images": [],
      "options": [
        "4",
        "6",
        "8"
      ],
      "answer": 2,
      "explanation": "脑细胞代谢活跃需氧高，8分钟以上缺氧，细胞结构功能严重受损，产生不可逆转的损伤。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般",
        "不可"
      ]
    },
    {
      "id": 867,
      "sourceId": "243339",
      "type": "single",
      "stem": "特别潮湿的场所应采用（）V的安全电压。",
      "images": [],
      "options": [
        "24",
        "12",
        "42"
      ],
      "answer": 1,
      "explanation": "特别潮湿场所人体电阻降低，触电危险大，12V安全电压能最大程度保障人员安全，避免触电事故。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "综合考点",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "特别潮湿的场",
        "的安全电压"
      ]
    },
    {
      "id": 991,
      "sourceId": "243463",
      "type": "single",
      "stem": "一般发生短路故障后约0.01s时间出现最大短路冲击电流，采用微机保护一般仅需（）s就能发出跳闸指令。",
      "images": [],
      "options": [
        "0.005",
        "0.003",
        "0.002"
      ],
      "answer": 0,
      "explanation": "微机保护响应迅速，在短路故障时能快速动作，其发出跳闸指令时间短，一般为0.005s 。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "0.01s",
        "短路",
        "后",
        "一般",
        "仅"
      ]
    },
    {
      "id": 994,
      "sourceId": "243466",
      "type": "single",
      "stem": "一般规定参考点的电位为（）V。",
      "images": [],
      "options": [
        "0",
        "-1",
        "1"
      ],
      "answer": 0,
      "explanation": "参考点是电位的基准，为便于分析计算，在电学中一般规定参考点电位为 0V。",
      "orig_cat": "其他",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 1067,
      "sourceId": "243539",
      "type": "single",
      "stem": "已知一段电路两端的电压为15V，通过该段电路的电流为8A，则该段电路的电功率P等于（）W。",
      "images": [],
      "options": [
        "60",
        "120",
        "960"
      ],
      "answer": 1,
      "explanation": "根据电功率公式\\(P = UI\\)，\\(U = 15V\\)，\\(I = 8A\\)，\\(P=15×8 = 120W\\)",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "15V",
        "8A"
      ]
    },
    {
      "id": 1127,
      "sourceId": "243599",
      "type": "single",
      "stem": "运行值班人员在室内进行巡回检查，如高压设备发生接地时，不得接近故障点（）以内。",
      "images": [],
      "options": [
        "1m",
        "2m",
        "4m"
      ],
      "answer": 2,
      "explanation": "高压设备接地有跨步电压危险，为保障运行值班人员安全，规定室内不得接近故障点4m以内。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不得"
      ]
    },
    {
      "id": 1128,
      "sourceId": "243600",
      "type": "single",
      "stem": "运行值班人员在室外进行巡回检查，如高压设备发生接地时，不得接近故障点（）以内。",
      "images": [],
      "options": [
        "2m",
        "8m",
        "4m"
      ],
      "answer": 1,
      "explanation": "高压设备接地时，故障点周围会形成跨步电压，8米外跨步电压相对安全，所以运行值班人员不得接近8米以内。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不得"
      ]
    },
    {
      "id": 1186,
      "sourceId": "243658",
      "type": "single",
      "stem": "在负荷不变的情况下，配电系统电压等级由10kV升至20kV，功率损耗降低至原来的（）。",
      "images": [],
      "options": [
        "25％",
        "10％",
        "20％"
      ],
      "answer": 0,
      "explanation": "功率损耗与电压平方成反比，电压从10kV升至20kV，电压变为2倍，损耗变为原来（1/2）²，即25%",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "10kV",
        "20kV"
      ]
    },
    {
      "id": 1418,
      "sourceId": "288748",
      "type": "single",
      "stem": "已知电路中A点电位为12V，B点电位为3V，则A、B两点间的电压为（）V。",
      "images": [],
      "options": [
        "-9",
        "9",
        "15"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气运行限值",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "12V",
        "3V"
      ]
    },
    {
      "id": 510,
      "sourceId": "242982",
      "type": "judge",
      "stem": "非承力接续金具的握着力不应小于该导线计算拉断力的95%。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "非承力接续金具握着力要求未达导线计算拉断力95%，承力的才一般有此要求，故表述错误。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "95%",
        "不应"
      ]
    },
    {
      "id": 643,
      "sourceId": "243115",
      "type": "judge",
      "stem": "交联聚乙烯电缆允许长期最高工作温度为70℃。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "交联聚乙烯电缆允许长期最高工作温度通常是90℃，而非70℃，所以该说法错误。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "70℃"
      ]
    },
    {
      "id": 649,
      "sourceId": "243121",
      "type": "judge",
      "stem": "郊区高压架空配电线路的档距一般采用60m~100m。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "郊区地形开阔，为降低成本与减少杆塔数量，高压架空配电线路档距通常采用60m - 100m，此说法合理。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "60m",
        "100m",
        "一般"
      ]
    },
    {
      "id": 672,
      "sourceId": "243144",
      "type": "judge",
      "stem": "聚氯乙烯绝缘电缆允许长期最高工作温度为65℃。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "聚氯乙烯绝缘电缆耐热性能有限，长期最高工作温度通常规定为65℃，此为行业标准和材料特性决定。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "65℃"
      ]
    },
    {
      "id": 966,
      "sourceId": "243438",
      "type": "judge",
      "stem": "新线路投入运行3~5年后，混凝土电杆各部坚固螺栓需紧一次。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "新线路投入运行1~2年后，混凝土电杆各部坚固螺栓需紧一次，而非3~5年，故说法错误。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "5年",
        "后"
      ]
    },
    {
      "id": 178,
      "sourceId": "242650",
      "type": "single",
      "stem": "城镇地区高压架空配电线路的档距一般采用（）。",
      "images": [],
      "options": [
        "40m-50m",
        "40m-80m",
        "20m-30m"
      ],
      "answer": 0,
      "explanation": "城镇地区环境特点决定，40m - 50m档距利于线路架设维护、保证安全，又适配城镇空间布局。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 235,
      "sourceId": "242707",
      "type": "single",
      "stem": "当20kV取代10kV中压配电电压，原来线路导线线径不变，则升压后的配电容量可以提高（）倍。",
      "images": [],
      "options": [
        "1",
        "3",
        "2"
      ],
      "answer": 0,
      "explanation": "根据功率公式P=UI，电压升为2倍，电流不变，功率与电压成正比，20kV是10kV两倍，配电容量提高1倍。",
      "orig_cat": "电工基础",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "20kV",
        "10kV",
        "后",
        "可以"
      ]
    },
    {
      "id": 494,
      "sourceId": "242966",
      "type": "single",
      "stem": "发生高压设备、导线接地故障时，在室外人体不得接近接地故障点（）以内。",
      "images": [],
      "options": [
        "4m",
        "8m",
        "10m"
      ],
      "answer": 1,
      "explanation": "高压设备、导线接地故障时，室外电流扩散形成电位差，8m外电位差小，接近8m内有触电风险。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不得"
      ]
    },
    {
      "id": 960,
      "sourceId": "243432",
      "type": "single",
      "stem": "橡皮绝缘电缆允许最高工作温度（）。",
      "images": [],
      "options": [
        "70℃",
        "90℃",
        "65℃"
      ],
      "answer": 2,
      "explanation": "橡皮绝缘电缆耐热性一般，考虑安全与性能，其允许最高工作温度规定为65℃。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "橡皮绝缘电缆",
        "允许最高工作"
      ]
    },
    {
      "id": 1423,
      "sourceId": "288753",
      "type": "single",
      "stem": "在磁感应强度为5T的均匀磁场中，有一条长0.2m的通电直导线，其中电流为3A，电流方向跟磁场方向垂直。则该通电直导线所受的作用力为（）N。",
      "images": [],
      "options": [
        "3",
        "1.5",
        "0"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "0.2m",
        "3A"
      ]
    },
    {
      "id": 117,
      "sourceId": "242589",
      "type": "judge",
      "stem": "变压器的额定频率即是所设计的运行频率，我国为60HZ。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "我国电力系统标准频率是50Hz，并非60Hz，所以说变压器额定频率我国为60Hz是错误的。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "60HZ",
        "变压器"
      ]
    },
    {
      "id": 118,
      "sourceId": "242590",
      "type": "judge",
      "stem": "变压器的过电流保护，其动作电流整定按躲过变压器负荷侧母线短路电流，一般应大于额定电流3-5倍。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "过电流保护动作电流应按躲过变压器可能出现的最大负荷电流整定，并非躲过负荷侧母线短路电流，故说法错。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "5倍",
        "过电流保护",
        "变压器",
        "短路",
        "一般"
      ]
    },
    {
      "id": 279,
      "sourceId": "242751",
      "type": "judge",
      "stem": "当铁损和铜损相等时，变压器处于最经济运行状态，一般在其额定容量的50%~70%。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "铁损与铜损相等时变压器最经济，此时负载率对应额定容量 50% - 70%，符合变压器经济运行特性。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "50%",
        "70%",
        "变压器",
        "一般"
      ]
    },
    {
      "id": 1078,
      "sourceId": "243550",
      "type": "judge",
      "stem": "因为A级绝缘在98℃时产生的绝缘损坏为正常损坏，而绕组最热点与其平均温度之差为13℃，保证变压器正常寿命的年平均气温是20℃，所以绕组温升限值为100℃。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "正常损坏温度98℃，热点与平均温差13℃，年平均气温20℃，经计算绕组温升限值不是100℃。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "98℃",
        "13℃",
        "20℃",
        "100℃",
        "变压器"
      ]
    },
    {
      "id": 345,
      "sourceId": "242817",
      "type": "single",
      "stem": "电力系统中常用的Yd11接线的变压器，三角形侧的电流比星形侧的同一相电流，在相位上超前（）。",
      "images": [],
      "options": [
        "30°",
        "120°",
        "90°"
      ],
      "answer": 0,
      "explanation": "Yd11接线变压器，“11”代表三角形侧线电压超前星形侧330°，同一相电流三角形侧比星形侧超前30° 。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "变压器",
        "同一"
      ]
    },
    {
      "id": 534,
      "sourceId": "243006",
      "type": "single",
      "stem": "高压电动机发生单相接地故障时，只要接地电流大于（），将造成电动机定子铁芯烧损。",
      "images": [],
      "options": [
        "5A",
        "10A",
        "15A"
      ],
      "answer": 1,
      "explanation": "高压电动机单相接地电流超10A时，会产生较大热量，引发定子铁芯局部过热，进而造成铁芯烧损。",
      "orig_cat": "电工基础",
      "b1_chapter": "电机与照明",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "只"
      ]
    },
    {
      "id": 600,
      "sourceId": "243072",
      "type": "single",
      "stem": "过负荷保护主要用于反应（）kVA及以上变压器过负荷。",
      "images": [],
      "options": [
        "315",
        "400",
        "630"
      ],
      "answer": 1,
      "explanation": "根据相关规定，过负荷保护通常用于反应400kVA及以上变压器过负荷，所以答案对应选项B 。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 1004,
      "sourceId": "243476",
      "type": "single",
      "stem": "一台三相变压器的一二次侧绕组匝数分别为1500和300，若一次侧电流为10A，则二次侧电流为（）A。",
      "images": [],
      "options": [
        "20",
        "5",
        "50"
      ],
      "answer": 2,
      "explanation": "根据变压器匝数与电流成反比，$I_1/I_2 = N_2/N_1$，代入$N_1 = 1500$、$N_2 = 300$、$I_1",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "10A",
        "变压器"
      ]
    },
    {
      "id": 1118,
      "sourceId": "243590",
      "type": "single",
      "stem": "油浸式变压器容量在（）kVA及以上，应装设瓦斯保护。",
      "images": [],
      "options": [
        "800",
        "1000",
        "315"
      ],
      "answer": 0,
      "explanation": "根据相关规定，油浸式变压器容量800kVA及以上，内部故障产生气体能触发瓦斯保护，保障设备安全。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "瓦斯保护",
        "变压器"
      ]
    },
    {
      "id": 1241,
      "sourceId": "243713",
      "type": "judge",
      "stem": "在中性点不接地的电力系统中，单相接地故障运行时间一般不应超过2h。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "中性点不接地系统单相接地仍可维持三相线电压对称，但长时间运行易引发两点接地短路，故运行时间一般不超2h。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "接地与接零系统",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "2h",
        "中性点",
        "不应",
        "一般"
      ]
    },
    {
      "id": 1245,
      "sourceId": "243717",
      "type": "judge",
      "stem": "在中性点不接地系统中，当单相接地电流大于一定值，35kV及以上系统接地电流大于10A时，电源中性点就必须采用经消弧线圈接地方式。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "中性点不接地系统中，35kV及以上系统单相接地电流大于10A时，易引发故障，经消弧线圈接地可有效解决。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "接地与接零系统",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "35kV",
        "10A",
        "消弧线圈",
        "中性点",
        "必须"
      ]
    },
    {
      "id": 1246,
      "sourceId": "243718",
      "type": "judge",
      "stem": "在中性点不接地系统中，当单相接地电流大于一定值，如3~10kV系统中接地电流大于30A，电源中性点就必须采用经消弧线圈接地方式。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "中性点不接地系统中，3 - 10kV系统单相接地电流超30A时，电弧难自熄，经消弧线圈接地可补偿电流助熄弧。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "接地与接零系统",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "10kV",
        "30A",
        "消弧线圈",
        "中性点",
        "必须"
      ]
    },
    {
      "id": 1413,
      "sourceId": "288743",
      "type": "judge",
      "stem": "我国6kV电网，为提高供电的可靠性，一般采用中性点直接接地的运行方式。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "接地与接零系统",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "6kV",
        "中性点",
        "一般"
      ]
    },
    {
      "id": 1136,
      "sourceId": "243608",
      "type": "single",
      "stem": "在110kV及以上的电力系统，一般采用（）的运行方式，以降低线路的绝缘水平。",
      "images": [],
      "options": [
        "中性点直接接地",
        "中性点经消弧线圈接地",
        "中性点不接地"
      ],
      "answer": 0,
      "explanation": "110kV及以上系统采用中性点直接接地，可使故障时非故障相电压不升高，降低线路绝缘水平。",
      "orig_cat": "其他",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "接地与接零系统",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "110kV",
        "一般"
      ]
    },
    {
      "id": 1244,
      "sourceId": "243716",
      "type": "single",
      "stem": "在中性点不接地的电力系统中，当系统发生单相完全接地故障时，单相接地电流数值上等于系统正常运行时每相对地电容电流的（）倍。",
      "images": [],
      "options": [
        "1",
        "3",
        "2"
      ],
      "answer": 1,
      "explanation": "中性点不接地系统单相完全接地，三相电容电流叠加，正常运行每相电容电流合成单相接地电流，数值为正常时一相3倍。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "接地与接零系统",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "中性点"
      ]
    },
    {
      "id": 1248,
      "sourceId": "243720",
      "type": "single",
      "stem": "在中性点接地的电力系统中，以（）的短路故障最多，约占全部故障的90％。",
      "images": [],
      "options": [
        "单相接地",
        "两相短路",
        "三相短路"
      ],
      "answer": 0,
      "explanation": "中性点接地系统中，导线与大地接触机会多，单相接地易发生，相比其他短路故障，其出现概率最高达约90％。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "接地与接零系统",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "90％",
        "中性点",
        "短路"
      ]
    },
    {
      "id": 198,
      "sourceId": "242670",
      "type": "judge",
      "stem": "磁通的单位1Wb＝108Mx。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "磁通量单位中，韦伯（Wb）与麦克斯韦（Mx）换算关系为 1Wb = 10⁸ Mx，所以此表述正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "磁通的单位"
      ]
    },
    {
      "id": 536,
      "sourceId": "243008",
      "type": "judge",
      "stem": "高压电动机通常指3~l0kV供电电压的电动机。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "高压电动机一般指额定电压在1000V以上，3 - 10kV供电电压常见且符合高压界定，故表述正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "电机与照明",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "0kV"
      ]
    },
    {
      "id": 641,
      "sourceId": "243113",
      "type": "judge",
      "stem": "将10A的直流电流和最大值为10A的交流电流分别通过阻值相同的电阻，则在同一时间内通过交流电流的电阻发热大。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "直流电流热功率\\(P_{直}=I_{直}^{2}R = 100R\\)，交流有效值\\(I_{有}=\\frac{10}{\\sqrt{2}}A\\)，热功率\\(P",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "10A",
        "同一"
      ]
    },
    {
      "id": 739,
      "sourceId": "243211",
      "type": "judge",
      "stem": "配备应急电源时，对于允许中断供电时间在5h以上的供电系统，可选用快速自启动的发电机组。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "允许中断供电时间在15s以上才选快速自启动发电机组，5h以上时间远超此标准，该说法混淆条件，故错误。",
      "orig_cat": "电器与设备",
      "b1_chapter": "综合考点",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "5h"
      ]
    },
    {
      "id": 1182,
      "sourceId": "243654",
      "type": "judge",
      "stem": "在发电机出口端发生短路时，流过发电机的短路电流最大瞬时值可达额定电流的10~15倍，大容量电力系统中，短路电流可达数万安培。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "发电机出口短路时，短路电流最大瞬时值可达额定电流10 - 15倍，大容量系统短路电流能达数万安培，符合实际情况。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "15倍",
        "短路"
      ]
    },
    {
      "id": 247,
      "sourceId": "242719",
      "type": "single",
      "stem": "当电动机的单相接地电流大于10A时，保护装置（）。",
      "images": [],
      "options": [
        "不动作",
        "动作于跳闸",
        "动作于信号"
      ],
      "answer": 1,
      "explanation": "单相接地电流大于10A时，故障严重，为防设备损坏及保障安全，保护装置需快速切断电路，故动作于跳闸。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "10A"
      ]
    },
    {
      "id": 1419,
      "sourceId": "288749",
      "type": "single",
      "stem": "已知在四个电阻串联的电路中，通过其中一个电阻的电流为10A，则该电路中的电流为（）A。",
      "images": [],
      "options": [
        "2.5",
        "10",
        "20"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "10A"
      ]
    },
    {
      "id": 357,
      "sourceId": "242829",
      "type": "judge",
      "stem": "电力线路过电流保护的动作时间一般在0.2-0.5s。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电力线路过电流保护动作时间因保护类型和系统而异，并非固定在0.2 - 0.5s 。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "继电保护",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "0.5s",
        "过电流保护",
        "一般"
      ]
    },
    {
      "id": 25,
      "sourceId": "242497",
      "type": "single",
      "stem": "2000kW及以上大容量的高压电机，普遍采用（）代替电流速断保护。",
      "images": [],
      "options": [
        "过负荷保护",
        "低电压保护",
        "纵差动保护"
      ],
      "answer": 2,
      "explanation": "2000kW及以上高压电机，电流速断保护难满足灵敏度要求，纵差动保护能精准快速切除故障，故普遍采用。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "继电保护",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "2000kW",
        "电流速断"
      ]
    },
    {
      "id": 358,
      "sourceId": "242830",
      "type": "single",
      "stem": "电力线路过电流保护动作时间的整定采取阶梯原则，时限阶段差Δt一般设置为（）。",
      "images": [],
      "options": [
        "0.3s",
        "0.5s",
        "0.8s"
      ],
      "answer": 1,
      "explanation": "电力线路过电流保护动作时间按阶梯原则整定，Δt设为0.5s可保证选择性，使故障级保护先动作。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "继电保护",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "过电流保护",
        "一般"
      ]
    },
    {
      "id": 460,
      "sourceId": "242932",
      "type": "single",
      "stem": "对单相接地电流大于5A时的电动机，应装设反映（）的零序电流保护。",
      "images": [],
      "options": [
        "两相短路",
        "三相短路",
        "单相接地短路"
      ],
      "answer": 2,
      "explanation": "单相接地电流大于5A的电动机，需保护单相接地故障，零序电流保护可反映单相接地短路情况。",
      "orig_cat": "电工基础",
      "b1_chapter": "电机与照明",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "继电保护",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "5A"
      ]
    },
    {
      "id": 473,
      "sourceId": "242945",
      "type": "single",
      "stem": "对于高压电力线路，（）的动作时间一般取0.5s。",
      "images": [],
      "options": [
        "限时电流速断保护",
        "过负荷保护",
        "电流速断保护"
      ],
      "answer": 0,
      "explanation": "限时电流速断保护需与下一级保护配合，为保证选择性，动作时间一般取0.5s，其他保护无此特点。",
      "orig_cat": "其他",
      "b1_chapter": "继电保护与二次回路",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "继电保护",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "0.5s",
        "一般"
      ]
    },
    {
      "id": 898,
      "sourceId": "243370",
      "type": "single",
      "stem": "为保证继电保护动作的选择性，一般上下级保护的时限差取（）。",
      "images": [],
      "options": [
        "0.1-0.3s",
        "0.3-0.7s",
        "1s"
      ],
      "answer": 1,
      "explanation": "上下级保护时限差需兼顾动作选择性与快速性，0.3 - 0.7s可避免误动且能及时切断故障。",
      "orig_cat": "其他",
      "b1_chapter": "继电保护与二次回路",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "继电保护",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "继电保护",
        "一般"
      ]
    },
    {
      "id": 38,
      "sourceId": "242510",
      "type": "judge",
      "stem": "Ⅲ类电动工具的工作电压不超过50V。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "Ⅲ类电动工具依靠安全特低电压供电，其工作电压不超过50V，这是该类工具的安全电压标准。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "50V"
      ]
    },
    {
      "id": 832,
      "sourceId": "243304",
      "type": "judge",
      "stem": "剩余电流动作保护装置主要用于1000V以下的低压系统。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "剩余电流动作保护装置主要功能适用于低压系统，1000V以下低压系统使用广泛，故用于该系统说法正确。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "继电保护与二次回路",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "1000V"
      ]
    },
    {
      "id": 833,
      "sourceId": "243305",
      "type": "judge",
      "stem": "剩余动作电流小于或等于0.3A的剩余电流保护器属于高灵敏度剩余电流保护器。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "剩余动作电流小于或等于0.03A的才是高灵敏度剩余电流保护器，题中说0.3A，表述错误。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "综合考点",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "0.3A"
      ]
    },
    {
      "id": 836,
      "sourceId": "243308",
      "type": "judge",
      "stem": "使用Ⅲ类工具，必须装设额定漏电动作电流不大于30mA、动作不多于0.1秒的漏电保护器。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "Ⅲ类工具由安全特低电压供电，无需装额定漏电动作电流30mA、动作不超0.1秒的漏电保护器。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "综合考点",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "30mA",
        "0.1秒",
        "必须"
      ]
    },
    {
      "id": 370,
      "sourceId": "242842",
      "type": "judge",
      "stem": "电流互感器二次额定电流一般为10A。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电流互感器二次额定电流一般为5A或1A，并非10A，所以“电流互感器二次额定电流一般为10A”表述错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电流互感器",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "10A",
        "电流互感器",
        "一般"
      ]
    },
    {
      "id": 94,
      "sourceId": "242566",
      "type": "single",
      "stem": "被测量交流电流如大于（）A时，一般需要配合电流互感器进行测量。",
      "images": [],
      "options": [
        "1",
        "5",
        "10"
      ],
      "answer": 1,
      "explanation": "测量交流电流时，5A是常用分界值，大于5A用电流互感器可扩量程、保障安全，故选5A。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电流互感器",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "电流互感器",
        "一般"
      ]
    },
    {
      "id": 1000,
      "sourceId": "243472",
      "type": "single",
      "stem": "一个电流互感器，其变比K＝100，二次侧电流表读数为4.5A，则被测电路的一次电流为（）。",
      "images": [],
      "options": [
        "450A",
        "4.5A",
        "0.045A"
      ],
      "answer": 0,
      "explanation": "电流互感器变比指一次与二次电流比，已知变比100、二次电流4.5A，一次电流为4.5×100 = 450A",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电流互感器",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "4.5A",
        "电流互感器"
      ]
    },
    {
      "id": 1358,
      "sourceId": "288688",
      "type": "single",
      "stem": "已知200/5A的电流互感器一次线圈匝数为5匝,则二次绕组匝数为( )。",
      "images": [],
      "options": [
        "50",
        "100",
        "200"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电流互感器",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "5A",
        "电流互感器"
      ]
    },
    {
      "id": 1007,
      "sourceId": "243479",
      "type": "judge",
      "stem": "依据《2015AHA心肺复苏及心血管急救更新指南》，对电击所致的心搏骤停病人实施胸外心脏挤压法，应该每分钟挤压60~80次。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "《2015AHA指南》规定，胸外心脏挤压频率应为每分钟100 - 120次，而非60 - 80次，故说法错误。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "触电与急救",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "2015A",
        "80次",
        "心肺复苏"
      ]
    },
    {
      "id": 364,
      "sourceId": "242836",
      "type": "single",
      "stem": "电流从左手到双脚引起心室颤动效应，一般认为通电时间与电流的乘积大于（）mA·S时就有生命危险。",
      "images": [],
      "options": [
        "16",
        "30",
        "50"
      ],
      "answer": 2,
      "explanation": "人体安全电流与通电时间乘积有限度，左手到双脚时，乘积超50mA·S会引发心室颤动致生命危险。",
      "orig_cat": "电工基础",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "触电与急救",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 767,
      "sourceId": "243239",
      "type": "single",
      "stem": "人的室颤电流约为（）mA。",
      "images": [],
      "options": [
        "16",
        "30",
        "50"
      ],
      "answer": 2,
      "explanation": "室颤电流指引发心室颤动最小电流，人室颤电流约50mA，它会严重危及生命安全。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "触电与急救",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "人的室颤电流",
        "约为"
      ]
    },
    {
      "id": 768,
      "sourceId": "243240",
      "type": "single",
      "stem": "人工急救胸外挤压法应以每分钟约（）次的频率有节奏均匀的挤压，挤压与放松的时间应相当。",
      "images": [],
      "options": [
        "80-100",
        "100-120",
        "60-80"
      ],
      "answer": 1,
      "explanation": "根据急救标准，胸外挤压频率100 - 120次/分钟能有效维持血液循环，保证挤压效果和救助质量。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "触电与急救",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "人工急救胸外",
        "挤压法应以每"
      ]
    },
    {
      "id": 28,
      "sourceId": "242500",
      "type": "judge",
      "stem": "35~110kV架空线路，如果未沿全线架设避雷线，则应在变电所1~2km的进线段架设避雷线。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "35 - 110kV架空线路未全线架避雷线时，在变电所1 - 2km进线段架设可防雷电波入侵，保护变电所设备。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "110kV",
        "2km",
        "避雷线"
      ]
    },
    {
      "id": 29,
      "sourceId": "242501",
      "type": "judge",
      "stem": "35kV及以下电力线路一般不沿全线装设避雷线。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "35kV及以下电力线路绝缘水平相对低，雷击跳闸对供电影响小，全线装避雷线成本高，故一般不沿全线装设。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "35kV",
        "避雷线",
        "一般"
      ]
    },
    {
      "id": 503,
      "sourceId": "242975",
      "type": "single",
      "stem": "阀型避雷器都由火花间隙和阀电阻片组成，装在密封的瓷套管内。火花间隙用铜片冲制而成，每对间隙用（）厚的云母垫圈隔开。",
      "images": [],
      "options": [
        "0.5－1.0mm",
        "0.5－1.5mm",
        "1.5－2.0mm"
      ],
      "answer": 0,
      "explanation": "阀型避雷器火花间隙用铜片，每对间隙用云母垫圈隔开，其厚度标准为0.5－1.0mm，这是相关技术规定。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "避雷器"
      ]
    },
    {
      "id": 337,
      "sourceId": "242809",
      "type": "judge",
      "stem": "电力互感器检定时环境相对湿度小于等于95%。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电力互感器检定时，在一定条件下环境相对湿度要求小于等于95%，该湿度范围可保障检定正常开展。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "互感器",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "95%"
      ]
    },
    {
      "id": 635,
      "sourceId": "243107",
      "type": "judge",
      "stem": "检定互感器时，使用的电源频率是60Hz。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "我国电力系统标准频率为50Hz，检定互感器通常用此标准频率，而非60Hz，故该说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "互感器",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "60Hz"
      ]
    },
    {
      "id": 1003,
      "sourceId": "243475",
      "type": "single",
      "stem": "一台三相变压器的一二次侧额定电压分别为10kV和0.4kV，则该变压器的变比为（）。",
      "images": [],
      "options": [
        "25",
        "0.04",
        "4"
      ],
      "answer": 0,
      "explanation": "变压器变比是一次侧与二次侧额定电压之比，此变压器变比为10kV÷0.4kV = 25 。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "变压器调压与并列",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "10kV",
        "0.4kV",
        "变压器"
      ]
    },
    {
      "id": 1086,
      "sourceId": "243558",
      "type": "single",
      "stem": "用户用的电力变压器一般为无载调压型，其高压绕组一般有（）的电压分接头，当用电设备电压偏低时，可将变压器电压分接头放在较低档。",
      "images": [],
      "options": [
        "1±2×2.5%",
        "1±1×2.5%",
        "1±3×2.5%"
      ],
      "answer": 0,
      "explanation": "无载调压型电力变压器高压绕组常见分接头为1±2×2.5%，有5档调压，能适应电压变化满足用电设备需求。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "变压器调压与并列",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "变压器",
        "一般"
      ]
    },
    {
      "id": 1208,
      "sourceId": "243680",
      "type": "judge",
      "stem": "在三相对称电路中，总的有功功率等于线电压，线电流和功率因数三者相乘积的1.414倍。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "三相对称电路总有功功率是线电压、线电流和功率因数三者相乘积的√3（约1.732）倍，非1.414倍。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电容器与无功",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "1.414倍"
      ]
    },
    {
      "id": 544,
      "sourceId": "243016",
      "type": "single",
      "stem": "高压电容器组断电后，若需再次合闸，应在其断电（）后进行。",
      "images": [],
      "options": [
        "3分钟",
        "5分钟",
        "10分钟"
      ],
      "answer": 0,
      "explanation": "高压电容器断电后需放电，3分钟能基本放完电，使电容恢复正常状态，此时合闸可避免损坏设备。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电容器与无功",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "后"
      ]
    },
    {
      "id": 491,
      "sourceId": "242963",
      "type": "judge",
      "stem": "二氧化碳灭火器带电灭火只适用于600V以下的线路。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "二氧化碳灭火器喷出物为气态二氧化碳，绝缘性好，但电压超600V有击穿空气导电风险，所以只适用于600V以下线路。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气灭火",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "600V",
        "二氧化碳",
        "带电灭火",
        "只"
      ]
    },
    {
      "id": 522,
      "sourceId": "242994",
      "type": "single",
      "stem": "干粉灭火器可适用于（）KV以下线路带电灭火。",
      "images": [],
      "options": [
        "10",
        "35",
        "50"
      ],
      "answer": 2,
      "explanation": "干粉灭火器绝缘性能好，适用于扑救50KV以下线路带电火灾，能有效灭火且保障一定安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电气灭火",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "干粉灭火器",
        "带电灭火"
      ]
    },
    {
      "id": 111,
      "sourceId": "242583",
      "type": "single",
      "stem": "变流器供给操作电源适用于（）及以下容量不大的变电所。",
      "images": [],
      "options": [
        "10kV",
        "35kV",
        "110kV"
      ],
      "answer": 0,
      "explanation": "10kV及以下变电所容量不大，变流器供给操作电源能满足其需求，35kV、110kV容量大不适用。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "倒闸操作",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "变流器供给操",
        "作电源适用于"
      ]
    },
    {
      "id": 433,
      "sourceId": "242905",
      "type": "single",
      "stem": "独立避雷针的接地体与其他接地体之间距离不应（）3m。",
      "images": [],
      "options": [
        "小于",
        "大于",
        "等于"
      ],
      "answer": 0,
      "explanation": "独立避雷针与其他接地体距离小于3m时，可能产生反击等危害，为保证安全，距离不应小于3m。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "安全距离",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "3m",
        "避雷针",
        "不应"
      ]
    },
    {
      "id": 259,
      "sourceId": "242731",
      "type": "single",
      "stem": "当断路器运行中环境温度超过40℃时，断路器的长期允许工作电流（）额定电流值。",
      "images": [],
      "options": [
        "大于",
        "小于",
        "等于"
      ],
      "answer": 1,
      "explanation": "环境温度超40℃，断路器散热变差，载流能力下降，故长期允许工作电流小于额定电流值。",
      "orig_cat": "电工基础",
      "b1_chapter": "高压开关设备",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "40℃",
        "断路器"
      ]
    },
    {
      "id": 1415,
      "sourceId": "288745",
      "type": "single",
      "stem": "一个电压互感器，其变比K＝1000，二次侧电压表读数为35V，则被测电压一次侧为（）。",
      "images": [],
      "options": [
        "35×10³V",
        "35×10-3V",
        "35V"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "电压互感器",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "35V",
        "电压互感器"
      ]
    },
    {
      "id": 1435,
      "sourceId": "288765",
      "type": "single",
      "stem": "周期为0.01s的交流电，其角频率是（）rad/s。",
      "images": [],
      "options": [
        "157",
        "628",
        "314"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "0.01s"
      ]
    },
    {
      "id": 554,
      "sourceId": "243026",
      "type": "single",
      "stem": "高压验电器的发光电压不应高于额定电压的（）%。",
      "images": [],
      "options": [
        "25",
        "50",
        "75"
      ],
      "answer": 0,
      "explanation": "高压验电器发光电压若过高易误判，规定其不应高于额定电压25%，此数值能保证验电准确性与安全性。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "numbers",
      "subgroup": "电压·电流·温度与倍数限值",
      "cluster_key": "验电与接地线",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "验电",
        "验电器",
        "不应"
      ]
    },
    {
      "id": 30,
      "sourceId": "242502",
      "type": "judge",
      "stem": "35kV架空线路紧线弧垂正误差最大值不应超过50mm。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "35kV架空线路紧线弧垂正误差最大值不应超设计弧垂的+7%，并非固定50mm，所以此说法错误。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "35kV",
        "50mm",
        "不应"
      ]
    },
    {
      "id": 31,
      "sourceId": "242503",
      "type": "judge",
      "stem": "35kV架空线路耐张段的长度不宜大于5km，10kV及以下架空线路耐张段的长度不宜大于2km。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "这是架空线路设计的合理规定，35kV耐张段长不宜超5km，10kV及以下不宜超2km，利于线路安全稳定运行。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "35kV",
        "5km",
        "10kV",
        "2km",
        "不宜"
      ]
    },
    {
      "id": 517,
      "sourceId": "242989",
      "type": "judge",
      "stem": "杆塔基础施工时，基础的埋深必须在冻土层深度以下，且不应小于0.5m。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "杆塔基础埋深在冻土层以下，但不应小于0.6m，而非题干所说的0.5m，故该说法错误。",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "0.5m",
        "必须",
        "不应"
      ]
    },
    {
      "id": 630,
      "sourceId": "243102",
      "type": "judge",
      "stem": "架空线路杆塔的横担上下倾斜、左右偏歪不应大于横担长度的2%。。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "架空线路施工验收规范要求，杆塔横担上下倾斜、左右偏歪不超横担长度2%，此为保障线路安全稳定运行标准。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "2%",
        "不应"
      ]
    },
    {
      "id": 22,
      "sourceId": "242494",
      "type": "single",
      "stem": "12m电杆埋设深度宜（）。",
      "images": [],
      "options": [
        "1.5m",
        "1.7m",
        "1.9m"
      ],
      "answer": 2,
      "explanation": "根据电杆埋设深度经验公式或规范要求，12m电杆埋设深度通常为1.9m，以保障电杆稳定性与安全性。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "12m"
      ]
    },
    {
      "id": 23,
      "sourceId": "242495",
      "type": "single",
      "stem": "1mm2的铜导线允许通过6A的电流，则相同材料的2.5mm2铜导线允许通过（）A的电流。",
      "images": [],
      "options": [
        "15",
        "0.42",
        "2.4"
      ],
      "answer": 0,
      "explanation": "导线允许通过电流与横截面积成正比，1mm²通过6A，2.5mm²是其2.5倍，故允许通过电流为6×2.5 = 15A",
      "orig_cat": "电工基础",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "1mm2",
        "6A",
        "2.5mm2"
      ]
    },
    {
      "id": 520,
      "sourceId": "242992",
      "type": "single",
      "stem": "杆塔拉线与杆塔的夹角宜采用（）。",
      "images": [],
      "options": [
        "20°",
        "45°",
        "60°"
      ],
      "answer": 1,
      "explanation": "杆塔拉线与杆塔夹角45°较优，此时拉线受力合理，能有效平衡杆塔受力、增强稳定性。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "杆塔拉线与杆",
        "塔的夹角宜采"
      ]
    },
    {
      "id": 1066,
      "sourceId": "243538",
      "type": "single",
      "stem": "已知横截面积为40mm2的导线中，该导线中的电流密度为8A/mm2，则导线中流过的电流为（）A。",
      "images": [],
      "options": [
        "0.2",
        "5",
        "320"
      ],
      "answer": 2,
      "explanation": "根据电流密度公式，电流等于电流密度乘横截面积，8A/mm²×40mm² = 320A。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "40mm2",
        "8A"
      ]
    },
    {
      "id": 278,
      "sourceId": "242750",
      "type": "judge",
      "stem": "当梯子的高度大于6m时，要上、中、下三端绑扎。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "梯子高度超6m时稳定性降低，上、中、下三端绑扎可增强稳固性，保障使用安全，所以该说法正确。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "安全用具与防护",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "机械与线路参数",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "6m"
      ]
    },
    {
      "id": 509,
      "sourceId": "242981",
      "type": "judge",
      "stem": "防雷装置的引下线应满足足够的机械强度、耐腐蚀和热稳定的要求，如用钢绞线，其截面不得小于35mm2。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "防雷装置引下线用钢绞线时，其截面不得小于25mm² ，并非题干所说的35mm² ，所以该说法错误。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "机械与线路参数",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "35mm2",
        "不得"
      ]
    },
    {
      "id": 849,
      "sourceId": "243321",
      "type": "judge",
      "stem": "使用竹梯作业时，梯子放置与地面夹角以50°左右为宜。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "使用竹梯作业，梯子放置与地面夹角以60°左右为宜，而非50°，所以“50°左右为宜”表述错误。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "安全用具与防护",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "机械与线路参数",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "50°"
      ]
    },
    {
      "id": 795,
      "sourceId": "243267",
      "type": "single",
      "stem": "若在3秒内通过导体横截面的电量为15库仑，则电流强度为（）A。",
      "images": [],
      "options": [
        "15",
        "5",
        "45"
      ],
      "answer": 1,
      "explanation": "根据电流强度公式\\(I = Q/t\\)，\\(Q = 15\\)库仑，\\(t = 3\\)秒，\\(I=15÷3 = 5\\)A。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "机械与线路参数",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "3秒"
      ]
    },
    {
      "id": 910,
      "sourceId": "243382",
      "type": "single",
      "stem": "为了更好地保证用户供电，通常根据用户的重要程度和对供电可靠性的要求，将电力负荷共可分为（）类。",
      "images": [],
      "options": [
        "三",
        "四",
        "五"
      ],
      "answer": 0,
      "explanation": "电力系统按用户重要程度和供电可靠性要求，将负荷分为一类、二类、三类，共三类。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "机械与线路参数",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "为了更好地保",
        "通常根据用户"
      ]
    },
    {
      "id": 99,
      "sourceId": "242571",
      "type": "judge",
      "stem": "避雷线一般用截面不小于35mm2的镀锌钢绞线。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "避雷线需有一定机械强度和导电性，35mm²镀锌钢绞线能满足要求，可有效避雷，故说法正确。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "35mm2",
        "避雷线",
        "一般"
      ]
    },
    {
      "id": 660,
      "sourceId": "243132",
      "type": "judge",
      "stem": "接闪杆可以用镀锌钢管焊成，其长度在1m以上时，钢管直径不得小于20mm。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "接闪杆用镀锌钢管焊成，长度 1m 以上时，钢管直径不得小于 25mm，而非 20mm，故表述错误。",
      "orig_cat": "其他",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "1m",
        "20mm",
        "不得",
        "可以"
      ]
    },
    {
      "id": 666,
      "sourceId": "243138",
      "type": "judge",
      "stem": "金属氧化性避雷器每一个元件的中心线与避雷器安装中心线的垂直偏差不应大于该元件高度的1.5%。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "金属氧化性避雷器有安装精度要求，元件中心线与安装中心线垂直偏差不超元件高度1.5%，此为标准规定。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "1.5%",
        "避雷器",
        "不应"
      ]
    },
    {
      "id": 78,
      "sourceId": "242550",
      "type": "single",
      "stem": "安装在烟囱顶上的避雷针直径不应小于下列数值（）。",
      "images": [],
      "options": [
        "20mm",
        "12mm",
        "10mm"
      ],
      "answer": 0,
      "explanation": "烟囱环境恶劣，需更强防雷能力，直径20mm避雷针通流及机械性能更好，能有效保护烟囱。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "避雷针",
        "不应"
      ]
    },
    {
      "id": 655,
      "sourceId": "243127",
      "type": "judge",
      "stem": "接地线是为了在已停电的设备和线路上意外地出现电压时保证工作人员的重要工具。按规定，接地线必须是截面积25mm2以上裸铜软线制成。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "接地线能在停电设备线路意外带电时保障人员安全，规定其须用 25mm²以上裸铜软线制成，所以表述正确。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "倒闸操作",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "25mm2",
        "接地线",
        "必须"
      ]
    },
    {
      "id": 990,
      "sourceId": "243462",
      "type": "single",
      "stem": "一般变压器在正常运行时，储油柜油位应该在油位计的（）之间位置。",
      "images": [],
      "options": [
        "2/4～3/4",
        "1/4～2/4",
        "1/4～3/4"
      ],
      "answer": 2,
      "explanation": "正常运行时，变压器储油柜油位受温度等影响，处于1/4 - 3/4之间能保证设备安全稳定工作。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "变压器",
        "一般"
      ]
    },
    {
      "id": 721,
      "sourceId": "243193",
      "type": "single",
      "stem": "某10kV变电所采用环网供电，本变电所10kV负荷电流为60A，穿越电流为40A，10kV母线三相短路电流为1000A，则应按（）选择环网柜高压母线截面积。",
      "images": [],
      "options": [
        "100A",
        "1100A",
        "1060A"
      ],
      "answer": 0,
      "explanation": "环网柜高压母线截面积按长期工作电流选，本所负荷与穿越电流之和为100A，以此选截面积。",
      "orig_cat": "电工基础",
      "b1_chapter": "高压开关设备",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "10kV",
        "60A",
        "40A",
        "1000A",
        "短路"
      ]
    },
    {
      "id": 633,
      "sourceId": "243105",
      "type": "single",
      "stem": "尖嘴钳160mm是指（）。",
      "images": [],
      "options": [
        "其绝缘手柄为160mm",
        "其总长度为160mm",
        "其开口160mm"
      ],
      "answer": 1,
      "explanation": "尖嘴钳规格标注的尺寸通常指总长度，160mm即该尖嘴钳从钳头到钳尾的整体长度。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "160mm"
      ]
    },
    {
      "id": 857,
      "sourceId": "243329",
      "type": "single",
      "stem": "手持电动工具按触电保护方式分为（）类。",
      "images": [],
      "options": [
        "2",
        "3",
        "4"
      ],
      "answer": 1,
      "explanation": "手持电动工具按触电保护方式分Ⅰ、Ⅱ、Ⅲ类，共3类，涵盖不同绝缘与接地保护特点。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "触电与急救",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "触电"
      ]
    },
    {
      "id": 302,
      "sourceId": "242774",
      "type": "single",
      "stem": "登高板和绳应能承受（）N的拉力试验。",
      "images": [],
      "options": [
        "1000",
        "1500",
        "2206"
      ],
      "answer": 2,
      "explanation": "登高板和绳按规定需承受2206N拉力试验，这是保障其使用安全、符合相关标准的要求。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "安全用具与防护",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "登高板和绳应",
        "的拉力试验"
      ]
    },
    {
      "id": 657,
      "sourceId": "243129",
      "type": "judge",
      "stem": "接地线应用多股软铜线，其截面应满足装设地点短路电流的要求，长度应满足工作现场需要，接地线应有透明外护层，护层厚度大于1mm。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "多股软铜线作接地线，截面要满足短路电流要求，长度适配现场，有厚1mm以上透明外护层，说法合理。",
      "orig_cat": "电工基础",
      "b1_chapter": "安全技术措施",
      "zone": "numbers",
      "subgroup": "导线截面·高度与机械参数",
      "cluster_key": "验电与接地线",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "1mm",
        "接地线",
        "短路"
      ]
    },
    {
      "id": 83,
      "sourceId": "242555",
      "type": "judge",
      "stem": "按照国家标准，铭牌上除标出变压器名称、型号、产品代号、标准代号、制造厂名、出厂序号、制造年月以外，还需标出变压器的技术参数数据。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "国家标准要求变压器铭牌除基本信息外，还需标注技术参数数据，以完整呈现产品特性供使用参考。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 116,
      "sourceId": "242588",
      "type": "judge",
      "stem": "变压器产品系列是以高压的电压等级区分的，为10kV及以下，20kV、35kV、(66kV)、110kV系列和220kV系列等。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "变压器产品系列常按高压电压等级区分，常见有10kV及以下、20kV、35kV、66kV、110kV、220kV系列等，表述正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "10kV",
        "20kV",
        "35kV",
        "66kV",
        "110kV"
      ]
    },
    {
      "id": 119,
      "sourceId": "242591",
      "type": "judge",
      "stem": "变压器的技术参数一般都标在铭牌上。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "变压器铭牌是重要信息载体，其会标注如容量、电压等技术参数，方便用户了解设备性能。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "变压器",
        "一般"
      ]
    },
    {
      "id": 125,
      "sourceId": "242597",
      "type": "judge",
      "stem": "变压器的效率η为输出的有功功率与输入的有功功率之比的百分数。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "变压器效率定义就是输出有功功率与输入有功功率之比的百分数，此表述符合其定义，所以说法正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 126,
      "sourceId": "242598",
      "type": "judge",
      "stem": "变压器的允许温度主要决定于绕组的绝缘材料。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "变压器绕组绝缘材料耐热性不同，其允许承受温度有别，所以变压器允许温度主要由绕组绝缘材料决定。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 128,
      "sourceId": "242600",
      "type": "judge",
      "stem": "变压器电压高的一侧电流小，电压低的一侧电流大。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "根据功率公式P=UI，变压器两侧功率近似相等，电压高的一侧，为保持功率恒定，电流就小；电压低则电流大。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 129,
      "sourceId": "242601",
      "type": "judge",
      "stem": "变压器定时限过电流保护的动作电流按躲过变压器最大故障电流来整定。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "变压器定时限过电流保护动作电流是按躲过变压器最大负荷电流整定，而非最大故障电流。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "过电流保护",
        "变压器"
      ]
    },
    {
      "id": 131,
      "sourceId": "242603",
      "type": "judge",
      "stem": "变压器额定容量的大小与电压等级也是密切相关的，电压低的容量较大，电压高的容量较小。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "一般是电压等级高的变压器额定容量较大，电压等级低的容量相对较小，与题干表述相反。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 133,
      "sourceId": "242605",
      "type": "judge",
      "stem": "变压器负载运行时，由于变压器内部的阻抗压降，二次电压将随负载电流和负载功率因数的改变而改变。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "变压器负载运行，内部阻抗压降存在，负载电流和功率因数变化会使二次电压因阻抗压降改变而改变。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 135,
      "sourceId": "242607",
      "type": "judge",
      "stem": "变压器内部的高、低压引线是经绝缘套管引到油箱外部的，它起着固定引线和对地绝缘的作用。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "变压器高、低压引线经绝缘套管引到油箱外，绝缘套管可固定引线，其绝缘性能能实现对地绝缘，说法合理。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 137,
      "sourceId": "242609",
      "type": "judge",
      "stem": "变压器套管积垢严重或套管上有大的裂纹和碎片，是绝缘套管闪络和爆炸可能原因之一。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "积垢严重会降低套管绝缘性能，裂纹和碎片破坏绝缘结构，易引发局部放电，从而导致绝缘套管闪络和爆炸。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 143,
      "sourceId": "242615",
      "type": "judge",
      "stem": "变压器运行时，由于绕组和铁芯中产生的损耗转化为热量，必须及时散热，以免变压器过热造成事故。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "变压器运行中绕组和铁芯损耗生热，热量积累会使变压器过热，及时散热可避免事故，此说法合理。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "变压器",
        "必须"
      ]
    },
    {
      "id": 145,
      "sourceId": "242617",
      "type": "judge",
      "stem": "变压器运行巡视应检查储油柜和充油绝缘套管内油面的高度和封闭处有无渗漏油现象，以及油标管内的油色。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "储油柜和充油绝缘套管油面高度、渗漏及油色是变压器运行关键指标，巡视检查这些能保障其安全稳定运行，故该说法正确。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 148,
      "sourceId": "242620",
      "type": "judge",
      "stem": "变压器正常运行时，理想状态是希望流入差动回路的差流为零。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "变压器正常运行时，差动保护原理基于两侧电流平衡，理想情况流入差动回路差流为零，保证保护不误动。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 185,
      "sourceId": "242657",
      "type": "judge",
      "stem": "储油柜位于变压器油箱上方，通过气体继电器与油箱相通。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "储油柜在变压器油箱上方，它与油箱通过气体继电器相连通，能保证变压器油体积变化时正常运行，故该描述正确。",
      "orig_cat": "电器与设备",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 223,
      "sourceId": "242695",
      "type": "judge",
      "stem": "单相变压器一、二次侧感应电势之比等于一、二次侧绕组匝数之比。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "根据变压器感应电势公式，单相变压器一、二次侧感应电势与匝数成正比，故一、二次侧感应电势之比等于匝数之比。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 236,
      "sourceId": "242708",
      "type": "judge",
      "stem": "当变压器的温度达到稳定时的温升为稳定温升。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "变压器温度稳定时，其与周围环境温度差值即温升也稳定，此温升就是稳定温升，所以表述正确。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 237,
      "sourceId": "242709",
      "type": "judge",
      "stem": "当变压器的油温变化时，其体积会膨胀或收缩。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "变压器油有热胀冷缩特性，油温升高体积膨胀，油温降低体积收缩，所以油温变化时其体积会相应改变。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 238,
      "sourceId": "242710",
      "type": "judge",
      "stem": "当变压器二次侧开路，一次侧施加电压使其电流达到额定值，此时变压器从电源吸取的功率即为短路损耗。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "二次侧开路、一次侧达额定电流时吸取功率是空载损耗，短路损耗是二次侧短路、一次侧达额定电流时功率。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "变压器",
        "短路"
      ]
    },
    {
      "id": 267,
      "sourceId": "242739",
      "type": "judge",
      "stem": "当两个线圈放得很近，或两个线圈同绕在一个铁芯上时，如果其中一个线圈中电流变化，在另一个线圈中产生的感应电动势称为互感电动势。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "两个线圈靠近或共绕铁芯，一个线圈电流变化会使穿过另一线圈磁通量改变，进而产生互感电动势，说法正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "当两个线圈放",
        "或两个线圈同"
      ]
    },
    {
      "id": 268,
      "sourceId": "242740",
      "type": "judge",
      "stem": "当启动变压器所带的大容量动力设备时，负载电流变大，会使变压器声音加大。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "启动大容量动力设备，负载电流增大，使变压器铁芯振动加剧、绕组受电磁力变化，故而变压器声音会加大。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 272,
      "sourceId": "242744",
      "type": "judge",
      "stem": "当散发的热量与产生的热量相等时，变压器各部件的温度达到稳定，不再升高。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "热量收支平衡是温度稳定的条件，变压器散发与产生热量相等时，无额外热量使温度上升，故温度稳定。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 281,
      "sourceId": "242753",
      "type": "judge",
      "stem": "当系统短路或接地时，通过很大的短路电流，变压器会产生很大的噪音。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "短路或接地时大短路电流使变压器绕组受电磁力冲击振动，引发铁芯等部件共振，故而产生很大噪音。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器",
        "短路"
      ]
    },
    {
      "id": 382,
      "sourceId": "242854",
      "type": "judge",
      "stem": "电流速断保护和重瓦斯保护均不能反映变压器绕组的匝间短路故障。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "重瓦斯保护能反映变压器绕组匝间短路故障，当匝间短路产生气体使瓦斯继电器动作，所以此说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "瓦斯保护",
        "电流速断",
        "变压器",
        "短路",
        "不能"
      ]
    },
    {
      "id": 419,
      "sourceId": "242891",
      "type": "judge",
      "stem": "电压调整率是指变压器二次电压变化的程度大小，是衡量变压器供电质量的数据。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电压调整率反映变压器二次电压变化程度，能体现输出电压稳定性，是衡量供电质量的重要数据。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 483,
      "sourceId": "242955",
      "type": "judge",
      "stem": "对于中、小容量变压器，可以装设单独的电流速断保护，作为变压器相间短路故障的主保护。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "中、小容量变压器中，单独电流速断保护能快速切除相间短路故障，满足主保护要求，故可作相间短路主保护。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "电流速断",
        "变压器",
        "短路",
        "可以"
      ]
    },
    {
      "id": 535,
      "sourceId": "243007",
      "type": "judge",
      "stem": "高压电动机发生定子绕组的相间短路故障后，必须将其切除。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "定子绕组相间短路会引发严重发热、损坏设备甚至危及安全，为保护电机及系统，必须切除故障高压电动机。",
      "orig_cat": "电器与设备",
      "b1_chapter": "电机与照明",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "短路",
        "必须",
        "后"
      ]
    },
    {
      "id": 538,
      "sourceId": "243010",
      "type": "judge",
      "stem": "高压电动机纵差动保护工作原理与变压器纵差动保护相似。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "二者均基于基尔霍夫电流定律，比较被保护设备各侧电流大小和相位，原理本质相同，故高压电动机纵差动与变压器相似。",
      "orig_cat": "电器与设备",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "差动保护",
        "变压器"
      ]
    },
    {
      "id": 596,
      "sourceId": "243068",
      "type": "judge",
      "stem": "过电流保护是变压器内部故障的后备保护。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "过电流保护可在变压器内部故障主保护拒动时动作，能作为后备保障变压器安全，所以是内部故障后备保护。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "过电流保护",
        "变压器",
        "后"
      ]
    },
    {
      "id": 714,
      "sourceId": "243186",
      "type": "judge",
      "stem": "零序保护能反映中性点直接接地变压器内部的各种接地故障。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "中性点直接接地变压器内部接地故障会产生零序电流，零序保护基于此原理，能灵敏反映此类故障。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "中性点",
        "变压器"
      ]
    },
    {
      "id": 744,
      "sourceId": "243216",
      "type": "judge",
      "stem": "配电变压器三相电压不平衡的原因之一是绕组局部短路。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "绕组局部短路会使故障相电阻改变，电流异常，导致三相阻抗和电流差异，进而造成配电变压器三相电压不平衡。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器",
        "短路"
      ]
    },
    {
      "id": 755,
      "sourceId": "243227",
      "type": "judge",
      "stem": "气体绝缘变压器为在密封的箱壳内充以SF6(六氟化硫)气体代替绝缘油，利用SF6气体作为变压器的绝缘介质和冷却介质。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "气体绝缘变压器就是在密封箱壳内用SF6气体替代绝缘油，该气体兼具绝缘与冷却作用，所以描述正确。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器",
        "SF6"
      ]
    },
    {
      "id": 762,
      "sourceId": "243234",
      "type": "judge",
      "stem": "轻瓦斯动作后，表明内部发生严重故障，会跳断开变压器各侧的断路器。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "轻瓦斯动作是因变压器内有轻微故障或空气进入等，并非严重故障，也不会跳开各侧断路器。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "断路器",
        "变压器",
        "后"
      ]
    },
    {
      "id": 797,
      "sourceId": "243269",
      "type": "judge",
      "stem": "三相变压器绕组，有星形连接，三角形连接或曲折形连接三种接线。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "三相变压器绕组常见接线方式确有星形、三角形、曲折形连接三种，这是基本电气知识。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 847,
      "sourceId": "243319",
      "type": "judge",
      "stem": "使用万用表电阻档能够测量变压器的线圈电阻。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "万用表电阻档测变压器线圈电阻有局限，因线圈电阻小，测量误差大，难以准确反映其实际状态。",
      "orig_cat": "电器与设备",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 863,
      "sourceId": "243335",
      "type": "judge",
      "stem": "所谓额定容量指:在变压器铭牌所规定的额定状态下，变压器二次侧的输出能力(kVA)。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "额定容量就是变压器在铭牌规定额定状态下，二次侧能输出的能力，单位为kVA，所以描述正确。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 880,
      "sourceId": "243352",
      "type": "judge",
      "stem": "铜损是指变压器的铁芯损耗，是变压器的固有损耗，在额定电压下，它是一个恒定量，并随实际运行电压成正比变化，是鉴别变压器能耗的重要指标。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "铜损是变压器绕组电阻产生的损耗，铁芯损耗叫铁损，题干对铜损定义表述错误。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 885,
      "sourceId": "243357",
      "type": "judge",
      "stem": "瓦斯保护的主要元件为气体继电器，将它安装在变压器油箱和油枕之间的联接管道中，并要注意使气体继电器上的箭头指向油枕的一侧。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "气体继电器是瓦斯保护主要元件，装在油箱与油枕连接管中，箭头指向油枕侧利于准确反映气体情况。",
      "orig_cat": "电器与设备",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "瓦斯保护",
        "变压器"
      ]
    },
    {
      "id": 907,
      "sourceId": "243379",
      "type": "judge",
      "stem": "为了便于监视运行中变压器各部件的温度，规定以上层油温为允许温度。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "上层油温能反映变压器内部发热情况，且易测量，所以规定以其为允许温度来监视各部件温度。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 915,
      "sourceId": "243387",
      "type": "judge",
      "stem": "为了限制大电流接地系统的单相接地短路电流，可采用部分变压器中性点接地的运行方式。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "部分变压器中性点接地运行方式主要是为限制不对称短路电流，而非专门限制单相接地短路电流，表述错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "中性点",
        "变压器",
        "短路"
      ]
    },
    {
      "id": 958,
      "sourceId": "243430",
      "type": "judge",
      "stem": "箱式变电站所使用的变压器一般采用S11型及以上节能型变压器。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "S11型及以上节能型变压器能耗低、效率高，箱式变电站采用可降低损耗、节约能源，符合使用需求。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "变压器",
        "一般"
      ]
    },
    {
      "id": 1005,
      "sourceId": "243477",
      "type": "judge",
      "stem": "一相绕组的匝间短路属于高压电动机的故障。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "一相绕组匝间短路破坏电动机电磁平衡，影响性能与安全，是高压电动机常见故障情形。",
      "orig_cat": "电器与设备",
      "b1_chapter": "电机与照明",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "短路"
      ]
    },
    {
      "id": 1090,
      "sourceId": "243562",
      "type": "judge",
      "stem": "用钳表测量电流时，尽量将导线置于钳口铁芯中间，以减少测量误差。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "将导线置于钳口铁芯中间，能使磁场分布更均匀稳定，减少外界干扰，让测量更准确，可降低测量误差。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "用钳表测量电",
        "尽量将导线置"
      ]
    },
    {
      "id": 1111,
      "sourceId": "243583",
      "type": "judge",
      "stem": "由于铁芯为变压器的磁路，所以其材料要求导磁性能好，才能使铁损小。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "铁芯作为磁路，导磁性能好可让磁通更易通过，减少磁滞和涡流损耗，从而降低铁损，说法合理。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 1114,
      "sourceId": "243586",
      "type": "judge",
      "stem": "油浸变压器的故障分为油箱内和油箱外两种。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "油浸变压器故障从位置区分，确实分为油箱内如绕组故障、油箱外如套管故障这两种，所以描述正确。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 1115,
      "sourceId": "243587",
      "type": "judge",
      "stem": "油浸变压器的油箱结构，根据变压器的大小分为吊器身式油箱和吊箱壳式油箱两种。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "油浸变压器油箱结构依大小分吊器身式和吊箱壳式两种，这是常见分类方式，符合实际情况。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 1116,
      "sourceId": "243588",
      "type": "judge",
      "stem": "油浸变压器的油箱漏油造成油面降低属于油浸变压器的异常。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "油浸变压器正常运行需油位稳定，油箱漏油致油面降低，影响绝缘和散热等，故属于异常情况。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 1117,
      "sourceId": "243589",
      "type": "judge",
      "stem": "油浸绝缘变压器具有防火、防爆、无燃烧危险，绝缘性能好等优点，缺点是过载能力稍差。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "油浸绝缘变压器含可燃绝缘油，有火灾爆炸风险，并非防火防爆，所以“具有防火、防爆”表述错误。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "变压器",
        "过载",
        "防爆"
      ]
    },
    {
      "id": 1119,
      "sourceId": "243591",
      "type": "judge",
      "stem": "油箱是油浸式变压器的外壳，变压器的器身置于油箱内，箱内灌满变压器油。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "油浸式变压器中，油箱作为外壳，其器身置于箱内，且为满足绝缘、散热等需求，箱内会灌满变压器油。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 1159,
      "sourceId": "243631",
      "type": "judge",
      "stem": "在电力系统中，对于供电距离太长、线路导线截面太小、变压级数太多等引起的电压下降，可采用调整变压器分接头降低线路阻抗等方法解决。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "调整变压器分接头可改变输出电压，降低线路阻抗能减少电压损失，能解决因供电等因素导致的电压下降问题。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 1187,
      "sourceId": "243659",
      "type": "judge",
      "stem": "在负载高峰及冬季时，为保证绝缘及寿命不受影响，配电变压器可适当过负载运行。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "负载高峰及冬季时，环境温度低利于散热，适当过负载运行对变压器绝缘及寿命影响小，可保证相关指标不受大影响。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 1219,
      "sourceId": "243691",
      "type": "judge",
      "stem": "在使用变压器时，要注意绕组的正确连接方式，否则变压器不仅不能正常工作，甚至会烧坏变压器。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "变压器绕组连接方式影响其电磁特性与电压、电流关系，连接错误会使工作异常，严重时会因过热烧坏。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "变压器",
        "仅",
        "不能",
        "正确"
      ]
    },
    {
      "id": 1232,
      "sourceId": "243704",
      "type": "judge",
      "stem": "在油浸变压器内部发生故障产生气体时，瓦斯保护动作，接通信号或跳闸，以保护变压器。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "油浸变压器内部故障产生气体，瓦斯保护能感知，可接通信号或跳闸，起到保护变压器作用。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "瓦斯保护",
        "变压器"
      ]
    },
    {
      "id": 1233,
      "sourceId": "243705",
      "type": "judge",
      "stem": "在油浸式变压器油箱内发生故障时，短路电流产生的电弧使变压器油和绝缘材料分解，产生大量气体，从油箱向油枕流动，能反应这种气流与油流而动作的保护称为瓦斯保护。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "油浸式变压器油箱故障时，电弧分解油和材料产气，气流油流向油枕，能反应此情况动作的保护就是瓦斯保护。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "瓦斯保护",
        "变压器",
        "短路"
      ]
    },
    {
      "id": 1302,
      "sourceId": "243774",
      "type": "judge",
      "stem": "重复接地，是指将变压器零线(三相四线制供电系统中的零干线)多点接地。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "重复接地就是在三相四线制供电系统里，把变压器零线（零干线）进行多点接地，以增强系统安全性。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "重复接地",
        "变压器"
      ]
    },
    {
      "id": 1312,
      "sourceId": "243784",
      "type": "judge",
      "stem": "纵差动保护能反映变压器的一切故障及异常运行。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "纵差动保护主要反映变压器内部相间短路等故障，对一些轻微匝间短路、接地等异常运行可能不灵敏，并非能反映一切情况。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "差动保护",
        "变压器"
      ]
    },
    {
      "id": 1405,
      "sourceId": "288735",
      "type": "judge",
      "stem": "配电变压器或低压发电机中性点通过接地装置与大地相连，即为工作接地。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "电器与设备",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "中性点",
        "变压器"
      ]
    },
    {
      "id": 1410,
      "sourceId": "288740",
      "type": "judge",
      "stem": "双绕组变压器的额定容量即为绕组的额定容量。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 7,
      "sourceId": "242479",
      "type": "single",
      "stem": "（）仪表由固定的线圈，可转动的铁芯及转轴、游丝、指针、机械调零机构等组成。",
      "images": [],
      "options": [
        "磁电式",
        "电磁式",
        "感应式"
      ],
      "answer": 1,
      "explanation": "电磁式仪表结构包含固定线圈、可转动铁芯及转轴、游丝、指针、机械调零机构，所以答案是它。",
      "orig_cat": "电器与设备",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "仪表由固定的",
        "可转动的铁芯"
      ]
    },
    {
      "id": 113,
      "sourceId": "242585",
      "type": "single",
      "stem": "变压器、电动机、发电机等的铁芯，以及电磁铁等都采用（）磁性物质。",
      "images": [],
      "options": [
        "反",
        "顺",
        "铁"
      ],
      "answer": 2,
      "explanation": "铁磁性物质具有高磁导率、易磁化等特性，能增强磁场，适合变压器等设备提升性能和效率。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 114,
      "sourceId": "242586",
      "type": "single",
      "stem": "变压器保护属于按（）分类。",
      "images": [],
      "options": [
        "被保护的对象",
        "保护原理",
        "保护所起作用"
      ],
      "answer": 0,
      "explanation": "变压器保护是针对变压器这一具体对象设置的，按被保护对象分类，能明确其保护目标为变压器。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 120,
      "sourceId": "242592",
      "type": "single",
      "stem": "变压器的冷却装置是起（）的装置，根据变压器容量大小不同，采用不同的冷却装置。",
      "images": [],
      "options": [
        "导电作用",
        "绝缘作用",
        "散热作用"
      ],
      "answer": 2,
      "explanation": "变压器运行会发热，冷却装置通过特定方式带走热量，防止温度过高损坏设备，其主要作用就是散热。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器",
        "不同"
      ]
    },
    {
      "id": 122,
      "sourceId": "242594",
      "type": "single",
      "stem": "变压器的损耗包括（）和铜损。",
      "images": [],
      "options": [
        "线损",
        "铁损",
        "磁损"
      ],
      "answer": 1,
      "explanation": "变压器损耗分铁损和铜损，铁损由铁芯交变磁通产生，铜损是绕组电阻发热所致，故选铁损B。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 123,
      "sourceId": "242595",
      "type": "single",
      "stem": "变压器的铁芯是（）部分。",
      "images": [],
      "options": [
        "磁路",
        "电路",
        "开路"
      ],
      "answer": 0,
      "explanation": "变压器铁芯由导磁材料构成，为交变磁通提供闭合路径，是磁路关键部分，能增强电磁转换效率。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 124,
      "sourceId": "242596",
      "type": "single",
      "stem": "变压器的铁芯一般采用（）叠制而成。",
      "images": [],
      "options": [
        "硅铁片",
        "铜钢片",
        "硅钢片"
      ],
      "answer": 2,
      "explanation": "硅钢片有良好导磁性和低损耗特性，能减少变压器在运行时的能量损失，所以铁芯一般用其叠制。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "变压器",
        "一般"
      ]
    },
    {
      "id": 136,
      "sourceId": "242608",
      "type": "single",
      "stem": "变压器是一种（）的电气设备，它利用电磁感应原理将一种电压等级的交流电转变成同频率的另一种电压等级的交流电。",
      "images": [],
      "options": [
        "滚动",
        "运动",
        "静止"
      ],
      "answer": 2,
      "explanation": "变压器由铁芯和绕组等构成，工作时无机械转动部件，是静止的，能靠电磁感应转换电压。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 138,
      "sourceId": "242610",
      "type": "single",
      "stem": "变压器铁芯的结构一般分为（）和壳式两类。",
      "images": [],
      "options": [
        "角式",
        "圆式",
        "心式"
      ],
      "answer": 2,
      "explanation": "变压器铁芯结构主要分两类，除壳式外就是心式，角式、圆式并非常见铁芯结构分类。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "变压器",
        "一般"
      ]
    },
    {
      "id": 139,
      "sourceId": "242611",
      "type": "single",
      "stem": "变压器型号中除要把相数等分类特征表达出来外，还需标记（）、额定容量。",
      "images": [],
      "options": [
        "最小容量",
        "高压绕组额定电压等级",
        "低压绕组额定电压等级"
      ],
      "answer": 1,
      "explanation": "变压器高压侧与电网相连，高压绕组额定电压等级对其性能和适配性关键，型号标记需体现此与额定容量等信息。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 142,
      "sourceId": "242614",
      "type": "single",
      "stem": "变压器油的作用是（）。",
      "images": [],
      "options": [
        "导电和冷却",
        "绝缘和升温",
        "绝缘和冷却"
      ],
      "answer": 2,
      "explanation": "变压器油有良好绝缘性，可阻止部件间短路；还具散热功能，能带走热量，起到绝缘和冷却作用。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 144,
      "sourceId": "242616",
      "type": "single",
      "stem": "变压器运行时各部件的温度是不同的，（）温度最高。",
      "images": [],
      "options": [
        "铁芯",
        "变压器油",
        "绕组"
      ],
      "answer": 2,
      "explanation": "绕组中有电流通过会产生铜损发热，且其电阻热效应明显，相比铁芯、变压器油，绕组温度最高。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器",
        "不同"
      ]
    },
    {
      "id": 147,
      "sourceId": "242619",
      "type": "single",
      "stem": "变压器匝数多的一侧电流（）。",
      "images": [],
      "options": [
        "大",
        "小",
        "一样"
      ],
      "answer": 1,
      "explanation": "根据变压器功率守恒，P=UI，匝数多电压高，功率一定时，电压与电流成反比，故匝数多一侧电流小。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 199,
      "sourceId": "242671",
      "type": "single",
      "stem": "从发电厂到用户的供电过程包括发电机升压变压器、（）、降压变压器配电线路等。",
      "images": [],
      "options": [
        "变电线",
        "输电线路",
        "发电线"
      ],
      "answer": 1,
      "explanation": "发电厂经升压后需通过输电线路将电远距离输送，再经降压等到用户，A、C表述不准确。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 201,
      "sourceId": "242673",
      "type": "single",
      "stem": "从区域变电所到用户变电所或城乡电力变压器之间的线路，是用于分配电能的，称为（）。",
      "images": [],
      "options": [
        "配电线路",
        "所用电线路",
        "输电线路"
      ],
      "answer": 0,
      "explanation": "区域变电所到用户变电所或变压器间线路用于分配电能，此功能的线路定义为配电线路。",
      "orig_cat": "电器与设备",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 222,
      "sourceId": "242694",
      "type": "single",
      "stem": "单相变压器多为（），通常为少维护的密封式，与同容量三相变压器相比，空载损耗和负载损耗都小，特别适用于小负荷分布分散且无三相负荷区域。",
      "images": [],
      "options": [
        "地下式",
        "地面式",
        "柱上式"
      ],
      "answer": 2,
      "explanation": "单相变压器多为柱上式，安装在电杆上，适合小负荷分散区，密封少维护，空载及负载损耗小。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 224,
      "sourceId": "242696",
      "type": "single",
      "stem": "单相电度表主要由一个可转动铝盘和分别绕在不同铁芯上的一个（）和一个电流线圈组成。",
      "images": [],
      "options": [
        "电压线圈",
        "电压互感器",
        "电阻"
      ],
      "answer": 0,
      "explanation": "单相电度表靠电压与电流作用使铝盘转动计量电能，需电压线圈与电流线圈，所以选电压线圈。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "不同"
      ]
    },
    {
      "id": 239,
      "sourceId": "242711",
      "type": "single",
      "stem": "当变压器负载一定(即损耗不变)，而周围环境温度不同时，变压器的实际温度就（）。",
      "images": [],
      "options": [
        "恒定",
        "不同",
        "上升"
      ],
      "answer": 1,
      "explanation": "变压器负载损耗不变，但周围环境温度不同，热交换情况不同，会使变压器实际温度不同。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器",
        "不同",
        "同时"
      ]
    },
    {
      "id": 240,
      "sourceId": "242712",
      "type": "single",
      "stem": "当变压器过负载时，一般会发出（）。",
      "images": [],
      "options": [
        "很高且沉重的嗡嗡声",
        "很轻且细微的嗡嗡声",
        "很高且沉重的沸腾声"
      ],
      "answer": 0,
      "explanation": "变压器过负载时，电流增大，铁芯振动加剧，导致发出很高且沉重嗡嗡声，而轻细微嗡嗡声正常，沸腾声并非过负载典型表现。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "变压器",
        "一般"
      ]
    },
    {
      "id": 262,
      "sourceId": "242734",
      "type": "single",
      "stem": "当负荷较大，而且有很多重要负荷的用户，通常采用（）的总降压变电所的电气主接线。",
      "images": [],
      "options": [
        "单电源进线两台变压器",
        "双电源进线单台变压器",
        "双电源进线两台变压器"
      ],
      "answer": 2,
      "explanation": "双电源进线可保障供电可靠性，两台变压器能满足较大负荷需求，适应有很多重要负荷的用户。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "而且有很多重",
        "要负荷的用户"
      ]
    },
    {
      "id": 327,
      "sourceId": "242799",
      "type": "single",
      "stem": "电力变压器按照（）可以分为油浸式和干式两种。",
      "images": [],
      "options": [
        "原理",
        "用途",
        "冷却介质"
      ],
      "answer": 2,
      "explanation": "电力变压器按冷却介质分，用变压器油冷却为油浸式，以空气等冷却为干式，故按冷却介质可分油浸式和干式。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器",
        "可以"
      ]
    },
    {
      "id": 474,
      "sourceId": "242946",
      "type": "single",
      "stem": "对于交叠式绕组变压器，为了（），通常将低压绕组靠近铁轭。",
      "images": [],
      "options": [
        "增加冷却效果",
        "减少绝缘距离",
        "提高低压绕组电磁耦合效果"
      ],
      "answer": 1,
      "explanation": "低压绕组电压低，靠近铁轭可减少其与铁轭间绝缘距离，降低成本、缩小体积，利于变压器设计制造。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 708,
      "sourceId": "243180",
      "type": "single",
      "stem": "连接于线路（）的变压器称为降压变压器，其一次侧额定电压与输变电线路的电压等级相同。",
      "images": [],
      "options": [
        "始端",
        "终端",
        "中间端"
      ],
      "answer": 1,
      "explanation": "线路终端电压高于用户所需，降压变压器接终端，将高电压降为合适值，一次侧与线路电压等级同。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 746,
      "sourceId": "243218",
      "type": "single",
      "stem": "配电变压器通过增加铁芯截面积以降低磁通密度，从而降低了（）。",
      "images": [],
      "options": [
        "空载损耗",
        "输出功率",
        "输入功率"
      ],
      "answer": 0,
      "explanation": "增加铁芯截面积降低磁通密度，使铁芯中磁滞和涡流损耗减小，而空载损耗主要是铁芯损耗，故降低了空载损耗。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 747,
      "sourceId": "243219",
      "type": "single",
      "stem": "配电变压器油质劣化后，变压器油变为（）色。",
      "images": [],
      "options": [
        "深黄",
        "红",
        "绿"
      ],
      "answer": 0,
      "explanation": "配电变压器油质劣化后，内部杂质增多、氧化加剧，颜色会变深，由浅黄变为深黄。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器",
        "后"
      ]
    },
    {
      "id": 765,
      "sourceId": "243237",
      "type": "single",
      "stem": "绕组是变压器的（）部分，一般用绝缘纸包的铜线绕制而成。",
      "images": [],
      "options": [
        "电路",
        "磁路",
        "油路"
      ],
      "answer": 0,
      "explanation": "绕组在变压器中用于构成电流通路，实现电能传输与转换，属电路部分，由绝缘铜线绕制。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "变压器",
        "一般"
      ]
    },
    {
      "id": 782,
      "sourceId": "243254",
      "type": "single",
      "stem": "容量在10000kVA及以上的变压器当采用电流速断保护灵敏度不能满足要求时，应装设（）。",
      "images": [],
      "options": [
        "过电流保护",
        "低电压保护",
        "电流纵差动保护"
      ],
      "answer": 2,
      "explanation": "电流速断保护灵敏度不足时，电流纵差动保护能快速、灵敏切除变压器内部故障，适用于10000kVA及以上变压器。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "10000kV",
        "电流速断",
        "变压器",
        "不能"
      ]
    },
    {
      "id": 787,
      "sourceId": "243259",
      "type": "single",
      "stem": "如果忽略变压器的内损耗，可认为变压器二次输出功率（）变压器一次输入功率。",
      "images": [],
      "options": [
        "大于",
        "等于",
        "小于"
      ],
      "answer": 1,
      "explanation": "忽略内损耗时，变压器无能量损失，输入能量全部输出，故二次输出功率等于一次输入功率。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 794,
      "sourceId": "243266",
      "type": "single",
      "stem": "若变压器（），可以在油箱外壁上焊接散热管，以增大散热面积。",
      "images": [],
      "options": [
        "小容量",
        "容量稍大些",
        "25000kVA及以上"
      ],
      "answer": 1,
      "explanation": "小容量变压器无需额外散热管，25000kVA及以上有更复杂散热方式，容量稍大些适合用焊接散热管增大面积。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "变压器",
        "可以"
      ]
    },
    {
      "id": 911,
      "sourceId": "243383",
      "type": "single",
      "stem": "为了供给稳定的电压、控制电力潮流或调节负载电流，均需对变压器进行（）调整。",
      "images": [],
      "options": [
        "电压",
        "电流",
        "有功"
      ],
      "answer": 0,
      "explanation": "变压器调整目的是供给稳定电压等，电压调整可达成控制潮流、调节负载电流等功能，所以要进行电压调整。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 918,
      "sourceId": "243390",
      "type": "single",
      "stem": "我国电力变压器常用的绝缘材料等级为（）级。",
      "images": [],
      "options": [
        "A级",
        "B级",
        "C级"
      ],
      "answer": 0,
      "explanation": "我国电力变压器常用A级绝缘材料，其耐热温度合适、性能稳定、成本合理，能较好满足变压器运行需求。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 927,
      "sourceId": "243399",
      "type": "single",
      "stem": "下列关于电力变压器能否转变直流电的电压的说法，正确的是（）。",
      "images": [],
      "options": [
        "变压器可以转变直流电的电压，但转变效果不如交流电好",
        "变压器不能转变直流电的电压",
        "变压器可以转变直流电的电压"
      ],
      "answer": 1,
      "explanation": "变压器靠电磁感应变压，直流电电流恒定，磁场不变化，无法产生感应电动势，不能转变其电压。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器",
        "正确"
      ]
    },
    {
      "id": 957,
      "sourceId": "243429",
      "type": "single",
      "stem": "箱式变电站的特点是将小型变电站的高压电气设备、（）、低压控制设备等组合在一起，在工厂内成套生产组装成箱式整体结构。",
      "images": [],
      "options": [
        "发电机",
        "变压器",
        "电动机"
      ],
      "answer": 1,
      "explanation": "箱式变电站要实现电压转换，变压器是核心设备，它与高低压设备组合成箱式整体，故选B。",
      "orig_cat": "其他",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "箱式变电站的",
        "特点是将小型"
      ]
    },
    {
      "id": 961,
      "sourceId": "243433",
      "type": "single",
      "stem": "消弧线圈实际是一个铁芯线圈，其电阻很小，（）很大。",
      "images": [],
      "options": [
        "电阻",
        "电抗",
        "电容"
      ],
      "answer": 1,
      "explanation": "消弧线圈为铁芯线圈，电阻小，其电感产生的感抗属电抗，正常运行时电抗大，故此处填电抗。",
      "orig_cat": "电器与设备",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "消弧线圈"
      ]
    },
    {
      "id": 963,
      "sourceId": "243435",
      "type": "single",
      "stem": "小李发现运行中的某配电变压器发出连续的嗡嗡声比平常加重，二次电压和油温正常，并且负荷没有突变现象，分析该情况可能原因是（）。",
      "images": [],
      "options": [
        "变压器内部铁芯松动",
        "变压器的内部有绝缘击穿",
        "分接开关故障"
      ],
      "answer": 0,
      "explanation": "运行中变压器嗡嗡声加重，二次电压、油温及负荷正常，铁芯松动会使振动加剧，引发声音异常。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器",
        "没有"
      ]
    },
    {
      "id": 1087,
      "sourceId": "243559",
      "type": "single",
      "stem": "用环氧树脂浇注或缠绕作包封的变压器称为（）。",
      "images": [],
      "options": [
        "气体绝缘干式变压器",
        "环氧树脂干式变压器",
        "油浸式变压器"
      ],
      "answer": 1,
      "explanation": "环氧树脂浇注或缠绕包封是环氧树脂干式变压器特征，以此工艺制造的变压器就叫该类型。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 1160,
      "sourceId": "243632",
      "type": "single",
      "stem": "在电力系统中，用得较多的限制短路电流的方法有，（）、采用分裂绕组变压器和分段电抗器、采用线路电抗器、采用微机保护及综合自动化装置等。",
      "images": [],
      "options": [
        "选择合适的接线方式",
        "真空断路器",
        "并联电容器"
      ],
      "answer": 0,
      "explanation": "选择合适接线方式可改变系统阻抗，有效限制短路电流，而真空断路器、并联电容器无此主要作用。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器",
        "短路"
      ]
    },
    {
      "id": 1196,
      "sourceId": "243668",
      "type": "single",
      "stem": "在降压变电所内，为了限制中压和低压配电装置中的短路电流，可采用变压器低压侧（）方式。",
      "images": [],
      "options": [
        "并列运行",
        "分列或并列运行",
        "分列运行"
      ],
      "answer": 2,
      "explanation": "变压器低压侧分列运行可使供电系统阻抗增大，有效限制中压和低压配电装置短路电流，并列运行则相反。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器",
        "短路"
      ]
    },
    {
      "id": 1303,
      "sourceId": "243775",
      "type": "single",
      "stem": "重瓦斯动作后，跳开变压器（）断路器。",
      "images": [],
      "options": [
        "高压侧",
        "两侧",
        "低压侧"
      ],
      "answer": 1,
      "explanation": "重瓦斯动作表明变压器内部有严重故障，跳开两侧断路器可迅速切断电源，防止故障扩大。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "断路器",
        "变压器",
        "后"
      ]
    },
    {
      "id": 1378,
      "sourceId": "288708",
      "type": "single",
      "stem": "变压器的额定电压是指（）。",
      "images": [],
      "options": [
        "变压器低压侧线电压（有效值）",
        "变压器高压侧线电压（有效值）",
        "变压器高压侧相电压（有效值）"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 1379,
      "sourceId": "288709",
      "type": "single",
      "stem": "变压器套管由带电部分和绝缘部分组成，带电部分一般是导电杆、导电管、电缆或（）。",
      "images": [],
      "options": [
        "铜排",
        "铝排",
        "铁排"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "变压器",
        "一般"
      ]
    },
    {
      "id": 1386,
      "sourceId": "288716",
      "type": "single",
      "stem": "当变压器绝缘材料的工作温度（）允许值时，其使用寿命将缩短。",
      "images": [],
      "options": [
        "超过",
        "等于",
        "低于"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 1389,
      "sourceId": "288719",
      "type": "single",
      "stem": "电力变压器利用电磁感应原理将（）。",
      "images": [],
      "options": [
        "一种电压等级的交流电转变为另一种频率的同一电压等级的交流电",
        "一种电压等级的交流电转变为另一种频率的另一种电压等级的交流电",
        "一种电压等级的交流电转变为同频率的另一种电压等级的交流电"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "电器与设备",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 180,
      "sourceId": "242652",
      "type": "judge",
      "stem": "充油电流互感器运行前应检查外观清洁，油量充足，无渗漏油现象。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "充油电流互感器运行前外观清洁、油量充足且无渗漏油是正常运行基础，检查这些可保障其性能与安全，所以运行前需如此检查。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电流互感器",
      "trap_tags": [],
      "highlight_terms": [
        "电流互感器"
      ]
    },
    {
      "id": 367,
      "sourceId": "242839",
      "type": "judge",
      "stem": "电流互感器不得与电压互感器二次侧互相连接，以免造成电流互感器近似开路，出现高电压的危险。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电流互感器与电压互感器二次侧连接，会使电流互感器近似开路，磁势失衡产生高电压，有危险，故说法正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电流互感器",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "电流互感器",
        "电压互感器",
        "不得"
      ]
    },
    {
      "id": 369,
      "sourceId": "242841",
      "type": "judge",
      "stem": "电流互感器的一次线圈并联接入被测电路，二次线圈与测量仪表连接，一、二次线圈极性应正确。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电流互感器一次线圈应串联接入被测电路，并非并联，所以“一次线圈并联接入”说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电流互感器",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "电流互感器",
        "正确"
      ]
    },
    {
      "id": 371,
      "sourceId": "242843",
      "type": "judge",
      "stem": "电流互感器二次绕组、铁芯和外壳都必须可靠接地，以防止一、二次线圈绝缘击穿时，一次侧的高压窜入二次侧，危及人身和设备的安全。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电流互感器一、二次线圈绝缘若击穿，一次高压会窜入二次侧。二次绕组等接地可保障人身与设备安全，故说法正确。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电流互感器",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "电流互感器",
        "必须"
      ]
    },
    {
      "id": 376,
      "sourceId": "242848",
      "type": "judge",
      "stem": "电流互感器运行前应检查套管无裂纹、破损现象。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电流互感器运行前需确保各部件正常，套管有裂纹、破损会影响性能及安全，所以要检查其无此类现象。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电流互感器",
      "trap_tags": [],
      "highlight_terms": [
        "电流互感器"
      ]
    },
    {
      "id": 377,
      "sourceId": "242849",
      "type": "judge",
      "stem": "电流互感器运行时，需定期检查各接头有无过热及打火现象，螺栓有无松动，有无异常气味。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电流互感器运行中，接头过热、打火、螺栓松动及异常气味都可能引发故障，定期检查可保障其安全稳定运行。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电流互感器",
      "trap_tags": [],
      "highlight_terms": [
        "电流互感器"
      ]
    },
    {
      "id": 378,
      "sourceId": "242850",
      "type": "judge",
      "stem": "电流互感器在运行中损坏需要更换时，应选用参数一致的电流互感器，并测试合格。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "运行中换电流互感器，选参数一致可保证匹配，测试合格能确保性能，如此操作可保障设备正常运行。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电流互感器",
      "trap_tags": [],
      "highlight_terms": [
        "电流互感器"
      ]
    },
    {
      "id": 798,
      "sourceId": "243270",
      "type": "judge",
      "stem": "三相电度表应按正相序接线，经电流互感器接线极性错误也不影响测量结果。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "三相电度表按正相序接线，经电流互感器接线极性错误会使电流方向改变，导致电度表计量不准，影响测量结果。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电流互感器",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "电流互感器",
        "错误"
      ]
    },
    {
      "id": 1109,
      "sourceId": "243581",
      "type": "judge",
      "stem": "由于容量变化而需要成组更换电流互感器时，应重新审核继电保护整定值及计量仪表的倍率。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电流互感器容量变化会影响二次电流，导致保护动作值和计量倍率改变，故需重新审核整定值和倍率。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电流互感器",
      "trap_tags": [],
      "highlight_terms": [
        "电流互感器",
        "继电保护"
      ]
    },
    {
      "id": 368,
      "sourceId": "242840",
      "type": "single",
      "stem": "电流互感器的变流比为一次绕组的（）与二次绕组额定电流之比。",
      "images": [],
      "options": [
        "最大电流",
        "最小电流",
        "额定电流"
      ],
      "answer": 2,
      "explanation": "电流互感器变流比定义为一次绕组额定电流和二次绕组额定电流之比，这是标准规定，所以选额定电流。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电流互感器",
      "trap_tags": [],
      "highlight_terms": [
        "电流互感器"
      ]
    },
    {
      "id": 372,
      "sourceId": "242844",
      "type": "single",
      "stem": "电流互感器型号中，常用（）表示瓷绝缘。",
      "images": [],
      "options": [
        "C",
        "D",
        "S"
      ],
      "answer": 0,
      "explanation": "电流互感器型号里，各字母有特定含义，C代表瓷绝缘，而B、D、S等含义不同，所以瓷绝缘用C表示。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电流互感器",
      "trap_tags": [],
      "highlight_terms": [
        "电流互感器"
      ]
    },
    {
      "id": 604,
      "sourceId": "243076",
      "type": "single",
      "stem": "互感器分（）和电流互感器两大类，它们是供电系统中测量、保护、监控用的重要设备。",
      "images": [],
      "options": [
        "电压互感器",
        "断路器",
        "隔离开关"
      ],
      "answer": 0,
      "explanation": "互感器主要有电压和电流两类，电压互感器能将高电压按比例变换成低电压，用于测量等，所以选A。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电流互感器",
      "trap_tags": [],
      "highlight_terms": [
        "电流互感器"
      ]
    },
    {
      "id": 662,
      "sourceId": "243134",
      "type": "single",
      "stem": "接在二次侧的电流线圈的阻抗很小，电流互感器正常运行时，相当于一台（）运行的变压器。",
      "images": [],
      "options": [
        "短路",
        "空载",
        "开路"
      ],
      "answer": 0,
      "explanation": "电流互感器二次侧电流线圈阻抗小，类似短路，正常运行时二次侧接近短路状态，故相当于短路运行变压器。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电流互感器",
      "trap_tags": [],
      "highlight_terms": [
        "电流互感器",
        "变压器"
      ]
    },
    {
      "id": 760,
      "sourceId": "243232",
      "type": "single",
      "stem": "钳形电流表由电流互感器和带（）的磁电式表头组成。",
      "images": [],
      "options": [
        "测量电路",
        "整流装置",
        "指针"
      ],
      "answer": 1,
      "explanation": "钳形电流表中磁电式表头需直流，电流互感器输出交流，整流装置可将交流转直流供表头用。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电流互感器",
      "trap_tags": [],
      "highlight_terms": [
        "电流互感器"
      ]
    },
    {
      "id": 1237,
      "sourceId": "243709",
      "type": "single",
      "stem": "在正常运行情况下，电流互感器的励磁磁势（），铁芯中的磁通密度和二次线圈的感应电势都不高。",
      "images": [],
      "options": [
        "很大或很小",
        "很大",
        "很小"
      ],
      "answer": 2,
      "explanation": "正常运行时电流互感器二次近似短路，二次电流产生磁势抵消一次磁势，励磁磁势很小，使磁通密度和感应电势不高。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电流互感器",
      "trap_tags": [],
      "highlight_terms": [
        "电流互感器"
      ]
    },
    {
      "id": 1393,
      "sourceId": "288723",
      "type": "single",
      "stem": "电流互感器按用途可分为测量用电流互感器和（）用电流互感器。",
      "images": [],
      "options": [
        "跳闸",
        "实验",
        "保护"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电流互感器",
      "trap_tags": [],
      "highlight_terms": [
        "电流互感器"
      ]
    },
    {
      "id": 52,
      "sourceId": "242524",
      "type": "judge",
      "stem": "SC10-315/10表示三相干式浇注绝缘，双绕组无励磁调压，额定容量315kVA，低压侧绕组额定电压为10kV电力变压器。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "SC10 - 315/10中10是高压侧绕组额定电压，并非低压侧，所以说低压侧为10kV表述错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器调压与并列",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "315kV",
        "10kV",
        "变压器"
      ]
    },
    {
      "id": 569,
      "sourceId": "243041",
      "type": "judge",
      "stem": "根据变压器的工作原理，当高、低压绕组的匝数比变化时，变压器二次侧电压也随之变动，采用改变变压器匝数比的办法即可达到调压的目的。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "变压器基于电磁感应工作，匝数比与电压比相关，改变匝数比能改变电压比，所以改变匝数比可实现调压。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器调压与并列",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 742,
      "sourceId": "243214",
      "type": "judge",
      "stem": "配电变压器采用YynO连接与Dyn11连接相比，有利于单相接地短路故障的保护和切除。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "Dyn11连接能提供较大单相短路电流，更利于单相接地短路故障保护和切除，YynO连接在这方面不如它。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器调压与并列",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "变压器",
        "短路",
        "Dyn11"
      ]
    },
    {
      "id": 40,
      "sourceId": "242512",
      "type": "single",
      "stem": "Dyn11连接的变压器与YynO连接的变压器比较，一般是（）。",
      "images": [],
      "options": [
        "绝缘强度要求低，成本也稍低",
        "绝缘强度要求高，成本也稍高",
        "绝缘强度要求低，成本也稍高"
      ],
      "answer": 1,
      "explanation": "Dyn11有三角形绕组，能抑制三次谐波，对绝缘要求高，制造工艺复杂，相比Yyn0成本也稍高。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器调压与并列",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "变压器",
        "Dyn11",
        "一般"
      ]
    },
    {
      "id": 121,
      "sourceId": "242593",
      "type": "single",
      "stem": "变压器的连接组是指三相变压器一、二次绕组之间连接关系的一种代号，它表示变压器一、二次绕组对应（）之间的相位关系。",
      "images": [],
      "options": [
        "电压",
        "电流",
        "有功"
      ],
      "answer": 0,
      "explanation": "连接组体现一、二次绕组对应关系，主要反映二者对应电压相位关系，故答案是电压，选A。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器调压与并列",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 134,
      "sourceId": "242606",
      "type": "single",
      "stem": "变压器理想并列运行的条件之一是（）。",
      "images": [],
      "options": [
        "变压器的一、二次电压相等",
        "变压器的一、二次电压误差±1%",
        "变压器的一、二次电压相等±2%"
      ],
      "answer": 0,
      "explanation": "理想并列运行要求各变压器一、二次电压相等，这样能保证并列后无环流，功率按容量合理分配。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器调压与并列",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 210,
      "sourceId": "242682",
      "type": "single",
      "stem": "大型电力系统有强大的调频和（）能力，有较大的抵御谐波的能力，可以提供质量更高的电能。",
      "images": [],
      "options": [
        "调压",
        "调相",
        "调功"
      ],
      "answer": 0,
      "explanation": "大型电力系统中，调频与调压相互配合维持稳定。调压可稳定电压，和调频共同保障电能质量，抵御谐波。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器调压与并列",
      "trap_tags": [],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 478,
      "sourceId": "242950",
      "type": "single",
      "stem": "对于时钟表示法，通常把一次绕组线电压相量作为时钟的长针，将长针固定在（）点上。",
      "images": [],
      "options": [
        "10",
        "12",
        "11"
      ],
      "answer": 1,
      "explanation": "在时钟表示法里，为统一规范便于分析，习惯把一次绕组线电压相量作长针并固定在12点位置。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器调压与并列",
      "trap_tags": [],
      "highlight_terms": [
        "对于时钟表示",
        "通常把一次绕"
      ]
    },
    {
      "id": 588,
      "sourceId": "243060",
      "type": "single",
      "stem": "关于Dyn11(△/Yo-11)绕组接线，描述正确的是。",
      "images": [],
      "options": [
        "二次侧线电压超前于一次线电压30度",
        "二次侧线电压超前于一次线电压60度",
        "一次绕组接成星形，二次绕组接成三角形"
      ],
      "answer": 0,
      "explanation": "Dyn11接线中，一次侧接三角、二次侧接星，相量图显示二次侧线电压超前一次侧线电压30度。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器调压与并列",
      "trap_tags": [],
      "highlight_terms": [
        "Dyn11",
        "正确"
      ]
    },
    {
      "id": 743,
      "sourceId": "243215",
      "type": "single",
      "stem": "配电变压器常采用YynO和（）两种连接组。",
      "images": [],
      "options": [
        "Dyn12",
        "Dyn10",
        "Dyn11"
      ],
      "answer": 2,
      "explanation": "配电变压器常用Yyn0和Dyn11连接组，Dyn11有能抑制三次谐波等优势，适用于三相不平衡负载。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器调压与并列",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 1365,
      "sourceId": "288695",
      "type": "single",
      "stem": "三相变压器Dyn11绕组接线表示一次绕组接成（）。",
      "images": [],
      "options": [
        "星形",
        "三角形",
        "方形"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器调压与并列",
      "trap_tags": [],
      "highlight_terms": [
        "变压器",
        "Dyn11"
      ]
    },
    {
      "id": 1381,
      "sourceId": "288711",
      "type": "single",
      "stem": "并列运行时，如果其中一台变压器发生故障从电网中切除时，其余变压器（）。",
      "images": [],
      "options": [
        "必须停止运行",
        "仍能继续供电",
        "肯定也发生故障"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "变压器调压与并列",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 424,
      "sourceId": "242896",
      "type": "judge",
      "stem": "电压互感器是将高压系统中的电流或低压系统中的大电流转变为标准的小电流，供测量保护监控用。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电压互感器是将高电压转变为标准低电压，而将电流转变为标准小电流的是电流互感器，故说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电压互感器",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "电压互感器"
      ]
    },
    {
      "id": 1129,
      "sourceId": "243601",
      "type": "judge",
      "stem": "运行中的电压互感器出现漏油严重，油标管中看不见油面，应立即退出运行。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电压互感器漏油严重且油标管不见油面，会影响绝缘性能，易引发故障，为安全计，需立即退出运行。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电压互感器",
      "trap_tags": [],
      "highlight_terms": [
        "电压互感器"
      ]
    },
    {
      "id": 1130,
      "sourceId": "243602",
      "type": "judge",
      "stem": "运行中的电压互感器发生接地、短路、冒烟着火故障时，可以继续运行。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电压互感器发生接地、短路、冒烟着火故障时，继续运行会有安全风险，易扩大故障，不能继续运行。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电压互感器",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "电压互感器",
        "短路",
        "可以"
      ]
    },
    {
      "id": 1372,
      "sourceId": "288702",
      "type": "judge",
      "stem": "电压互感器及二次线圈更换后必须测定极性。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电压互感器",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "电压互感器",
        "必须",
        "后"
      ]
    },
    {
      "id": 421,
      "sourceId": "242893",
      "type": "single",
      "stem": "电压互感器的二次侧在运行时绝对不允许（）。",
      "images": [],
      "options": [
        "短路",
        "开路",
        "装设熔断器"
      ],
      "answer": 0,
      "explanation": "电压互感器二次侧内阻小，若短路会产生大电流，损坏设备、引发安全事故，所以运行时绝对不允许短路。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电压互感器",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "电压互感器",
        "不允许"
      ]
    },
    {
      "id": 422,
      "sourceId": "242894",
      "type": "single",
      "stem": "电压互感器的高压绕组与被测电路（），低压绕组与测量仪表电压线圈并联。",
      "images": [],
      "options": [
        "并联",
        "串联",
        "混联"
      ],
      "answer": 0,
      "explanation": "电压互感器用于测电压，需获取被测电路电压值，高压绕组并联能使二者电压相同，以准确测量，故与被测电路并联。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电压互感器",
      "trap_tags": [],
      "highlight_terms": [
        "电压互感器"
      ]
    },
    {
      "id": 423,
      "sourceId": "242895",
      "type": "single",
      "stem": "电压互感器二次回路只允许有一个接地点，否则有可能造成阻抗保护或方向保护（）。",
      "images": [],
      "options": [
        "迅速动作",
        "延时动作",
        "误动或拒动"
      ],
      "answer": 2,
      "explanation": "电压互感器二次多接地点会使二次电压异常，破坏保护动作逻辑，导致阻抗或方向保护出现误动或拒动情况。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电压互感器",
      "trap_tags": [],
      "highlight_terms": [
        "电压互感器",
        "只"
      ]
    },
    {
      "id": 1235,
      "sourceId": "243707",
      "type": "single",
      "stem": "在运行的电压互感器二次回路上工作时，（）。",
      "images": [],
      "options": [
        "禁止短路",
        "需要多点接地",
        "严禁开路"
      ],
      "answer": 0,
      "explanation": "电压互感器二次侧内阻小，短路会产生大电流损坏设备，工作时禁止短路，开路会产生高电压有危险但不是本题重点。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电压互感器",
      "trap_tags": [],
      "highlight_terms": [
        "电压互感器"
      ]
    },
    {
      "id": 146,
      "sourceId": "242618",
      "type": "judge",
      "stem": "变压器运行巡视应检查绝缘套管是否清洁、有无破损裂纹和放电烧伤痕迹。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "绝缘套管清洁、无破损裂纹和放电烧伤痕迹是变压器正常运行重要条件，运行巡视需检查，故该说法正确。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 190,
      "sourceId": "242662",
      "type": "judge",
      "stem": "瓷套管是否清洁，有无缺损、裂纹和放电现象，声音是否正常，是电流互感器巡视检查项目之一。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "瓷套管状况影响电流互感器性能，清洁、无缺损等正常情况很重要，声音正常也关键，所以是巡视检查项目。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "电流互感器"
      ]
    },
    {
      "id": 1131,
      "sourceId": "243603",
      "type": "judge",
      "stem": "运行中的电压互感器内部有放电声及其他噪声，线圈与外壳之间或引线与外壳之间有火花放电现象，应立即退出运行。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电压互感器运行中出现放电声、噪声及火花放电，是内部故障表现，继续运行会有危险，应立即退出。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "电压互感器"
      ]
    },
    {
      "id": 363,
      "sourceId": "242835",
      "type": "single",
      "stem": "电流表互感器在正常工作时，接近（）状态。",
      "images": [],
      "options": [
        "满载",
        "开路",
        "短路"
      ],
      "answer": 2,
      "explanation": "电流表互感器正常工作时，二次侧匝数少、阻抗小，电流大，相当于将二次侧短路，故接近短路状态。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "互感器",
      "trap_tags": [],
      "highlight_terms": [
        "电流表互感器",
        "在正常工作时"
      ]
    },
    {
      "id": 605,
      "sourceId": "243077",
      "type": "single",
      "stem": "互感器是一种特殊的（）。",
      "images": [],
      "options": [
        "断路器",
        "变压器",
        "隔离开关"
      ],
      "answer": 1,
      "explanation": "互感器工作原理与变压器相似，利用电磁感应变换电压或电流，本质上是特殊变压器。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "互感器",
      "trap_tags": [],
      "highlight_terms": [
        "互感器是一种",
        "特殊的"
      ]
    },
    {
      "id": 3,
      "sourceId": "242475",
      "type": "single",
      "stem": "（）的特点是线路故障或检修，不影响变压器运行，而变压器故障或检修要影响相应线路，线路要短时停电。",
      "images": [],
      "options": [
        "外桥接线",
        "内桥接线",
        "单母线接线"
      ],
      "answer": 1,
      "explanation": "内桥接线中线路与变压器连接特点决定，线路故障或检修不影响变压器，变压器故障或检修线路需短时停电。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 245,
      "sourceId": "242717",
      "type": "single",
      "stem": "当单电源变电所的高压为（）接线，低压为单母线接线方式，只要线路或变压器及变压器低压侧任何一元件发生故障或检修，整个变电所都将停电，母线故障或检修，整个变电所也要停电。",
      "images": [],
      "options": [
        "线路——变压器组",
        "单母线接线",
        "单母线分段接线"
      ],
      "answer": 0,
      "explanation": "线路—变压器组接线中，线路、变压器故障或检修，会中断通路致全所停电，母线故障检修也会使全所失电。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "变压器",
        "只"
      ]
    },
    {
      "id": 650,
      "sourceId": "243122",
      "type": "judge",
      "stem": "接地电阻表主要由手摇发电机、电流互感器、电位器以及检流计组成。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "接地电阻表基本构造包含手摇发电机、电流互感器、电位器和检流计，可实现接地电阻测量功能。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "接地电阻",
      "trap_tags": [],
      "highlight_terms": [
        "电流互感器",
        "接地电阻"
      ]
    },
    {
      "id": 652,
      "sourceId": "243124",
      "type": "single",
      "stem": "接地电阻测量仪主要由手摇发电机、（）、电位器，以及检流计组成。",
      "images": [],
      "options": [
        "电流互感器",
        "电压互感器",
        "变压器"
      ],
      "answer": 0,
      "explanation": "接地电阻测量仪工作需测电流，电流互感器可将大电流变换成小电流便于测量，故含此部件。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "接地电阻",
      "trap_tags": [],
      "highlight_terms": [
        "接地电阻"
      ]
    },
    {
      "id": 985,
      "sourceId": "243457",
      "type": "single",
      "stem": "摇表的两个主要组成部分是手摇（）和磁电式流比计。",
      "images": [],
      "options": [
        "电流互感器",
        "直流发电机",
        "交流发电机"
      ],
      "answer": 1,
      "explanation": "摇表靠手摇驱动，需产生直流电供测量用，直流发电机可将机械能转化为直流电能，满足摇表工作需求。",
      "orig_cat": "其他",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "绝缘电阻",
      "trap_tags": [],
      "highlight_terms": [
        "摇表的两个主",
        "要组成部分是"
      ]
    },
    {
      "id": 1102,
      "sourceId": "243574",
      "type": "single",
      "stem": "用兆欧表逐相测量定子绕组与外壳的绝缘电阻，当转动摇柄时，指针指到零，说明绕组（）。",
      "images": [],
      "options": [
        "碰壳",
        "短路",
        "断路"
      ],
      "answer": 0,
      "explanation": "兆欧表测绕组与外壳绝缘电阻，摇柄转动指针指零，表明绕组与外壳导通，意味着绕组碰壳。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "绝缘电阻",
      "trap_tags": [],
      "highlight_terms": [
        "绝缘电阻"
      ]
    },
    {
      "id": 1161,
      "sourceId": "243633",
      "type": "single",
      "stem": "在电流互感器二次开路时，二次绕组将出现（），对人体及设备安全带来危险。",
      "images": [],
      "options": [
        "高电压",
        "大电流",
        "低电压"
      ],
      "answer": 0,
      "explanation": "电流互感器二次开路，一次磁势无二次磁势平衡，铁芯磁通剧增，二次绕组感应出高电压危及安全。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "安全用具",
      "trap_tags": [],
      "highlight_terms": [
        "电流互感器",
        "安全带"
      ]
    },
    {
      "id": 77,
      "sourceId": "242549",
      "type": "judge",
      "stem": "安装在室外地上的变压器，以及安装在车间或公共场所的变配电装置，均需装设遮栏作为屏护。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "室外地上变压器及车间等场所变配电装置有危险，装设遮栏能阻挡人员靠近，避免触电等事故，保障安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "标示牌与遮栏",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 51,
      "sourceId": "242523",
      "type": "single",
      "stem": "RN2型高压熔断器可适用于作（）的保护。",
      "images": [],
      "options": [
        "变压器",
        "电力线路",
        "电压互感器"
      ],
      "answer": 2,
      "explanation": "RN2型高压熔断器额定电流小，专为保护电压互感器设计，能在其过载或短路时迅速切断电路。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "熔断器",
      "trap_tags": [],
      "highlight_terms": [
        "熔断器"
      ]
    },
    {
      "id": 1408,
      "sourceId": "288738",
      "type": "single",
      "stem": "钳形电流表是利用（）的原理制造的。",
      "images": [],
      "options": [
        "电流互感器",
        "电压互感器",
        "变压器"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "仪表与测量",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "钳形电流表是",
        "的原理制造的"
      ]
    },
    {
      "id": 537,
      "sourceId": "243009",
      "type": "single",
      "stem": "高压电动机纵差动保护工作原理与（）纵差动保护相似。",
      "images": [],
      "options": [
        "断路器",
        "接触器",
        "变压器"
      ],
      "answer": 2,
      "explanation": "高压电动机和变压器纵差动保护均基于比较设备两侧电流大小和相位原理，利用差值判断故障，故工作原理相似。",
      "orig_cat": "电器与设备",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "继电保护",
      "trap_tags": [],
      "highlight_terms": [
        "差动保护"
      ]
    },
    {
      "id": 375,
      "sourceId": "242847",
      "type": "judge",
      "stem": "电流互感器运行前应按电气试验规程，进行全面试验并应合格。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电流互感器运行前全面试验合格能确保其性能与安全性，按电气试验规程操作是必要要求。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [],
      "highlight_terms": [
        "电流互感器"
      ]
    },
    {
      "id": 993,
      "sourceId": "243465",
      "type": "single",
      "stem": "一般隔离开关没有灭弧装置，不允许它（）分、合闸操作。",
      "images": [],
      "options": [
        "空载时进行",
        "母线切换",
        "带负荷进行"
      ],
      "answer": 2,
      "explanation": "隔离开关无灭弧装置，带负荷分合闸会产生电弧，无法熄灭易引发事故，故不允许带负荷操作。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "变压器与互感器",
      "cluster_key": "隔离开关与负荷开关",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "隔离开关",
        "不允许",
        "一般",
        "没有"
      ]
    },
    {
      "id": 17,
      "sourceId": "242489",
      "type": "judge",
      "stem": "10kV开关柜智能控制显示器的作用是能直观的看到各设备的状态、位置等信息。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "10kV开关柜智能控制显示器可将各设备状态、位置等信息直观呈现，让人能直接查看相关情况，所以能直观看到这些信息说法正确。",
      "orig_cat": "其他",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "10kV"
      ]
    },
    {
      "id": 43,
      "sourceId": "242515",
      "type": "judge",
      "stem": "KYN28-10开关柜在断路器处于合闸状态时，断路器小车不能由定位状态转变为移动状态。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "KYN28 - 10开关柜有防误操作联锁，断路器合闸时，联锁机构会限制小车移动，使其不能从定位转移动。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器",
        "KYN28-10",
        "不能"
      ]
    },
    {
      "id": 45,
      "sourceId": "242517",
      "type": "judge",
      "stem": "KYN28-10型高压开关柜，当柜内由于意外原因压力增加时，通过柜顶盖板使压力气体定向排放，是为了保护操作人员和设备安全。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "KYN28 - 10型开关柜遇意外压力增加，柜顶盖板让压力气体定向排放，可避免伤害，保护人员与设备安全。",
      "orig_cat": "其他",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "KYN28-10"
      ]
    },
    {
      "id": 46,
      "sourceId": "242518",
      "type": "judge",
      "stem": "KYN28-10型高压开关柜，手车室内主回路触头盒遮挡帘板，不是为了保证小车室工作人员安全，而是为了保护断路器安全。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "KYN28 - 10型开关柜手车室触头盒遮挡帘板主要是保证小车室工作人员安全，并非保护断路器，故说法错误。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "断路器",
        "KYN28-10"
      ]
    },
    {
      "id": 47,
      "sourceId": "242519",
      "type": "judge",
      "stem": "KYN28-10型高压开关柜当断路器小车未进入定位状态或推进摇把未取下时，断路器可以合闸。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "KYN28 - 10型开关柜有联锁保护，小车未定位或摇把未取下时合闸会引发危险，故断路器不能合闸。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "断路器",
        "KYN28-10",
        "可以"
      ]
    },
    {
      "id": 48,
      "sourceId": "242520",
      "type": "judge",
      "stem": "KYN28-10型高压开关柜的断路器小车向前移动时，当小车到达工作位置时，定位装置阻止小车继续向前移动，使小车在工作位置定位。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "KYN28 - 10型高压开关柜断路器小车前移，到工作位置时，定位装置会发挥作用，阻止其继续前移实现定位。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器",
        "KYN28-10"
      ]
    },
    {
      "id": 49,
      "sourceId": "242521",
      "type": "judge",
      "stem": "KYN系列高压开关柜属于高压成套装置。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "KYN系列高压开关柜将断路器等高压电器组合在封闭柜体，按一定线路方案组装，属于高压成套装置。",
      "orig_cat": "其他",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "系列高压开关",
        "柜属于高压成"
      ]
    },
    {
      "id": 50,
      "sourceId": "242522",
      "type": "judge",
      "stem": "RGC型高压开关柜可用于额定电压3kV~24kV单母线结线的场所。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "RGC型高压开关柜适用于额定电压3kV - 24kV系统，可满足单母线结线场所使用需求，所以表述正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "3kV",
        "24kV"
      ]
    },
    {
      "id": 65,
      "sourceId": "242537",
      "type": "judge",
      "stem": "XGN-10型开关柜的防护装置可有效地防止异物进入柜内造成的短路故障。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "XGN - 10型开关柜防护装置能阻挡异物，避免其进入柜内干扰电气连接，从而有效防止短路故障。",
      "orig_cat": "其他",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "短路",
        "XGN-10"
      ]
    },
    {
      "id": 227,
      "sourceId": "242699",
      "type": "judge",
      "stem": "弹簧储能操动机构的加热器只在断路器检修时使用。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "弹簧储能操动机构加热器用于防潮、防凝露，保证机构正常工作，并非只在断路器检修时使用。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "断路器",
        "只"
      ]
    },
    {
      "id": 275,
      "sourceId": "242747",
      "type": "judge",
      "stem": "当使用电磁操动机构时，日常维护工作应同时检查接触器工作熔丝和合闸线圈直流回路熔丝。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电磁操动机构中，接触器工作熔丝和合闸线圈直流回路熔丝关乎设备正常运行，日常维护需同时检查。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "同时"
      ]
    },
    {
      "id": 379,
      "sourceId": "242851",
      "type": "judge",
      "stem": "电流继电器的触点不可以直接闭合断路器的跳闸线圈回路。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电流继电器触点容量小，直接闭合跳闸线圈回路可能因过载烧坏，需经中间继电器转接，故不能直接闭合。",
      "orig_cat": "电器与设备",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "断路器",
        "可以",
        "不可"
      ]
    },
    {
      "id": 450,
      "sourceId": "242922",
      "type": "judge",
      "stem": "断路器的绝缘水平与断路器的额定电压无关。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "断路器绝缘水平需耐受额定电压及相关过电压，要与额定电压匹配，所以绝缘水平与额定电压有关。",
      "orig_cat": "电工基础",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 499,
      "sourceId": "242971",
      "type": "judge",
      "stem": "发现断路器不能分合闸的原因是二次回路接线松动时，可用螺丝刀将松动部分拧紧。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "二次回路接线松动会影响断路器分合闸，用螺丝刀拧紧松动部分能恢复连接，可解决因接线松动导致的分合闸问题。",
      "orig_cat": "电器与设备",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器",
        "不能"
      ]
    },
    {
      "id": 547,
      "sourceId": "243019",
      "type": "judge",
      "stem": "高压开关柜传感器损坏的常见故障原因为内部高压电容击穿。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "高压开关柜传感器工作环境电压高，内部高压电容易受电压冲击，绝缘受损后易击穿，这是常见故障原因。",
      "orig_cat": "电工基础",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "高压开关柜传",
        "感器损坏的常"
      ]
    },
    {
      "id": 560,
      "sourceId": "243032",
      "type": "judge",
      "stem": "隔离开关电动操动机构的操作功率较大。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "隔离开关电动操动机构需克服较大阻力实现分合闸，要驱动电机等设备，所以操作功率较大。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "隔离开关"
      ]
    },
    {
      "id": 608,
      "sourceId": "243080",
      "type": "judge",
      "stem": "环网柜的高压母线截面积，应根据本变电所负荷电流和穿越电流之和进行选择。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "环网柜高压母线需承载本变电所负荷电流与穿越电流，按二者之和选截面积可确保其安全稳定运行。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "环网柜的高压",
        "应根据本变电"
      ]
    },
    {
      "id": 715,
      "sourceId": "243187",
      "type": "judge",
      "stem": "六氟化硫(SF6)断路器的优点之一是灭弧性能强。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "六氟化硫具有优异绝缘和灭弧能力，分解物能快速复合，灭弧速度快，所以六氟化硫断路器灭弧性能强。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器",
        "SF6"
      ]
    },
    {
      "id": 717,
      "sourceId": "243189",
      "type": "judge",
      "stem": "六氟化硫(SF6)气体化学性能稳定，所以与水或其他杂质成分混合后，在电弧的作用下也不会产生有腐蚀性的低氟化合物。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "六氟化硫与水或杂质混合，在电弧作用下会分解产生有腐蚀性的低氟化合物，并非不产生。",
      "orig_cat": "其他",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "SF6",
        "后"
      ]
    },
    {
      "id": 785,
      "sourceId": "243257",
      "type": "judge",
      "stem": "如果电缆沟等低洼处积聚的六氟化硫(SF6)气体多了会引起工作人员窒息事故。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "六氟化硫比空气重，会积聚在电缆沟等低洼处，排挤氧气，使工作人员缺氧，从而引发窒息事故。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "SF6"
      ]
    },
    {
      "id": 786,
      "sourceId": "243258",
      "type": "judge",
      "stem": "如果高压电容器刚断电即又合闸，有可能使熔断器熔断或断路器跳闸。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "高压电容器断电后有残余电荷，刚合闸时残余电荷与电源叠加产生冲击电流，易致熔断器熔断或断路器跳闸。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器",
        "熔断器"
      ]
    },
    {
      "id": 835,
      "sourceId": "243307",
      "type": "judge",
      "stem": "时间继电器的触点不可以直接闭合断路器的跳闸线圈回路。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "时间继电器触点容量有限，直接闭合跳闸线圈回路可能因过载损坏，还会影响保护可靠性，故不能直接闭合。",
      "orig_cat": "电器与设备",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "断路器",
        "可以",
        "不可"
      ]
    },
    {
      "id": 850,
      "sourceId": "243322",
      "type": "judge",
      "stem": "事故情况下，在全站无电后，不必将电容器支路断路器断开。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "全站无电后，电容器会储存电荷，不断开支路断路器，来电时可能产生涌流损坏设备，所以该说法错误。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "断路器",
        "不必",
        "后"
      ]
    },
    {
      "id": 855,
      "sourceId": "243327",
      "type": "judge",
      "stem": "手车式开关柜的断路器，手车在接地开关合闸位置时可自由移动。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "手车式开关柜接地开关合闸时，手车有锁定装置，防止其自由移动，避免误操作引发安全事故。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 881,
      "sourceId": "243353",
      "type": "judge",
      "stem": "投入运行的断路器已有运行编号后，一般可不再标注断路器名称。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "投入运行的断路器，即便有运行编号，为确保准确识别和操作安全，仍需标注断路器名称，所以该说法错误。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "断路器",
        "后",
        "一般"
      ]
    },
    {
      "id": 999,
      "sourceId": "243471",
      "type": "judge",
      "stem": "一般情况下断路器用真空灭弧室的灭弧能力比真空接触器用真空灭弧室的灭弧能力强。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "断路器用于切断故障电流，需承受高电压、大电流，真空接触器用于正常控制，故断路器灭弧室灭弧能力更强。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "断路器",
        "一般"
      ]
    },
    {
      "id": 1079,
      "sourceId": "243551",
      "type": "judge",
      "stem": "因真空断路器的触头设置在真空灭弧室内，所以对触头材料的含气量高低没有要求。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "虽触头在真空灭弧室，但触头材料含气量高会影响灭弧室真空度及性能，故对触头材料含气量有要求。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "断路器",
        "没有"
      ]
    },
    {
      "id": 1083,
      "sourceId": "243555",
      "type": "judge",
      "stem": "永磁操作机构是利用分合闸线圈中长期通过的电流来保持断路器的分、合闸状态。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "永磁操作机构靠永久磁铁磁力保持断路器分、合闸状态，并非分合闸线圈中长期通电流，所以说法错误。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 1156,
      "sourceId": "243628",
      "type": "judge",
      "stem": "在电弧熄灭后，被电弧分解的低氟化合物会急剧地结合成六氟化硫(SF6)气体，使六氟化硫(SF6)气体在密封的断路器内循环使用。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电弧熄灭后，被分解低氟化合物会迅速结合成 SF6 气体，可在密封断路器内循环使用，故描述正确。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器",
        "SF6",
        "后"
      ]
    },
    {
      "id": 1180,
      "sourceId": "243652",
      "type": "judge",
      "stem": "在断路器的运行维护中，六氟化硫(SF6)断路器不需要每日定时记录六氟化硫(SF6)气体的压力和温度。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "SF6气体压力和温度影响断路器性能，每日定时记录能及时发现异常，保障其安全稳定运行，所以需记录。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "断路器",
        "SF6"
      ]
    },
    {
      "id": 1226,
      "sourceId": "243698",
      "type": "judge",
      "stem": "在巡视检查时，六氟化硫(SF6)断路器的引线连接部位应无过热现象，引线弛度适中。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "巡视检查中，六氟化硫断路器引线连接部位过热会影响性能，弛度适中才正常，所以应无过热且弛度适中。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器",
        "SF6"
      ]
    },
    {
      "id": 1227,
      "sourceId": "243699",
      "type": "judge",
      "stem": "在巡视检查时，真空断路器的真空灭弧室应无异常，屏蔽筒无氧化痕迹。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "真空灭弧室无异常、屏蔽筒无氧化痕迹是真空断路器正常运行表现，巡视检查时理应如此。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 1272,
      "sourceId": "243744",
      "type": "judge",
      "stem": "真空灭弧室是保证真空断路器工作性能的关键部件。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "真空灭弧室能在真空环境灭弧，使断路器可靠分合闸，对其工作性能起决定性作用，所以说法正确。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 21,
      "sourceId": "242493",
      "type": "single",
      "stem": "110KV及以下线路保护测控装置不具备（）功能。",
      "images": [],
      "options": [
        "三相一次或二次重合闸",
        "过电流保护",
        "断路器保护"
      ],
      "answer": 2,
      "explanation": "110KV及以下线路保护测控装置有重合闸、过流保护功能，断路器保护通常有专门装置，该装置一般不具备此功能。",
      "orig_cat": "其他",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "110KV"
      ]
    },
    {
      "id": 44,
      "sourceId": "242516",
      "type": "single",
      "stem": "KYN28-10系列高压开关柜中断路器与隔离小车防止误操作的联锁功能包括（）。",
      "images": [],
      "options": [
        "断路器处于合闸位置时可以进行隔离小车的推、拉操作",
        "断路器处于分闸位置时可以进行隔离小车的推、拉操作",
        "断路器处于分闸位置时不能进行隔离小车的推、拉操作"
      ],
      "answer": 1,
      "explanation": "为防误操作，断路器合闸时隔离小车推、拉会出危险，分闸时操作才安全，所以B选项“分闸时可进行隔离小车推、拉操作”正确。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器",
        "KYN28-10"
      ]
    },
    {
      "id": 53,
      "sourceId": "242525",
      "type": "single",
      "stem": "SF6断路器的缺点之一是，SF6气体在电弧的作用下分解的（）气体有毒。",
      "images": [],
      "options": [
        "硫化物",
        "氧化物",
        "低氟化物"
      ],
      "answer": 2,
      "explanation": "SF6气体在电弧作用下分解出低氟化物，其化学性质活泼且具有毒性，而硫化物、氧化物通常不是其分解有毒产物。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器",
        "SF6"
      ]
    },
    {
      "id": 54,
      "sourceId": "242526",
      "type": "single",
      "stem": "SF6断路器的特点之一是（）。",
      "images": [],
      "options": [
        "开断电流大",
        "断口耐压低",
        "开断电流小"
      ],
      "answer": 0,
      "explanation": "SF6气体灭弧和绝缘性能好，能承受大电流开断时的电弧能量，适合开断大电流，所以其特点有开断电流大。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器",
        "SF6"
      ]
    },
    {
      "id": 55,
      "sourceId": "242527",
      "type": "single",
      "stem": "SF6断路器是用（）作为绝缘介质和灭弧介质。",
      "images": [],
      "options": [
        "液态SF6",
        "SF6气体",
        "SF6分解的低氟化硫"
      ],
      "answer": 1,
      "explanation": "SF6断路器利用SF6气体优异绝缘与灭弧性能，液态、分解低氟化硫不适用，因此用SF6气体作介质。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器",
        "SF6"
      ]
    },
    {
      "id": 57,
      "sourceId": "242529",
      "type": "single",
      "stem": "SF6断路器应设有气体检漏设备和（）。",
      "images": [],
      "options": [
        "自动排气装置",
        "气体回收装置",
        "自动补气装置"
      ],
      "answer": 1,
      "explanation": "SF6为温室气体且有毒，断路器需气体回收装置，可避免其随意排放污染环境、危害人员健康。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器",
        "SF6"
      ]
    },
    {
      "id": 58,
      "sourceId": "242530",
      "type": "single",
      "stem": "SF6负荷开关的灭弧能力较SF6断路器（）。",
      "images": [],
      "options": [
        "强",
        "弱",
        "相同"
      ],
      "answer": 1,
      "explanation": "SF6断路器用于切断故障电流，灭弧要求高；SF6负荷开关主要切断正常负荷电流，故其灭弧能力较断路器弱。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器",
        "负荷开关",
        "SF6"
      ]
    },
    {
      "id": 59,
      "sourceId": "242531",
      "type": "single",
      "stem": "SF6负荷开关内的气体压力为零表压时，仍可进行（）操作。",
      "images": [],
      "options": [
        "短路电流合闸",
        "短路电流分闸",
        "负荷电流分、合闸"
      ],
      "answer": 2,
      "explanation": "SF6负荷开关零表压虽绝缘灭弧受影响，但仍能承受负荷电流，可进行负荷电流分、合闸操作。",
      "orig_cat": "其他",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "负荷开关",
        "SF6"
      ]
    },
    {
      "id": 60,
      "sourceId": "242532",
      "type": "single",
      "stem": "SF6负荷开关装设的（）可随时监测开关本体内充入的SF6气体压力。",
      "images": [],
      "options": [
        "气体密度计",
        "温度计",
        "气体流量计"
      ],
      "answer": 0,
      "explanation": "气体密度计能反映SF6气体密度，而其密度与压力相关，可通过它随时监测开关本体SF6气体压力。",
      "orig_cat": "其他",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "负荷开关",
        "SF6"
      ]
    },
    {
      "id": 67,
      "sourceId": "242539",
      "type": "single",
      "stem": "XGN-10型开关柜可通过视察窗和照明灯观察（）。",
      "images": [],
      "options": [
        "主要电器元件运行情况",
        "继电保护运行情况",
        "测量仪表运行情况"
      ],
      "answer": 0,
      "explanation": "XGN - 10型开关柜视察窗和照明灯便于直观观察主要电器元件，继电保护和测量仪表难直接观察。",
      "orig_cat": "照明与民用电气",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "XGN-10"
      ]
    },
    {
      "id": 184,
      "sourceId": "242656",
      "type": "single",
      "stem": "储能回路是断路器的（），储能电机用于弹簧的储能。",
      "images": [],
      "options": [
        "动力部分",
        "电压部分",
        "电流部分"
      ],
      "answer": 0,
      "explanation": "储能回路为断路器提供能量，弹簧储能靠储能电机，是断路器动作动力来源，所以属动力部分。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 228,
      "sourceId": "242700",
      "type": "single",
      "stem": "弹簧储能操动机构是在合闸时，（）释放已储存的能量将断路器合闸。",
      "images": [],
      "options": [
        "合闸线圈",
        "合闸电源",
        "合闸弹簧"
      ],
      "answer": 2,
      "explanation": "弹簧储能操动机构合闸时，合闸弹簧释放之前储存的能量，推动断路器完成合闸动作。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 229,
      "sourceId": "242701",
      "type": "single",
      "stem": "弹簧储能操动机构在断路器处于运行状态时，储能电动机的电源隔离开关应在（）。",
      "images": [],
      "options": [
        "断开位置",
        "闭合位置",
        "断开或闭合位置"
      ],
      "answer": 1,
      "explanation": "运行时断路器可能分合闸，需弹簧储能，储能电动机要工作，故其电源隔离开关应处闭合位置。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "隔离开关",
        "断路器"
      ]
    },
    {
      "id": 231,
      "sourceId": "242703",
      "type": "single",
      "stem": "弹簧储能操作机构的加热器在断路器（）使用。",
      "images": [],
      "options": [
        "运行中",
        "停用时",
        "检修时"
      ],
      "answer": 0,
      "explanation": "运行中环境复杂，弹簧储能操作机构的加热器可防潮湿、凝露等，保证机构正常工作，避免因温湿度影响其性能。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 233,
      "sourceId": "242705",
      "type": "single",
      "stem": "弹簧储能操作机构在断路器处于运行状态时，储能电动机的电源隔离开关应在（）。",
      "images": [],
      "options": [
        "闭合位置",
        "断开位置",
        "断开或闭合位置"
      ],
      "answer": 0,
      "explanation": "运行时弹簧需保持储能，储能电动机要随时工作补充能量，所以其电源隔离开关应处闭合位置。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "隔离开关",
        "断路器"
      ]
    },
    {
      "id": 249,
      "sourceId": "242721",
      "type": "single",
      "stem": "当电路发生短路或严重过负荷时，（）能自动切断故障电路，从而使电器设备得到保护。",
      "images": [],
      "options": [
        "隔离开关",
        "高压断路器",
        "熔断器"
      ],
      "answer": 2,
      "explanation": "熔断器内熔体在短路或严重过负荷时会因电流过大发热熔断，自动切断故障电路保护电器设备。",
      "orig_cat": "电工基础",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "短路"
      ]
    },
    {
      "id": 308,
      "sourceId": "242780",
      "type": "single",
      "stem": "电磁操动机构的缺点之一是需配备（）。",
      "images": [],
      "options": [
        "大容量交流合闸电源",
        "大容量直流合闸电源",
        "大功率储能弹簧"
      ],
      "answer": 1,
      "explanation": "电磁操动机构合闸能量大，交流电源难满足，需大容量直流合闸电源提供稳定可靠的合闸动力。",
      "orig_cat": "其他",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "电磁操动机构",
        "的缺点之一是"
      ]
    },
    {
      "id": 352,
      "sourceId": "242824",
      "type": "single",
      "stem": "电力系统自动操作装置的作用对象往往是某些（），自动操作的目的是提高电力系统供电可靠性和保证系统安全运行。",
      "images": [],
      "options": [
        "负荷开关",
        "隔离开关",
        "断路器"
      ],
      "answer": 2,
      "explanation": "断路器用于切断和接通电路，在故障时能快速动作，自动操作装置控制其动作可保障供电可靠与系统安全。",
      "orig_cat": "其他",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "电力系统自动",
        "操作装置的作"
      ]
    },
    {
      "id": 410,
      "sourceId": "242882",
      "type": "single",
      "stem": "电网经常解列是将机组和线路分配在不同的母线系统或母线分段上，并将（）断开运行，这样可显著减小短路电流。",
      "images": [],
      "options": [
        "主变断路器",
        "主变或线路断路器",
        "母线联络断路器或母线分段断路器"
      ],
      "answer": 2,
      "explanation": "解列时断开母线联络或分段断路器，分隔母线系统，使短路电流路径改变、范围缩小，从而显著减小短路电流。",
      "orig_cat": "电工基础",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "短路",
        "不同"
      ]
    },
    {
      "id": 443,
      "sourceId": "242915",
      "type": "single",
      "stem": "断路器操作机构的性能好坏将（）断路器的性能。",
      "images": [],
      "options": [
        "直接影响",
        "不影响",
        "间接影响"
      ],
      "answer": 0,
      "explanation": "操作机构负责控制断路器分合闸，其性能好坏直接决定动作准确性与可靠性，故而直接影响断路器性能。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 445,
      "sourceId": "242917",
      "type": "single",
      "stem": "断路器的额定开断电流表明了断路器的（）。",
      "images": [],
      "options": [
        "长期允许最大工作电流",
        "灭弧能力",
        "绝缘水平"
      ],
      "answer": 1,
      "explanation": "额定开断电流指断路器在规定条件下能开断的最大短路电流，反映其切断故障电流灭弧能力。",
      "orig_cat": "电工基础",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 446,
      "sourceId": "242918",
      "type": "single",
      "stem": "断路器的额定开断电流是指在额定电压下断路器能可靠开断的（）。",
      "images": [],
      "options": [
        "最大工作电流",
        "最大负荷电流",
        "最大短路电流"
      ],
      "answer": 2,
      "explanation": "额定开断电流是衡量断路器开断能力指标，短路时电流大，该指标指额定电压下能可靠开断的最大短路电流。",
      "orig_cat": "电工基础",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 447,
      "sourceId": "242919",
      "type": "single",
      "stem": "断路器的分、合闸指示器应（），并指示准确。",
      "images": [],
      "options": [
        "用金属物封闭",
        "可随意调整",
        "易于观察"
      ],
      "answer": 2,
      "explanation": "分、合闸指示器需让人清晰知晓断路器状态，易于观察才能保证人员及时准确获取信息，确保操作与维护安全。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 448,
      "sourceId": "242920",
      "type": "single",
      "stem": "断路器的工作状态(断开或闭合)是由（）控制的。",
      "images": [],
      "options": [
        "工作电压",
        "负荷电流",
        "操动机构"
      ],
      "answer": 2,
      "explanation": "操动机构能实现断路器分合闸操作，可改变其工作状态，工作电压、负荷电流无此控制功能，故由操动机构控制。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 449,
      "sourceId": "242921",
      "type": "single",
      "stem": "断路器的关合电流是指保证断路器可靠关合而又不会发生触头熔焊或其他损伤时，断路器允许通过的（）。",
      "images": [],
      "options": [
        "最大短路电流",
        "最大过负荷电流",
        "最大工作电流"
      ],
      "answer": 0,
      "explanation": "关合电流是断路器可靠关合时允许通过的电流，短路时电流大易损伤触头，最大短路电流符合要求。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 452,
      "sourceId": "242924",
      "type": "single",
      "stem": "断路器技术参数必须满足装设地点（）的要求。",
      "images": [],
      "options": [
        "环境温度",
        "运行管理人员的素质",
        "运行工况"
      ],
      "answer": 2,
      "explanation": "断路器技术参数需适配装设地点实际情况，运行工况涵盖电压、电流等关键要素，直接影响其正常运行。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "断路器",
        "必须"
      ]
    },
    {
      "id": 453,
      "sourceId": "242925",
      "type": "single",
      "stem": "断路器应有标出（）等内容的制造厂铭牌。",
      "images": [],
      "options": [
        "设备说明",
        "基本参数",
        "安全提示"
      ],
      "answer": 1,
      "explanation": "断路器制造厂铭牌需标基本参数，如电压、电流等，这些是了解设备性能关键，设备说明和安全提示非必要。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 464,
      "sourceId": "242936",
      "type": "single",
      "stem": "对断路器操作机构的基本要求之一是（）。",
      "images": [],
      "options": [
        "动作迅速",
        "根据运行情况决定动作速度",
        "缓慢动作"
      ],
      "answer": 0,
      "explanation": "断路器操作机构需快速切断故障电流，减少危害，动作迅速利于保障电力系统安全稳定运行。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 480,
      "sourceId": "242952",
      "type": "single",
      "stem": "对于需要频繁投切的高压电容器，为了防止断路器触头弹跳和重击穿引起操作过电压，有时需要并联（）。",
      "images": [],
      "options": [
        "金属氧化物避雷器",
        "管型避雷器",
        "阀型避雷器"
      ],
      "answer": 0,
      "explanation": "金属氧化物避雷器非线性特性好，残压低，能有效限制操作过电压，适合频繁投切高压电容器场景。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 913,
      "sourceId": "243385",
      "type": "single",
      "stem": "为了适应断路器在不同安装地点的耐压需要，国家相关标准中规定了断路器可承受的（）。",
      "images": [],
      "options": [
        "最高工作电压",
        "最低工作电压",
        "最小过电压幅值"
      ],
      "answer": 0,
      "explanation": "最高工作电压体现了断路器能承受的最大电压，不同安装地点耐压需求不同，规定此值可适应不同场景。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器",
        "不同"
      ]
    },
    {
      "id": 979,
      "sourceId": "243451",
      "type": "single",
      "stem": "巡视检查断路器时，应检查引线的连接部位（）。",
      "images": [],
      "options": [
        "接触良好，无过热现象",
        "接线正确",
        "无过电压"
      ],
      "answer": 0,
      "explanation": "巡视断路器检查引线连接部位，重点关注接触状态与温度，接触良好且无过热才能保障安全运行。",
      "orig_cat": "电器与设备",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 1106,
      "sourceId": "243578",
      "type": "single",
      "stem": "由于发生事故，继电保护动作断路器自动跳闸后，能使断路器自动合闸的装置称为（）。",
      "images": [],
      "options": [
        "自动重合闸装置",
        "断路器装置",
        "备用电源自动投入装置"
      ],
      "answer": 0,
      "explanation": "自动重合闸装置可在继电保护动作使断路器跳闸后，让断路器自动合闸，其他选项无此功能。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器",
        "继电保护",
        "后"
      ]
    },
    {
      "id": 1123,
      "sourceId": "243595",
      "type": "single",
      "stem": "与真空断路器连接的引线导线弛度应该（）。",
      "images": [],
      "options": [
        "适中",
        "松弛",
        "拉紧"
      ],
      "answer": 0,
      "explanation": "引线导线弛度适中可保证连接稳定，避免过松易摆动、过紧受拉力损坏，维持真空断路器正常运行。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 1132,
      "sourceId": "243604",
      "type": "single",
      "stem": "运行中的断路器日常维护工作包括对（）的定期清扫。",
      "images": [],
      "options": [
        "二次控制回路",
        "绝缘部分",
        "不带电部分"
      ],
      "answer": 2,
      "explanation": "运行中断路器日常维护，二次控制回路和绝缘部分有特殊要求，不带电部分易积尘，定期清扫可防故障，保障其正常运行。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 1269,
      "sourceId": "243741",
      "type": "single",
      "stem": "真空断路器要求（）既能保证动触头能做直线运动，同时又不能破坏灭弧室的真空度。",
      "images": [],
      "options": [
        "静触头",
        "导电杆",
        "波纹管"
      ],
      "answer": 2,
      "explanation": "波纹管有良好伸缩性，连接动触头与外部，可让动触头直线运动，且能有效密封，保证灭弧室真空度。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器",
        "同时",
        "不能"
      ]
    },
    {
      "id": 1305,
      "sourceId": "243777",
      "type": "single",
      "stem": "柱上断路器拒合、拒跳应从（）、电气方面查明原因，分别检修处理。",
      "images": [],
      "options": [
        "机械",
        "操作",
        "运维"
      ],
      "answer": 0,
      "explanation": "柱上断路器拒合、拒跳可能因机械故障或电气问题，先从机械方面查原因，再对电气排查检修。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 1411,
      "sourceId": "288741",
      "type": "single",
      "stem": "通常要求真空断路器的触头材料具有的性能之一是（）。",
      "images": [],
      "options": [
        "耐弧性强",
        "导热性能差",
        "绝缘性能强"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 514,
      "sourceId": "242986",
      "type": "judge",
      "stem": "负荷开关可切断正常负荷电流和过负荷电流。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "负荷开关具备灭弧能力，能在正常运行时切断正常负荷电流，也可切断过负荷电流，所以表述正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "隔离开关与负荷开关",
      "trap_tags": [],
      "highlight_terms": [
        "负荷开关"
      ]
    },
    {
      "id": 515,
      "sourceId": "242987",
      "type": "judge",
      "stem": "负荷开关是用来接通和分断小容量的配电线路和负荷，它只有简单的灭弧装置，常与高压熔断器配合使用。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "负荷开关能接通和分断小容量配电线路与负荷，有简单灭弧装置，常和高压熔断器搭配使用，描述正确。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "隔离开关与负荷开关",
      "trap_tags": [],
      "highlight_terms": [
        "负荷开关",
        "熔断器",
        "只"
      ]
    },
    {
      "id": 561,
      "sourceId": "243033",
      "type": "judge",
      "stem": "隔离开关电动操作机构可适用于需要远方操作的场所。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "隔离开关电动操作机构具备远程控制功能，能通过电气信号实现远方操作，故适用于需远方操作场所。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "隔离开关与负荷开关",
      "trap_tags": [],
      "highlight_terms": [
        "隔离开关"
      ]
    },
    {
      "id": 562,
      "sourceId": "243034",
      "type": "judge",
      "stem": "隔离开关分闸时，三相动触头应在同一平面。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "隔离开关分闸时，三相动触头在同一平面可保证分合闸一致性和稳定性，利于设备正常运行和安全操作。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "隔离开关与负荷开关",
      "trap_tags": [],
      "highlight_terms": [
        "隔离开关",
        "同一"
      ]
    },
    {
      "id": 1205,
      "sourceId": "243677",
      "type": "judge",
      "stem": "在配电室拉、合隔离开关后，必须现场核实触头的位置是否正确，合入后触头接触是否良好，拉开后张开的角度或距离是否符合要求。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "拉、合隔离开关后核实触头位置、接触情况及张开角度距离，能确保操作准确和设备安全，所以该说法正确。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "隔离开关与负荷开关",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "隔离开关",
        "必须",
        "后",
        "正确"
      ]
    },
    {
      "id": 1206,
      "sourceId": "243678",
      "type": "judge",
      "stem": "在配电室误拉隔离开关时，应立即将误拉开的隔离开关再合上。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "误拉隔离开关时，若已切断负荷产生电弧，再合上会引发更大短路事故，不能立即合上。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "隔离开关与负荷开关",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "隔离开关"
      ]
    },
    {
      "id": 1397,
      "sourceId": "288727",
      "type": "judge",
      "stem": "隔离开关是隔离电源用的电器，它具有灭弧装置，能切断短路电流。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "隔离开关与负荷开关",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "隔离开关",
        "短路"
      ]
    },
    {
      "id": 551,
      "sourceId": "243023",
      "type": "single",
      "stem": "高压熔断器熔丝熔断后，撞击器使负荷开关(高压交流接触器)跳闸，可防止由于（）而造成电气设备损坏。",
      "images": [],
      "options": [
        "缺相运行",
        "过电压运行",
        "欠电压运行"
      ],
      "answer": 0,
      "explanation": "高压熔断器一相熔丝熔断会造成缺相，若不跳闸，电气设备缺相运行易损坏，撞击器使开关跳闸可防此情况。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "隔离开关与负荷开关",
      "trap_tags": [],
      "highlight_terms": [
        "负荷开关",
        "熔断器",
        "后"
      ]
    },
    {
      "id": 1134,
      "sourceId": "243606",
      "type": "single",
      "stem": "运行中隔离开关电气连接部分巡视检查项目包括（）。",
      "images": [],
      "options": [
        "桩头截面积是否足够",
        "所使用连接材料是否合格",
        "桩头接触是否良好，有无发热现象"
      ],
      "answer": 2,
      "explanation": "运行中隔离开关电气连接部分巡视重点是实际运行状态，桩头接触及发热情况能直接反映连接状况，A、B是设计安装考虑内容。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "隔离开关与负荷开关",
      "trap_tags": [],
      "highlight_terms": [
        "隔离开关"
      ]
    },
    {
      "id": 276,
      "sourceId": "242748",
      "type": "judge",
      "stem": "当使用熔断器保护高压线路时，一般采用具有全范围保护特性的高压熔断器。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "全范围保护特性的高压熔断器能在短路、过载等多种故障时动作，有效保护高压线路，所以用它保护合理。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "熔断器",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "熔断器",
        "一般"
      ]
    },
    {
      "id": 526,
      "sourceId": "242998",
      "type": "judge",
      "stem": "高分断能力高压熔断器一般均不装设撞击器。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "高分断能力高压熔断器有的会装设撞击器，用于触发相关保护动作，并非一般均不装设。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "熔断器",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "熔断器",
        "一般"
      ]
    },
    {
      "id": 685,
      "sourceId": "243157",
      "type": "judge",
      "stem": "拉、合跌落式熔断器应缓慢平稳，但用力不能过猛，以免损坏跌落式熔断器。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "拉、合跌落式熔断器应果断迅速，不可缓慢平稳，缓慢易产生电弧引发事故，并非用力问题。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "熔断器",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "熔断器",
        "不能"
      ]
    },
    {
      "id": 936,
      "sourceId": "243408",
      "type": "judge",
      "stem": "限流式高压熔断器内部设有限制和调整短路电流大小的装置。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "限流式高压熔断器是利用熔体熔断时灭弧来限制短路电流，并非内部设专门限制和调整短路电流大小的装置。",
      "orig_cat": "电工基础",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "熔断器",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "熔断器",
        "短路"
      ]
    },
    {
      "id": 524,
      "sourceId": "242996",
      "type": "single",
      "stem": "高分断能力高压熔断器的特点之一是分断（）的能力强。",
      "images": [],
      "options": [
        "负荷电流",
        "短路电流",
        "过负荷电流"
      ],
      "answer": 1,
      "explanation": "高分断能力高压熔断器主要用于保护电路，短路电流大危害高，其特点就是分断短路电流能力强。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "熔断器",
      "trap_tags": [],
      "highlight_terms": [
        "熔断器"
      ]
    },
    {
      "id": 525,
      "sourceId": "242997",
      "type": "single",
      "stem": "高分断能力高压熔断器可适用于在（）的电气回路作保护之用。",
      "images": [],
      "options": [
        "漏电电流较小",
        "短路电流较小",
        "短路电流较大"
      ],
      "answer": 2,
      "explanation": "高分断能力高压熔断器灭弧能力强，能切断大电流，适合短路电流较大的电气回路作保护。",
      "orig_cat": "电器与设备",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "熔断器",
      "trap_tags": [],
      "highlight_terms": [
        "熔断器"
      ]
    },
    {
      "id": 552,
      "sourceId": "243024",
      "type": "single",
      "stem": "高压熔断器熔体中间焊有（）的小锡（）球。",
      "images": [],
      "options": [
        "降低熔点",
        "升高熔点",
        "保持熔体材料熔点"
      ],
      "answer": 0,
      "explanation": "小锡球与熔体金属形成低熔点合金，焊接在熔体中间，可降低整体熔点，使熔体在过载时更易熔断。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "熔断器",
      "trap_tags": [],
      "highlight_terms": [
        "熔断器"
      ]
    },
    {
      "id": 553,
      "sourceId": "243025",
      "type": "single",
      "stem": "高压熔断器以动作特性可分为（）和固定式。",
      "images": [],
      "options": [
        "自动跌落式",
        "插入式",
        "非限流式"
      ],
      "answer": 0,
      "explanation": "高压熔断器按动作特性分自动跌落式和固定式，自动跌落式在熔断时熔管会自动跌落，与固定式有别。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "熔断器",
      "trap_tags": [],
      "highlight_terms": [
        "熔断器"
      ]
    },
    {
      "id": 187,
      "sourceId": "242659",
      "type": "judge",
      "stem": "触头断开后，触头之间如果电弧已熄灭，则电路实际上没有被切断。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "触头断开且电弧熄灭，意味着电流通路被阻断，电路已切断，说电路实际上没被切断错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "高压开关设备",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "后",
        "没有"
      ]
    },
    {
      "id": 645,
      "sourceId": "243117",
      "type": "judge",
      "stem": "交流电路中，电弧电流瞬时过零时电弧将消失，此后若触头间的介质击穿电压小于等于恢复电压，则电弧将重燃。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "交流电弧电流过零会消失，若触头间介质击穿电压≤恢复电压，意味着绝缘被破坏，具备导电条件，电弧会重燃。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "高压开关设备",
      "trap_tags": [],
      "highlight_terms": [
        "后"
      ]
    },
    {
      "id": 20,
      "sourceId": "242492",
      "type": "single",
      "stem": "110KV及以下线路保护测控装置，当开关在跳位而（），延时10s报TWJ异常。",
      "images": [],
      "options": [
        "线路有压",
        "线路无压",
        "线路有流"
      ],
      "answer": 2,
      "explanation": "110KV及以下线路保护测控，开关在跳位时正常应无流，若线路有流，延时10s报TWJ异常。",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "高压开关设备",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "110KV",
        "10s"
      ]
    },
    {
      "id": 188,
      "sourceId": "242660",
      "type": "single",
      "stem": "触头间的（）是指触头间电弧暂时熄灭后外电路施加在触头间的电压。",
      "images": [],
      "options": [
        "恢复电压",
        "额定工作电压",
        "介质击穿电压"
      ],
      "answer": 0,
      "explanation": "恢复电压定义为触头间电弧暂时熄灭后外电路施加于触头间的电压，符合题目描述，额定、击穿电压定义与此不同 。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "高压开关设备",
      "trap_tags": [],
      "highlight_terms": [
        "后"
      ]
    },
    {
      "id": 1198,
      "sourceId": "243670",
      "type": "single",
      "stem": "在开关电器中，利用电弧与固体介质接触来达到加速灭弧的原理之一是（）。",
      "images": [],
      "options": [
        "使电弧温度迅速降低",
        "使电弧面积迅速扩大",
        "使电弧迅速拉长"
      ],
      "answer": 0,
      "explanation": "电弧与固体介质接触，热量快速传导至介质，致电弧温度迅速降低，削弱游离作用，利于加速灭弧。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "高压开关设备",
      "trap_tags": [],
      "highlight_terms": [
        "在开关电器中",
        "利用电弧与固"
      ]
    },
    {
      "id": 1270,
      "sourceId": "243742",
      "type": "single",
      "stem": "真空灭弧室的金属屏蔽筒的作用之一是（）。",
      "images": [],
      "options": [
        "导电作用",
        "吸附电弧产生的金属蒸气",
        "绝缘作用"
      ],
      "answer": 1,
      "explanation": "真空灭弧室中，金属屏蔽筒可吸附电弧产生的金属蒸气，防止其污染绝缘外壳，保证灭弧室性能稳定。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "高压开关设备",
      "trap_tags": [],
      "highlight_terms": [
        "真空灭弧室的",
        "金属屏蔽筒的"
      ]
    },
    {
      "id": 1271,
      "sourceId": "243743",
      "type": "single",
      "stem": "真空灭弧室的绝缘外壳采用玻璃制作时主要缺点是（）。",
      "images": [],
      "options": [
        "加工困难",
        "承受冲击的机械强度差",
        "不易与金属封接"
      ],
      "answer": 1,
      "explanation": "玻璃材质较脆，相比其他材料承受冲击的机械强度差，这是真空灭弧室绝缘外壳用玻璃的主要缺点。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "高压开关设备",
      "trap_tags": [],
      "highlight_terms": [
        "真空灭弧室的",
        "绝缘外壳采用"
      ]
    },
    {
      "id": 1382,
      "sourceId": "288712",
      "type": "single",
      "stem": "触头间恢复电压的大小与触头间（）等因素有关。",
      "images": [],
      "options": [
        "电源电压",
        "温度",
        "距离"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "高压开关设备",
      "trap_tags": [],
      "highlight_terms": [
        "触头间恢复电",
        "压的大小与触"
      ]
    },
    {
      "id": 108,
      "sourceId": "242580",
      "type": "single",
      "stem": "变电所电气主接线采用（），在母线故障或检修时，配电所将全所停电。",
      "images": [],
      "options": [
        "桥接线",
        "单母线接线",
        "单母线分段接线"
      ],
      "answer": 1,
      "explanation": "单母线接线所有回路接于一条母线，母线故障或检修时无备用电源，会使配电所全所停电，桥接线和分段接线有一定保障",
      "orig_cat": "线路与敷设",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "变电所电气主",
        "在母线故障或"
      ]
    },
    {
      "id": 451,
      "sourceId": "242923",
      "type": "single",
      "stem": "断路器发生故障或事故，经检修恢复送电后应进行（）。",
      "images": [],
      "options": [
        "正常巡视",
        "特殊巡视",
        "定期巡视"
      ],
      "answer": 1,
      "explanation": "断路器故障或事故检修恢复送电后状况特殊，可能有潜在问题，特殊巡视能针对性检查保障安全。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "断路器",
        "后"
      ]
    },
    {
      "id": 454,
      "sourceId": "242926",
      "type": "single",
      "stem": "断路器在故障分闸时拒动，造成越级分闸，在恢复系统送电前，应将发生拒动的断路器（）。",
      "images": [],
      "options": [
        "手动合闸",
        "脱离系统并保持原状",
        "手动分闸"
      ],
      "answer": 1,
      "explanation": "拒动断路器可能存在故障隐患，恢复送电前将其脱离系统并保持原状，可避免再次引发问题确保安全。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 638,
      "sourceId": "243110",
      "type": "single",
      "stem": "检修工作时凡一经合闸就可送电到工作地点的断路器和隔离开关的操作手把上应悬挂:（）。",
      "images": [],
      "options": [
        "止步，高压危险",
        "禁止合闸，有人工作",
        "禁止攀登，高压危险"
      ],
      "answer": 1,
      "explanation": "检修时为防他人误合闸致危险，在断路器和隔离开关操作手把挂“禁止合闸，有人工作”警示。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "隔离开关",
        "断路器"
      ]
    },
    {
      "id": 1306,
      "sourceId": "243778",
      "type": "single",
      "stem": "柱上断路器停电操作完成后，应悬挂（）标识牌。",
      "images": [],
      "options": [
        "禁止合闸，线路有电",
        "止步，有电危险",
        "严禁合闸，线路有人工作"
      ],
      "answer": 2,
      "explanation": "柱上断路器停电后挂“严禁合闸，线路有人工作”，可警示他人勿合闸，保障线路检修人员安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "断路器",
        "后"
      ]
    },
    {
      "id": 391,
      "sourceId": "242863",
      "type": "single",
      "stem": "电路中负荷为（）时，触头间恢复电压等于电源电压，有利于电弧熄灭。",
      "images": [],
      "options": [
        "电感性负载",
        "电容性负载",
        "电阻性负载"
      ],
      "answer": 2,
      "explanation": "电阻性负载电流与电压同相，触头断开时恢复电压无相位差且等于电源电压，无额外能量助燃，利于灭弧。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "电路中负荷为",
        "触头间恢复电"
      ]
    },
    {
      "id": 962,
      "sourceId": "243434",
      "type": "single",
      "stem": "小电流真空灭弧室一般采用（）触头。",
      "images": [],
      "options": [
        "圆盘形",
        "横向磁场",
        "纵向磁场"
      ],
      "answer": 0,
      "explanation": "小电流真空灭弧室电流小，灭弧要求低，圆盘形触头结构简单、成本低，能满足其使用需求。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 243,
      "sourceId": "242715",
      "type": "single",
      "stem": "当车间电气火灾发生时，应首先切断电源，切断电源的第一步是（）。",
      "images": [],
      "options": [
        "报告负责人请求断总电源",
        "拉开断路器",
        "拉开刀开关"
      ],
      "answer": 1,
      "explanation": "断路器有过载、短路等保护功能，能快速切断故障电路，车间电气火灾时先拉它可迅速断电防事故扩大。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "电气灭火",
      "trap_tags": [],
      "highlight_terms": [
        "首先"
      ]
    },
    {
      "id": 290,
      "sourceId": "242762",
      "type": "single",
      "stem": "导线接头、控制器触点等接触不良是诱发电气火灾的重要原因。所谓\"接触不良\"，其本质原因是（）。",
      "images": [],
      "options": [
        "触头、接触点电阻变大引起功耗增大",
        "触头接触点电阻变小引起电流增大",
        "触头、接触点电阻变化引发过电压"
      ],
      "answer": 0,
      "explanation": "接触不良时触头、接触点电阻变大，根据P=I²R，电流一定，电阻大则功耗增大，易发热诱发火灾。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "电气灭火",
      "trap_tags": [],
      "highlight_terms": [
        "控制器触点等",
        "接触不良是诱"
      ]
    },
    {
      "id": 189,
      "sourceId": "242661",
      "type": "single",
      "stem": "触头间介质击穿电压是指（）。",
      "images": [],
      "options": [
        "触头间产生电弧的最小电压",
        "电源电压",
        "电气试验时加在触头间的电压"
      ],
      "answer": 0,
      "explanation": "触头间介质击穿意味着产生电弧，介质击穿电压就是使触头间产生电弧所需的最小电压。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [],
      "highlight_terms": [
        "触头间介质击",
        "穿电压是指"
      ]
    },
    {
      "id": 856,
      "sourceId": "243328",
      "type": "single",
      "stem": "手车式开关柜断路器手车在试验位置时摇不进的原因之一是（）。",
      "images": [],
      "options": [
        "断路器在合闸位置",
        "断路器在分闸位置",
        "接地开关在分闸位置"
      ],
      "answer": 0,
      "explanation": "手车式开关柜规定，断路器合闸时摇进有安全风险，为防误操作，合闸状态下摇不进，故原因是断路器在合闸位置。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "高压开关设备",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 18,
      "sourceId": "242490",
      "type": "judge",
      "stem": "10kV线路的继电保护，一般配置电流速断和过电流保护、限时电流速断保护。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "10kV线路继电保护常配电流速断、过电流及限时电流速断保护，以满足线路不同故障时快速可靠动作需求。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "10kV",
        "继电保护",
        "电流速断",
        "过电流保护",
        "一般"
      ]
    },
    {
      "id": 183,
      "sourceId": "242655",
      "type": "judge",
      "stem": "除了限时电流速断保护外，35kV及以上的电力线路有时还设置低电压保护。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "35kV及以上电力线路为提高供电可靠性和保护灵敏度，除限时电流速断保护外，有时会设置低电压保护。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "35kV",
        "电流速断"
      ]
    },
    {
      "id": 355,
      "sourceId": "242827",
      "type": "judge",
      "stem": "电力线路电流速断保护是按躲过本线路末端最大短路电流来整定。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电流速断保护需快速切除故障，按躲过本线路末端最大短路电流整定，可避免无选择性动作，确保保护可靠性。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [],
      "highlight_terms": [
        "电流速断",
        "短路"
      ]
    },
    {
      "id": 356,
      "sourceId": "242828",
      "type": "judge",
      "stem": "电力线路过电流保护的动作电流按躲过最大负荷电流整定。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "过电流保护动作电流按躲过最大负荷电流整定，可避免正常负荷电流使保护误动，保障电力线路可靠运行。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [],
      "highlight_terms": [
        "过电流保护"
      ]
    },
    {
      "id": 360,
      "sourceId": "242832",
      "type": "judge",
      "stem": "电力用户6~10kV线路的继电保护，一般只配置电流速断保护。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "6~10kV线路除电流速断保护，还常配置过电流保护、过负荷保护等，仅配置电流速断保护不能满足全面保护需求。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "10kV",
        "继电保护",
        "电流速断",
        "一般",
        "只"
      ]
    },
    {
      "id": 380,
      "sourceId": "242852",
      "type": "judge",
      "stem": "电流继电器的返回电流除以动作电流，叫做电流继电器的返回系数。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电流继电器返回系数定义就是返回电流与动作电流的比值，所以“电流继电器的返回电流除以动作电流，叫做返回系数”表述正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [],
      "highlight_terms": [
        "电流继电器的",
        "返回电流除以"
      ]
    },
    {
      "id": 383,
      "sourceId": "242855",
      "type": "judge",
      "stem": "电流速断保护具有可靠的选择性和速动性，多用作线路或电气设备的主要保护。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电流速断保护按躲过最大短路电流整定，能快速切断故障，可保证选择性和速动性，常作为线路或电气设备主要保护。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [],
      "highlight_terms": [
        "电流速断"
      ]
    },
    {
      "id": 432,
      "sourceId": "242904",
      "type": "judge",
      "stem": "动断接点是指继电器动作时处于断开状态的接点。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "动断接点特性就是继电器未动作时闭合，动作时断开，题中描述与动断接点定义相符。",
      "orig_cat": "电器与设备",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [],
      "highlight_terms": [
        "动断接点是指",
        "继电器动作时"
      ]
    },
    {
      "id": 603,
      "sourceId": "243075",
      "type": "judge",
      "stem": "衡量继电保护的好坏，最重要的是看其是否具有速动性。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "衡量继电保护好坏不能仅看速动性，还需考虑选择性、灵敏性、可靠性等多方面因素，故该说法错误。",
      "orig_cat": "其他",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "继电保护"
      ]
    },
    {
      "id": 617,
      "sourceId": "243089",
      "type": "judge",
      "stem": "继电保护的可靠性是指发生了属于它该动作的故障，它能可靠动作;而在不该动作时，它能可靠不动。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "继电保护可靠性就是在应动作的故障时可靠动作，不该动作时可靠不动，这是其重要特性，故描述正确。",
      "orig_cat": "其他",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [],
      "highlight_terms": [
        "继电保护"
      ]
    },
    {
      "id": 619,
      "sourceId": "243091",
      "type": "judge",
      "stem": "继电保护只需要可靠性，不需要灵敏性。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "继电保护既需可靠性，也需灵敏性。灵敏性确保能快速准确动作切除故障，二者对保护系统都至关重要。",
      "orig_cat": "其他",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "继电保护",
        "只"
      ]
    },
    {
      "id": 620,
      "sourceId": "243092",
      "type": "judge",
      "stem": "继电保护装置的任务之一是当电力系统中某电气元件发生故障时，保护装置能自动、迅速、有选择地将故障元件从电力系统中切除。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "继电保护装置重要任务就是在电气元件故障时，自动、迅速且有选择性地将故障元件从电力系统切除。",
      "orig_cat": "其他",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [],
      "highlight_terms": [
        "继电保护"
      ]
    },
    {
      "id": 621,
      "sourceId": "243093",
      "type": "judge",
      "stem": "继电器是一种在其输入物理量(电气量或非电气量)达到规定值时，其电气输出电路被接通的自动装置。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "继电器输入物理量达规定值时，电气输出电路不一定是接通，也可能是断开，故原表述错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "继电器是一种",
        "在其输入物理"
      ]
    },
    {
      "id": 713,
      "sourceId": "243185",
      "type": "judge",
      "stem": "灵敏性是指继电保护对整个系统内故障的反应能力。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "灵敏性是指继电保护对其保护范围内故障或异常状态的反应能力，并非整个系统内，表述错误。",
      "orig_cat": "其他",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "继电保护"
      ]
    },
    {
      "id": 735,
      "sourceId": "243207",
      "type": "judge",
      "stem": "能使继电器动合接点由断开状态到闭合状态的最小电流称为动作电流。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "动作电流定义就是能让继电器动合接点从断开到闭合的最小电流，此描述与定义相符，所以表述正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [],
      "highlight_terms": [
        "能使继电器动",
        "合接点由断开"
      ]
    },
    {
      "id": 937,
      "sourceId": "243409",
      "type": "judge",
      "stem": "限时电流速断保护可以保护线路全长。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "限时电流速断保护通过整定动作电流和时限，能与相邻保护配合，可实现对本线路全长的保护。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [],
      "highlight_terms": [
        "电流速断",
        "可以"
      ]
    },
    {
      "id": 969,
      "sourceId": "243441",
      "type": "judge",
      "stem": "新装电容器组投运前，继电保护装置应定值正确并处于投运位置。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "新装电容器组投运前，继电保护装置需定值正确且投运，这样才能在异常时准确动作，保障电容器组安全稳定运行。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [],
      "highlight_terms": [
        "继电保护",
        "正确"
      ]
    },
    {
      "id": 973,
      "sourceId": "243445",
      "type": "judge",
      "stem": "信号继电器可以自保持，也可以不保持。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "信号继电器一般用于发出信号，本身不具备自保持功能，通常需额外电路实现，所以说可自保持也可不保持错误。",
      "orig_cat": "电器与设备",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 1201,
      "sourceId": "243673",
      "type": "judge",
      "stem": "在靠近线路末端附近发生短路故障时，短路电流达不到动作值，电流速断保护不会启动。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "线路末端短路电流小，若达不到电流速断保护动作值，保护装置无法获得启动能量，故不会启动。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [],
      "highlight_terms": [
        "电流速断",
        "短路"
      ]
    },
    {
      "id": 1296,
      "sourceId": "243768",
      "type": "judge",
      "stem": "中间继电器用于增加触点数量和触点容量，具有动合接点和动断接点。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "中间继电器功能是增加触点数量与容量，其结构包含动合和动断接点，可满足不同控制需求。",
      "orig_cat": "电器与设备",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [],
      "highlight_terms": [
        "中间继电器用",
        "于增加触点数"
      ]
    },
    {
      "id": 1311,
      "sourceId": "243783",
      "type": "judge",
      "stem": "自动重合闸只对瞬时性故障有效，对永久性故障毫无意义。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "瞬时性故障消除后重合闸可恢复供电，而永久性故障重合会再次跳闸，故自动重合闸只对瞬时性故障有效。",
      "orig_cat": "其他",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [],
      "highlight_terms": [
        "只"
      ]
    },
    {
      "id": 458,
      "sourceId": "242930",
      "type": "single",
      "stem": "对变配电所内的电气设备、备用设备及继电保护自动装置等需定期进行（）和轮换。",
      "images": [],
      "options": [
        "检修",
        "试验",
        "更换"
      ],
      "answer": 1,
      "explanation": "电气设备等需定期试验，可检测性能、发现隐患，保障运行可靠，而检修、更换并非定期必然操作。",
      "orig_cat": "其他",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [],
      "highlight_terms": [
        "继电保护"
      ]
    },
    {
      "id": 594,
      "sourceId": "243066",
      "type": "single",
      "stem": "过补偿方式可避免（）的产生，因此得到广泛采用。",
      "images": [],
      "options": [
        "谐振过电流",
        "谐振过电压",
        "操作过电压"
      ],
      "answer": 1,
      "explanation": "过补偿使系统不易达谐振条件，能避免谐振时电压急剧升高形成谐振过电压，故而广泛采用。",
      "orig_cat": "其他",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [],
      "highlight_terms": [
        "过补偿方式可",
        "因此得到广泛"
      ]
    },
    {
      "id": 595,
      "sourceId": "243067",
      "type": "single",
      "stem": "过电流保护是（）保护的后备保护。",
      "images": [],
      "options": [
        "过电压",
        "电流速断",
        "过负荷"
      ],
      "answer": 1,
      "explanation": "电流速断保护有动作死区，过电流保护能在速断保护范围外故障时动作，作为电流速断保护的后备。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [],
      "highlight_terms": [
        "过电流保护",
        "后"
      ]
    },
    {
      "id": 618,
      "sourceId": "243090",
      "type": "single",
      "stem": "继电保护动作的选择性，可以通过合理整定（）和上下级保护的动作时限来实现。",
      "images": [],
      "options": [
        "动作电压",
        "动作范围",
        "动作值"
      ],
      "answer": 2,
      "explanation": "继电保护选择性靠合理整定动作值和上下级动作时限实现，动作值确定保护启动条件，确保故障时精准动作。",
      "orig_cat": "其他",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [],
      "highlight_terms": [
        "继电保护",
        "可以"
      ]
    },
    {
      "id": 734,
      "sourceId": "243206",
      "type": "single",
      "stem": "能使继电器动合接点由断开状态到闭合状态的（）电流称为动作电流。",
      "images": [],
      "options": [
        "最大",
        "最小",
        "所有"
      ],
      "answer": 1,
      "explanation": "继电器动合接点从断开到闭合，刚好能实现该转变的最小电流才是动作电流，所以选最小的。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [],
      "highlight_terms": [
        "能使继电器动",
        "合接点由断开"
      ]
    },
    {
      "id": 834,
      "sourceId": "243306",
      "type": "single",
      "stem": "时间继电器的（）接点是指继电器通足够大的电时经所需要的时间(整定时间)闭合的接点。",
      "images": [],
      "options": [
        "瞬时动合",
        "延时动合",
        "瞬时动断"
      ],
      "answer": 1,
      "explanation": "时间继电器需经整定时间动作，“延时动合”接点在通电达整定时间闭合，符合描述。",
      "orig_cat": "电器与设备",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [],
      "highlight_terms": [
        "时间继电器的",
        "接点是指继电"
      ]
    },
    {
      "id": 1069,
      "sourceId": "243541",
      "type": "single",
      "stem": "以电气回路为基础，将继电器和各元件的线圈、触点按保护动作顺序，自左而右、自上而下绘制的接线图，称为（）。",
      "images": [],
      "options": [
        "原理图",
        "展开图",
        "安装图"
      ],
      "answer": 1,
      "explanation": "展开图是以电气回路为基础，按保护动作顺序，将继电器和元件线圈、触点自左而右、自上而下绘制的接线图。",
      "orig_cat": "电器与设备",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [],
      "highlight_terms": [
        "以电气回路为",
        "将继电器和各"
      ]
    },
    {
      "id": 1072,
      "sourceId": "243544",
      "type": "single",
      "stem": "以下动作后必须有自保持回路的是（）。",
      "images": [],
      "options": [
        "轻瓦斯保护",
        "重瓦斯保护",
        "差动保护"
      ],
      "answer": 1,
      "explanation": "重瓦斯保护动作需跳闸，自保持回路可防止触点返回使跳闸命令中断，确保可靠切断电源，轻、差动保护无此必要。",
      "orig_cat": "其他",
      "b1_chapter": "变压器与互感器",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "必须",
        "后"
      ]
    },
    {
      "id": 1103,
      "sourceId": "243575",
      "type": "single",
      "stem": "用作线路或电气设备的主要保护是（）。",
      "images": [],
      "options": [
        "电流速断",
        "过电压",
        "过负荷"
      ],
      "answer": 0,
      "explanation": "电流速断能快速切断短路故障，避免设备损坏和事故扩大，可作为线路或电气设备主要保护，其他功能侧重不同。",
      "orig_cat": "其他",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护",
      "trap_tags": [],
      "highlight_terms": [
        "用作线路或电",
        "气设备的主要"
      ]
    },
    {
      "id": 74,
      "sourceId": "242546",
      "type": "judge",
      "stem": "安装接线图是以屏面布置图为基础，以原理图为依据而绘制成的接线图，是一种指导屏柜上配线工作的图纸。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "安装接线图的确基于屏面布置图，依据原理图绘制，能清晰指导屏柜配线工作，故“以其指导屏柜配线”说法正确。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "二次回路与图纸",
      "trap_tags": [],
      "highlight_terms": [
        "安装接线图是",
        "以屏面布置图"
      ]
    },
    {
      "id": 80,
      "sourceId": "242552",
      "type": "judge",
      "stem": "按图纸的作用，二次回路的图纸可分为设计图和安装图。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "按作用二次回路图纸分原理接线图、展开接线图和安装接线图，并非设计图和安装图，所以该说法错误。",
      "orig_cat": "其他",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "二次回路与图纸",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "按图纸的作用",
        "二次回路的图"
      ]
    },
    {
      "id": 81,
      "sourceId": "242553",
      "type": "judge",
      "stem": "按原理图表现的形式，可分为归总式原理图及展开式原理图。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "原理图表现形式通常分为归总式和展开式两种，这是电气领域对原理图分类的常见方式。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "二次回路与图纸",
      "trap_tags": [],
      "highlight_terms": [
        "按原理图表现",
        "可分为归总式"
      ]
    },
    {
      "id": 153,
      "sourceId": "242625",
      "type": "judge",
      "stem": "不在一起的二次设备之间的连接线应使用回路编号法。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "不在一起的二次设备连接线用回路编号法，能清晰标识、方便安装维护及故障排查，利于二次回路管理。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "二次回路与图纸",
      "trap_tags": [],
      "highlight_terms": [
        "不在一起的二",
        "次设备之间的"
      ]
    },
    {
      "id": 479,
      "sourceId": "242951",
      "type": "judge",
      "stem": "对于同一屏内或同一箱内的二次设备，相隔距离近，相互之间的连线多，回路多，采用相对编号很难避免重号，而且不便查线和施工。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "同一屏或箱内二次设备距离近、连线回路多，相对编号便于查线施工，能避免重号，并非题干所说不便且难避免重号。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "二次回路与图纸",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "同一"
      ]
    },
    {
      "id": 489,
      "sourceId": "242961",
      "type": "judge",
      "stem": "二次回路的准确读图顺序是先直流、后交流，先上后下，先左后右。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "二次回路准确读图顺序是先交流、后直流，先上后下、先左后右，题干中“先直流、后交流”说法错误。",
      "orig_cat": "其他",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "二次回路与图纸",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "先",
        "后"
      ]
    },
    {
      "id": 490,
      "sourceId": "242962",
      "type": "judge",
      "stem": "二次回路接线图，通常是指在图纸上使用数字符号及文字符号按一定规则连接来对二次回路进行描述。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "二次回路接线图是用图形符号和文字符号，按一定规则绘制连接来描述二次回路，并非数字符号，所以表述错误。",
      "orig_cat": "电器与设备",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "二次回路与图纸",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "二次回路接线",
        "通常是指在图"
      ]
    },
    {
      "id": 1157,
      "sourceId": "243629",
      "type": "judge",
      "stem": "在电缆牌和安装接线图上，只要注明电缆编号即可。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电缆牌和安装接线图除注明电缆编号，还需标注规格、起点、终点等信息，仅注明编号不完整。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "二次回路与图纸",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "只"
      ]
    },
    {
      "id": 1259,
      "sourceId": "243731",
      "type": "judge",
      "stem": "展开式原理图以二次回路的每个独立电源来划分单元进行编制。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "二次回路展开式原理图按每个独立电源划分单元编制，可清晰展现各电源相关回路情况，便于分析和维护，所以该说法正确。",
      "orig_cat": "其他",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "二次回路与图纸",
      "trap_tags": [],
      "highlight_terms": [
        "展开式原理图",
        "以二次回路的"
      ]
    },
    {
      "id": 1430,
      "sourceId": "288760",
      "type": "judge",
      "stem": "在展开式原理图中，属于同一元件的线圈、接点，应采用相同的文字符号表示。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "电器与设备",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "二次回路与图纸",
      "trap_tags": [],
      "highlight_terms": [
        "同一"
      ]
    },
    {
      "id": 73,
      "sourceId": "242545",
      "type": "single",
      "stem": "安装接线图对各元件和端子排都采用（）进行编号。",
      "images": [],
      "options": [
        "相对编号法",
        "相对顺序法",
        "绝对编号法"
      ],
      "answer": 0,
      "explanation": "安装接线图需清晰体现元件连接关系，相对编号法能明确两设备间连接对应，便于施工接线，故用其编号。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "二次回路与图纸",
      "trap_tags": [],
      "highlight_terms": [
        "安装接线图对",
        "各元件和端子"
      ]
    },
    {
      "id": 76,
      "sourceId": "242548",
      "type": "single",
      "stem": "安装图按其（）分为屏面布置图及安装接线图。",
      "images": [],
      "options": [
        "原理",
        "作用",
        "性质"
      ],
      "answer": 1,
      "explanation": "安装图按作用分屏面布置图和安装接线图，前者用于展示屏面元件布局，后者用于指导接线施工。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "二次回路与图纸",
      "trap_tags": [],
      "highlight_terms": [
        "分为屏面布置",
        "图及安装接线"
      ]
    },
    {
      "id": 86,
      "sourceId": "242558",
      "type": "single",
      "stem": "把设备编号和接线端子编号加在一起，每一个接线端子就有了唯一的（）。",
      "images": [],
      "options": [
        "设备文字符号",
        "回路编号",
        "相对编号"
      ],
      "answer": 2,
      "explanation": "设备编号与接线端子编号相加，能让每个接线端子有唯一标识，相对编号正具备此特性，可实现一对一对应 。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "二次回路与图纸",
      "trap_tags": [],
      "highlight_terms": [
        "把设备编号和",
        "接线端子编号"
      ]
    },
    {
      "id": 471,
      "sourceId": "242943",
      "type": "single",
      "stem": "对于二次回路的标号，按线的性质、用途进行编号叫（）。",
      "images": [],
      "options": [
        "相对编号法",
        "绝对编号法",
        "回路编号法"
      ],
      "answer": 2,
      "explanation": "二次回路按线性质、用途编号是回路编号法，它依据线特点编号，与相对、绝对编号法概念不同。",
      "orig_cat": "其他",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "二次回路与图纸",
      "trap_tags": [],
      "highlight_terms": [
        "对于二次回路",
        "用途进行编号"
      ]
    },
    {
      "id": 590,
      "sourceId": "243062",
      "type": "single",
      "stem": "关于回路编号的说法，不正确的是（）。",
      "images": [],
      "options": [
        "在电气回路中，连于一点上的所有导线均标以相同的回路编号",
        "经动断触点相连的两段线路给于相同的回路编号",
        "需要标明回路的相别时，可在数字编号的前面增注文字或字母符号"
      ],
      "answer": 1,
      "explanation": "动断触点断开时两段线路状态不同，不应给相同回路编号，而连于一点导线及标相别情况说法正确。",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "二次回路与图纸",
      "trap_tags": [],
      "highlight_terms": [
        "正确"
      ]
    },
    {
      "id": 951,
      "sourceId": "243423",
      "type": "single",
      "stem": "相对编号常用于（）中。",
      "images": [],
      "options": [
        "安装接线图",
        "屏面布置图",
        "归总式原理图"
      ],
      "answer": 0,
      "explanation": "相对编号可清晰表明设备连接关系，安装接线图需明确各元件接线，用相对编号能方便施工接线与检修。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "二次回路与图纸",
      "trap_tags": [],
      "highlight_terms": [
        "相对编号常用"
      ]
    },
    {
      "id": 964,
      "sourceId": "243436",
      "type": "single",
      "stem": "小母线编号中，符号\"~\"表示（）性质。",
      "images": [],
      "options": [
        "正极",
        "负极",
        "交流"
      ],
      "answer": 2,
      "explanation": "在小母线编号里，电气符号有特定含义，“~”是通用交流符号，用于表示交流性质。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "二次回路与图纸",
      "trap_tags": [],
      "highlight_terms": [
        "小母线编号中",
        "符号"
      ]
    },
    {
      "id": 477,
      "sourceId": "242949",
      "type": "judge",
      "stem": "对于两侧都有电源，而且能同时供电的电力线路，通常都设置方向继电器，用以判别电流方向，使事故停电范围限制在最小区域内。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "两侧有电源且能同时供电线路，方向继电器可判别电流方向，据此精准动作，将事故停电范围缩至最小。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "同时"
      ]
    },
    {
      "id": 647,
      "sourceId": "243119",
      "type": "judge",
      "stem": "交流电压供给操作电源，只有在发生短路事故时或者在负荷电流较大时，变流器中才会有足够的二次电流作为继电保护跳闸之用。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "交流电压供操作电源时，正常运行及故障等多种情况都可能使变流器有二次电流用于保护跳闸，非仅特定情况。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "倒闸操作",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "继电保护",
        "短路",
        "只"
      ]
    },
    {
      "id": 251,
      "sourceId": "242723",
      "type": "single",
      "stem": "当电气设备发生短路事故时，可以利用短路电流经变流器供给操作回路作为（）操作电源。",
      "images": [],
      "options": [
        "储能",
        "合闸",
        "跳闸"
      ],
      "answer": 2,
      "explanation": "短路事故时，短路电流经变流器为操作回路供电，可快速切断故障，此电源用于跳闸操作避免危害扩大。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "短路",
        "可以"
      ]
    },
    {
      "id": 616,
      "sourceId": "243088",
      "type": "single",
      "stem": "继电保护的（）是指电力系统发生故障时，保护装置仅将故障元件切除，而使非故障元件仍能正常运行，以尽量缩小停电范围的一种性能。",
      "images": [],
      "options": [
        "可靠性",
        "选择性",
        "速动性"
      ],
      "answer": 1,
      "explanation": "选择性要求保护装置在系统故障时，精准切除故障元件，让非故障元件正常运行，缩小停电范围，与题干描述相符。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "倒闸操作",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "继电保护",
        "仅"
      ]
    },
    {
      "id": 1406,
      "sourceId": "288736",
      "type": "single",
      "stem": "配电室设备送电前，必须（）继电保护或自动跳闸机构。",
      "images": [],
      "options": [
        "退出",
        "断开",
        "投入"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "其他",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "倒闸操作",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "继电保护",
        "必须"
      ]
    },
    {
      "id": 457,
      "sourceId": "242929",
      "type": "judge",
      "stem": "对备用电源自动投入装置，当工作母线电压消失时，备用电源应投入。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "备用电源自动投入装置作用是保障供电，工作母线电压消失意味着供电异常，此时备用电源投入可维持供电。",
      "orig_cat": "电工基础",
      "b1_chapter": "高压开关设备",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护与二次回路",
      "trap_tags": [],
      "highlight_terms": [
        "对备用电源自",
        "当工作母线电"
      ]
    },
    {
      "id": 752,
      "sourceId": "243224",
      "type": "judge",
      "stem": "频率自动调节装置可以提高电力系统的供电可靠性。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "频率自动调节装置主要作用是维持系统频率稳定，并非直接提高供电可靠性，故该说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护与二次回路",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 1304,
      "sourceId": "243776",
      "type": "single",
      "stem": "主保护是指满足系统稳定和设备安全要求，能以最快速度（）地切除被保护元件故障的保护。",
      "images": [],
      "options": [
        "灵敏",
        "快速",
        "有选择"
      ],
      "answer": 2,
      "explanation": "主保护需快速切除故障，同时要满足系统稳定和设备安全，有选择性切除可避免影响非故障元件，保障系统运行。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "继电保护与二次回路",
      "trap_tags": [],
      "highlight_terms": [
        "主保护是指满",
        "足系统稳定和"
      ]
    },
    {
      "id": 1242,
      "sourceId": "243714",
      "type": "single",
      "stem": "在中性点不接地的电力系统中，当发生单相接地故障时，流入大地的电流若过大，就会在接地故障点出现断续电弧而引起（）。",
      "images": [],
      "options": [
        "过电压",
        "过电流",
        "过负荷"
      ],
      "answer": 0,
      "explanation": "中性点不接地系统单相接地电流大时，接地故障点断续电弧会使系统中电磁能量振荡，从而引发过电压。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "接地与接零系统",
      "trap_tags": [],
      "highlight_terms": [
        "中性点"
      ]
    },
    {
      "id": 1082,
      "sourceId": "243554",
      "type": "single",
      "stem": "应装设报警式漏电保护器而不自动切断电源的是（）。",
      "images": [],
      "options": [
        "消防用电梯",
        "员工宿舍插座回路",
        "生产用的电气设备"
      ],
      "answer": 0,
      "explanation": "消防用电梯需保障火灾等紧急情况持续运行，装设报警式漏电保护器不自动切断电源，可及时预警又维持运转。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [],
      "highlight_terms": [
        "应装设报警式",
        "漏电保护器而"
      ]
    },
    {
      "id": 221,
      "sourceId": "242693",
      "type": "judge",
      "stem": "单相220V电源供电的电气设备，应选用三极式漏电保护装置。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "单相220V电源供电设备只需两根线，应选二极式漏电保护装置，而非三极式。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "继电保护与二次回路",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "220V"
      ]
    },
    {
      "id": 1121,
      "sourceId": "243593",
      "type": "single",
      "stem": "有时候用钳表测量电流前，要把钳口开合几次，目的是（）。",
      "images": [],
      "options": [
        "消除剩余电流",
        "消除剩磁",
        "消除残余应力"
      ],
      "answer": 1,
      "explanation": "钳表铁芯易留剩磁影响测量，开合钳口能使铁芯交变磁化，减弱剩磁，确保测量电流数值准确。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "继电保护与二次回路",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "有时候用钳表",
        "要把钳口开合"
      ]
    },
    {
      "id": 41,
      "sourceId": "242513",
      "type": "judge",
      "stem": "FZ型避雷器残压比FS型避雷器残压低，适合作为发电厂和变电所电气设备的防雷保护。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "FZ型避雷器残压低，能更好限制过电压，可有效保护电气设备，适合用于发电厂和变电所防雷。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "避雷器"
      ]
    },
    {
      "id": 88,
      "sourceId": "242560",
      "type": "judge",
      "stem": "保护间隙是最简单、最经济的防雷设备，它结构十分简单，维护也方便。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "保护间隙构造不复杂，材料成本低，是简单经济防雷设备，且结构简单易于维护。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "保护间隙是最",
        "最经济的防雷"
      ]
    },
    {
      "id": 96,
      "sourceId": "242568",
      "type": "judge",
      "stem": "避雷器可以用来防护高压雷电波侵入变、配电所或其他建筑物内，避免损坏被保护设备。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "避雷器能将高压雷电波引入大地，降低其对变配电所或建筑物内设备的影响，避免设备损坏，所以说法正确。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "避雷器",
        "可以"
      ]
    },
    {
      "id": 305,
      "sourceId": "242777",
      "type": "judge",
      "stem": "低压阀型避雷器中串联的火花间隙和阀片少。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "低压阀型避雷器用于低压系统，电压低，所需灭弧和限制电压能力要求低，故串联火花间隙和阀片数量少。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "避雷器"
      ]
    },
    {
      "id": 545,
      "sourceId": "243017",
      "type": "judge",
      "stem": "高压阀型避雷器中串联的火花间隙和阀片少。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "高压阀型避雷器需承受高电压，为满足性能要求，其串联的火花间隙和阀片数量多而非少。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "避雷器"
      ]
    },
    {
      "id": 591,
      "sourceId": "243063",
      "type": "judge",
      "stem": "管型避雷器由产气管、内部间隙和外部间隙三部分组成。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "管型避雷器结构确由产气管、内部间隙和外部间隙三部分构成，此为其基本组成特征。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "避雷器"
      ]
    },
    {
      "id": 665,
      "sourceId": "243137",
      "type": "judge",
      "stem": "金属氧化物避雷器的特点包括动作迅速、无续流、残压低、通流量大等。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "金属氧化物避雷器以氧化锌阀片为核心，具备动作快、无续流、残压低、通流量大特点，能有效保护电气设备。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "避雷器"
      ]
    },
    {
      "id": 667,
      "sourceId": "243139",
      "type": "judge",
      "stem": "金属氧化性避雷器应垂直立放保管。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "金属氧化性避雷器垂直立放保管，可避免内部元件位移、受潮等，利于保持其性能和结构稳定性。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "避雷器"
      ]
    },
    {
      "id": 690,
      "sourceId": "243162",
      "type": "judge",
      "stem": "雷电按其传播方式可分为直击雷和感应雷两种。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "雷电按传播方式分类说法错误，应按危害形式分直击雷、感应雷等，传播方式并非如此划分。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "雷电按其传播",
        "方式可分为直"
      ]
    },
    {
      "id": 691,
      "sourceId": "243163",
      "type": "judge",
      "stem": "雷电波会沿着输电线侵入变、配电所或电气设备。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "雷电波能量大，输电线是导体，雷电波会沿输电线传导，进而侵入变、配电所和电气设备，所以此说法正确。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "雷电波会沿着",
        "输电线侵入变"
      ]
    },
    {
      "id": 692,
      "sourceId": "243164",
      "type": "judge",
      "stem": "雷电过电压的特点是幅值大，频率高。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "雷电过电压由雷击产生，能量巨大使幅值大，电荷快速释放与中和让频率高，所以“幅值大，频率高”表述正确。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "雷电过电压的",
        "特点是幅值大"
      ]
    },
    {
      "id": 693,
      "sourceId": "243165",
      "type": "judge",
      "stem": "雷电过电压具有热效应、电磁效应、机械效应。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "雷电过电压能量巨大，放电产生高温有热效应，变化电流有电磁效应，冲击波与静电斥力产生机械效应。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "雷电过电压具",
        "有热效应"
      ]
    },
    {
      "id": 694,
      "sourceId": "243166",
      "type": "judge",
      "stem": "雷电过电压又称为大气过电压或者外部过电压。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "雷电过电压由大气中雷电产生，源于外部自然因素，所以也被称作大气过电压或外部过电压。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "雷电过电压又",
        "称为大气过电"
      ]
    },
    {
      "id": 696,
      "sourceId": "243168",
      "type": "judge",
      "stem": "雷电后造成架空线路产生高电压冲击波，这种雷电称为直击雷。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "雷电后造成架空线路高电压冲击波的是感应雷，直击雷是雷电直接击中物体，并非此类情况，所以说法错误。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "后"
      ]
    },
    {
      "id": 754,
      "sourceId": "243226",
      "type": "judge",
      "stem": "普通阀型避雷器由于阀片热容量有限，所以不允许在内部过电压下动作。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "普通阀型避雷器阀片热容量有限，内部过电压能量大，动作会使阀片过热损坏，故不允许在其下动作。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "避雷器",
        "不允许"
      ]
    },
    {
      "id": 984,
      "sourceId": "243456",
      "type": "judge",
      "stem": "氧化锌避雷器的阀片电阻具有非线性特性，在正常工作电压作用下，呈绝缘状态;在冲击电压作用下，其阻值很小，相当于短路状态。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "氧化锌避雷器阀片电阻特性如此，正常工作电压下绝缘，冲击电压下阻值小近于短路，故描述正确。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "避雷器",
        "短路"
      ]
    },
    {
      "id": 1194,
      "sourceId": "243666",
      "type": "judge",
      "stem": "在过电压作用过去后，阀型避雷器中流过雷电流。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "过电压作用过去后，阀型避雷器的间隙恢复绝缘，阻止工频续流，此时不会流过雷电流。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "避雷器",
        "后"
      ]
    },
    {
      "id": 4,
      "sourceId": "242476",
      "type": "single",
      "stem": "（）的作用是支持导线或避雷线，使导线和避雷线固定在绝缘子或杆塔上。",
      "images": [],
      "options": [
        "支持金具",
        "连接金具",
        "接续金具"
      ],
      "answer": 0,
      "explanation": "支持金具功能为支持导线或避雷线，能将其固定在绝缘子或杆塔上，而连接金具侧重连接，接续金具用于接续，故选支持金具。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "避雷线"
      ]
    },
    {
      "id": 97,
      "sourceId": "242569",
      "type": "single",
      "stem": "避雷器与被保护设备（）连接。",
      "images": [],
      "options": [
        "串联",
        "串联或并联",
        "并联"
      ],
      "answer": 2,
      "explanation": "避雷器并联在被保护设备两端，当雷击过电压时可迅速导通泄流，保护设备免受过电压损害。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "避雷器"
      ]
    },
    {
      "id": 98,
      "sourceId": "242570",
      "type": "single",
      "stem": "避雷线的作用原理与避雷针相同，保护范围（）。",
      "images": [],
      "options": [
        "较小",
        "较大",
        "相同"
      ],
      "answer": 0,
      "explanation": "避雷线沿线路架设，保护对象为线状，其分散程度高；避雷针集中，能更有效吸引雷电，故避雷线保护范围较小。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "避雷针",
        "避雷线"
      ]
    },
    {
      "id": 100,
      "sourceId": "242572",
      "type": "single",
      "stem": "避雷线又称为（）。",
      "images": [],
      "options": [
        "耦合地线",
        "屏蔽地线",
        "架空地线"
      ],
      "answer": 2,
      "explanation": "避雷线架设在输电线路上方，利用其接地特性防雷，因架于空中，也被称为架空地线。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "避雷线"
      ]
    },
    {
      "id": 226,
      "sourceId": "242698",
      "type": "single",
      "stem": "单支避雷针的保护范围是一个（）。",
      "images": [],
      "options": [
        "带状空间",
        "圆柱空间",
        "近似锥形空间"
      ],
      "answer": 2,
      "explanation": "单支避雷针在一定高度和角度下，其保护范围从针尖向下逐渐扩大，形成近似锥形空间。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "避雷针"
      ]
    },
    {
      "id": 504,
      "sourceId": "242976",
      "type": "single",
      "stem": "阀型避雷器阀电阻片具有（）特性。",
      "images": [],
      "options": [
        "非线性",
        "线性",
        "线性或非线性"
      ],
      "answer": 0,
      "explanation": "阀型避雷器阀电阻片的电阻值随电压变化，电压高时电阻小，电压低时电阻大，呈非线性特性。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "避雷器"
      ]
    },
    {
      "id": 733,
      "sourceId": "243205",
      "type": "single",
      "stem": "能够限制操作过电压的避雷器是（）避雷器。",
      "images": [],
      "options": [
        "管型",
        "普通阀型",
        "无间隙金属氧化物"
      ],
      "answer": 2,
      "explanation": "无间隙金属氧化物避雷器非线性特性好，通流能力强，残压低，能有效限制操作过电压。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "避雷器"
      ]
    },
    {
      "id": 878,
      "sourceId": "243350",
      "type": "single",
      "stem": "同等高度的避雷针，山区的保护范围（）平原的保护范围。",
      "images": [],
      "options": [
        "小于",
        "大于",
        "等于"
      ],
      "answer": 0,
      "explanation": "山区地形复杂，气流和雷电活动受地形影响大，雷电分布分散，使避雷针保护范围比地形平坦的平原小。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "避雷针"
      ]
    },
    {
      "id": 914,
      "sourceId": "243386",
      "type": "single",
      "stem": "为了限制6~10kV配电装置中的短路电流，可以在母线上装设（）。",
      "images": [],
      "options": [
        "分段电抗器",
        "并联电容器",
        "避雷器"
      ],
      "answer": 0,
      "explanation": "分段电抗器能增加短路回路阻抗，限制母线短路电流，并联电容器、避雷器无此限流作用。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "10kV",
        "短路",
        "可以"
      ]
    },
    {
      "id": 928,
      "sourceId": "243400",
      "type": "single",
      "stem": "下列关于高压阀型避雷器特点描述正确的是（）。",
      "images": [],
      "options": [
        "串联的火花间隙和阀片多，而且随电压的升高数量增多",
        "并联的火花间隙和阀片少，而且随电压的升高数量增多",
        "串联的火花间隙和阀片少，而且随电压的升高数量减小"
      ],
      "answer": 0,
      "explanation": "高压阀型避雷器为满足高电压需求，需更多元件分压限流，故串联的火花间隙和阀片多，且随电压升高数量增多。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "避雷器",
        "正确"
      ]
    },
    {
      "id": 931,
      "sourceId": "243403",
      "type": "single",
      "stem": "下列属于少雷区避雷线架设规定的是（）。",
      "images": [],
      "options": [
        "110kV电力线路全线装设双避雷线",
        "35kV电力线路全线装设避雷线",
        "35kV电力线路进线段装设避雷线"
      ],
      "answer": 2,
      "explanation": "少雷区110kV单避雷线，35kV一般不全线装，进线段装避雷线可防雷电侵入，A双避雷线不符，B全线装没必要，C符合规定",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "避雷线"
      ]
    },
    {
      "id": 1414,
      "sourceId": "288744",
      "type": "single",
      "stem": "下列关于阀型避雷器阀电阻片特性描述正确的是（）。",
      "images": [],
      "options": [
        "正常电压时阀片电阻很小",
        "过电压时阀片电阻很大",
        "正常电压时阀片电阻很大"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "避雷器",
        "正确"
      ]
    },
    {
      "id": 1431,
      "sourceId": "288761",
      "type": "single",
      "stem": "在正常情况下，阀型避雷器中（）。",
      "images": [],
      "options": [
        "无电流流过",
        "流过工作电流",
        "流过工频续流"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [],
      "highlight_terms": [
        "避雷器"
      ]
    },
    {
      "id": 42,
      "sourceId": "242514",
      "type": "judge",
      "stem": "IT系统是保护接零系统。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "此答案有误，IT系统是保护接地系统，并非保护接零系统，保护接零是TN系统。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [],
      "highlight_terms": [
        "保护接零",
        "IT系统"
      ]
    },
    {
      "id": 61,
      "sourceId": "242533",
      "type": "judge",
      "stem": "TN-C-S系统是干线部分保护零线与工作零线完全共用的系统。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "TN - C - S系统干线前部分保护零线与工作零线共用，后部分分开，并非干线全共用，所以说法错误。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "TN-C-S"
      ]
    },
    {
      "id": 90,
      "sourceId": "242562",
      "type": "judge",
      "stem": "保护接零适用于中性点直接接地的配电系统中。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "中性点直接接地系统中，保护接零可使设备漏电时形成短路电流，促使保护装置动作切断电源，保障安全，故说法对。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [],
      "highlight_terms": [
        "中性点",
        "保护接零"
      ]
    },
    {
      "id": 258,
      "sourceId": "242730",
      "type": "judge",
      "stem": "当调整消弧线圈的分接头使得消弧线圈的电感电流等于接地电容电流，则流过接地点的电流为零，称为全补偿。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "全补偿定义就是让消弧线圈电感电流等于接地电容电流，二者相互抵消，此时接地点电流为零，描述与定义相符。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [],
      "highlight_terms": [
        "消弧线圈"
      ]
    },
    {
      "id": 282,
      "sourceId": "242754",
      "type": "judge",
      "stem": "当消弧线圈的电感电流大于接地电容电流时，接地处具有多余的电感性电流称为欠补偿。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电感电流大于接地电容电流，接地处多余电感性电流应是过补偿，欠补偿是电感电流小于电容电流。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "消弧线圈"
      ]
    },
    {
      "id": 283,
      "sourceId": "242755",
      "type": "judge",
      "stem": "当消弧线圈的电感电流小于接地电容电流时，接地点尚有未补偿的电容性电流，称过补偿。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电感电流小于接地电容电流，接地点有未补偿电容性电流，此为欠补偿，非过补偿，故答案是错。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "消弧线圈"
      ]
    },
    {
      "id": 429,
      "sourceId": "242901",
      "type": "judge",
      "stem": "电源中性点经消弧线圈接地方式，其目的是减小接地电流。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "中性点经消弧线圈接地，消弧线圈产生感性电流补偿接地电容电流，能有效减小接地电流。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [],
      "highlight_terms": [
        "消弧线圈",
        "中性点"
      ]
    },
    {
      "id": 511,
      "sourceId": "242983",
      "type": "judge",
      "stem": "非直接接地包括不接地经消弧线圈接地和经电阻接地。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "非直接接地系统就是不与大地直接相连，包含不接地、经消弧线圈接地和经电阻接地这几种方式。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [],
      "highlight_terms": [
        "消弧线圈"
      ]
    },
    {
      "id": 531,
      "sourceId": "243003",
      "type": "judge",
      "stem": "高压电动机的供电网络一般是中性点非直接接地系统。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "中性点非直接接地系统供电时，单相接地故障电流小，不影响短时运行，能提高高压电动机供电可靠性，故说法对。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "电机与照明",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "中性点",
        "一般"
      ]
    },
    {
      "id": 790,
      "sourceId": "243262",
      "type": "judge",
      "stem": "如果消弧线圈选择得当，可使接地点电流大于生弧电流，而不会产生断续电弧和过电压现象。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "消弧线圈选择得当，应使接地点电流小于生弧电流，而非大于，才不会产生断续电弧和过电压。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "消弧线圈"
      ]
    },
    {
      "id": 1243,
      "sourceId": "243715",
      "type": "judge",
      "stem": "在中性点不接地的电力系统中，当发生单相完全接地时，非故障相对地电位升高为线电压。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "中性点不接地系统单相完全接地时，故障点电位为零，三相线电压仍对称，非故障相对地电位升至线电压。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [],
      "highlight_terms": [
        "中性点"
      ]
    },
    {
      "id": 1249,
      "sourceId": "243721",
      "type": "judge",
      "stem": "在中性点经消弧线圈接地系统中，当发生单相接地故障时，其分析过程与中性点不接地系统相同，需发出报警信号。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "两者单相接地故障分析原理相近，且中性点经消弧线圈接地系统发生故障时也需发出报警信号。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [],
      "highlight_terms": [
        "消弧线圈",
        "中性点"
      ]
    },
    {
      "id": 1300,
      "sourceId": "243772",
      "type": "judge",
      "stem": "中性点直接接地系统发生单相接地故障时，其他两相对地电压肯定会升高。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "中性点直接接地系统单相接地时，故障相短路电流大，非故障相对地电压基本不变，并非肯定升高。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "中性点"
      ]
    },
    {
      "id": 1360,
      "sourceId": "288690",
      "type": "judge",
      "stem": "TT系统是配电网中性点直接接地，用电设备外壳各自分别接地的系统。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [],
      "highlight_terms": [
        "中性点"
      ]
    },
    {
      "id": 1434,
      "sourceId": "288764",
      "type": "judge",
      "stem": "中性点接地为高电阻接地方式时，可以迅速切除单相接地故障。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "中性点",
        "可以"
      ]
    },
    {
      "id": 62,
      "sourceId": "242534",
      "type": "single",
      "stem": "TN-S表示（）供电系统。",
      "images": [],
      "options": [
        "三相五线",
        "三相三线",
        "三相四线"
      ],
      "answer": 0,
      "explanation": "TN - S系统中，电源中性点直接接地，有工作零线和专用保护零线，共五根线，属三相五线供电系统。",
      "orig_cat": "其他",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [],
      "highlight_terms": [
        "TN-S"
      ]
    },
    {
      "id": 79,
      "sourceId": "242551",
      "type": "single",
      "stem": "按国际和我国标准，（）线只能用做保护接地或保护接零线。",
      "images": [],
      "options": [
        "黑色",
        "蓝色",
        "黄绿双色"
      ],
      "answer": 2,
      "explanation": "国际和我国标准规定，黄绿双色线安全性高、辨识度好，专用于保护接地或保护接零线，保障电气安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "保护接地",
        "保护接零",
        "只能"
      ]
    },
    {
      "id": 350,
      "sourceId": "242822",
      "type": "single",
      "stem": "电力系统中性点低电阻接地方式的主要特点是在电网发生（）时，能获得较大的阻性电流，直接跳开线路开关，迅速切除单相接地故障。",
      "images": [],
      "options": [
        "单相接地",
        "两相短路",
        "三相接地短路"
      ],
      "answer": 0,
      "explanation": "低电阻接地方式下，电网发生单相接地时，可形成较大阻性电流，使线路开关跳闸切除单相接地故障。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [],
      "highlight_terms": [
        "中性点"
      ]
    },
    {
      "id": 974,
      "sourceId": "243446",
      "type": "single",
      "stem": "星形连接时三相电源的公共点叫三相电源的（）。",
      "images": [],
      "options": [
        "接地点",
        "参考点",
        "中性点"
      ],
      "answer": 2,
      "explanation": "星形连接三相电源公共点为中性点，它是三相电路重要特征点，有特定电气性质和作用。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [],
      "highlight_terms": [
        "星形连接时三",
        "相电源的公共"
      ]
    },
    {
      "id": 1247,
      "sourceId": "243719",
      "type": "single",
      "stem": "在中性点不接地系统中发生单相金属性接地时，健全相对地电压为（）。",
      "images": [],
      "options": [
        "相电压",
        "线电压",
        "0"
      ],
      "answer": 1,
      "explanation": "中性点不接地系统单相金属性接地，故障相电压为0，中性点偏移，健全相对地电压升至线电压。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [],
      "highlight_terms": [
        "中性点"
      ]
    },
    {
      "id": 1250,
      "sourceId": "243722",
      "type": "single",
      "stem": "在中性点经消弧线圈接地系统中，如果消弧线圈选择得当，可使接地点电流小于（）。",
      "images": [],
      "options": [
        "对地电容电流",
        "电弧电流",
        "生弧电流"
      ],
      "answer": 2,
      "explanation": "消弧线圈选得恰当，能补偿电容电流，让接地点电流小于使电弧维持燃烧的生弧电流。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [],
      "highlight_terms": [
        "消弧线圈",
        "中性点"
      ]
    },
    {
      "id": 1251,
      "sourceId": "243723",
      "type": "single",
      "stem": "在中性点直接接地的电力系统中，发生单相接地故障时，各相对地绝缘水平取决于（）。",
      "images": [],
      "options": [
        "相电压",
        "额定电压",
        "线电压"
      ],
      "answer": 0,
      "explanation": "中性点直接接地系统单相接地时非故障相电压接近相电压，故各相对地绝缘水平取决于相电压。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [],
      "highlight_terms": [
        "中性点"
      ]
    },
    {
      "id": 1297,
      "sourceId": "243769",
      "type": "single",
      "stem": "中性点不接地的电力系统中，当系统正常运行时，流入大地中的电流为（）。",
      "images": [],
      "options": [
        "线电流",
        "相电流",
        "零"
      ],
      "answer": 2,
      "explanation": "中性点不接地系统正常运行时，三相电压对称，三相电流矢量和为零，无电流流入大地，故为零。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [],
      "highlight_terms": [
        "中性点"
      ]
    },
    {
      "id": 1298,
      "sourceId": "243770",
      "type": "single",
      "stem": "中性点不接地的电力系统中，发生单相接地故障时，接地相对地电压（）。",
      "images": [],
      "options": [
        "最低为零",
        "最高为线电压",
        "最高为相电压"
      ],
      "answer": 0,
      "explanation": "中性点不接地系统发生单相接地，故障点与地等电位，接地相对地电压降为零，故接地相对地电压最低为零。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [],
      "highlight_terms": [
        "中性点"
      ]
    },
    {
      "id": 1299,
      "sourceId": "243771",
      "type": "single",
      "stem": "中性点不接地的电力系统中，用电设备的绝缘水平应按（）考虑。",
      "images": [],
      "options": [
        "相电压",
        "线电压",
        "2倍相电压"
      ],
      "answer": 1,
      "explanation": "中性点不接地系统，发生单相接地时非故障相电压升至线电压，为保障设备安全，绝缘水平按线电压考虑。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地与接零系统",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "中性点"
      ]
    },
    {
      "id": 152,
      "sourceId": "242624",
      "type": "judge",
      "stem": "不同原因引起的内部过电压，其过电压的大小、波形、频率、延续时间长短并不完全相同，因此防止对策也有区别。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "不同原因致内部过电压在大小、波形等方面有差异，特性不同，对应防止对策自然也需有区别。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "过电压与谐振",
      "trap_tags": [],
      "highlight_terms": [
        "不同"
      ]
    },
    {
      "id": 346,
      "sourceId": "242818",
      "type": "judge",
      "stem": "电力系统中电路状态和电磁状态的突变是产生过电压的根本原因。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电路状态和电磁状态突变会打破系统原有平衡，使能量重新分配转化，进而产生过电压，所以该说法正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "过电压与谐振",
      "trap_tags": [],
      "highlight_terms": [
        "电力系统中电",
        "路状态和电磁"
      ]
    },
    {
      "id": 348,
      "sourceId": "242820",
      "type": "judge",
      "stem": "电力系统中危及电气设备绝缘的电压升高即为短路过电压。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "危及电气设备绝缘的电压升高不止短路过电压，还有操作、谐振、雷电过电压等，故该说法错误。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "过电压与谐振",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "短路"
      ]
    },
    {
      "id": 521,
      "sourceId": "242993",
      "type": "judge",
      "stem": "感应雷是由于静电感应和电磁感应会使周围的物体产生危险的过电压，造成设备损坏、人畜伤亡。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "感应雷会产生静电感应和电磁感应，使周围物体出现危险过电压，从而导致设备损坏、人畜伤亡。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "过电压与谐振",
      "trap_tags": [],
      "highlight_terms": [
        "感应雷是由于",
        "静电感应和电"
      ]
    },
    {
      "id": 540,
      "sourceId": "243012",
      "type": "judge",
      "stem": "高压电容器带电荷合闸时不会产生过电压。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "高压电容器带电荷合闸时，会使电容电压与电源电压叠加，易产生幅值很高的过电压，危害设备安全。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "过电压与谐振",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "高压电容器带",
        "电荷合闸时不"
      ]
    },
    {
      "id": 597,
      "sourceId": "243069",
      "type": "judge",
      "stem": "过电压保护器不仅可以解决内部过电压，也可以解决外部过电压。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "过电压保护器具备限制电压功能，能通过多种保护机制，对内部操作及外部雷击等过电压有效防护。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "过电压与谐振",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "仅",
        "可以"
      ]
    },
    {
      "id": 598,
      "sourceId": "243070",
      "type": "judge",
      "stem": "过电压是指工频下交流电压均方根值升高。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "过电压定义就是在工频下交流电压均方根值升高，此表述符合其基本概念，故说法正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "过电压与谐振",
      "trap_tags": [],
      "highlight_terms": [
        "过电压是指工",
        "频下交流电压"
      ]
    },
    {
      "id": 730,
      "sourceId": "243202",
      "type": "judge",
      "stem": "内部过电压是电力系统内部运行方式发生改变而引起的过电压。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "内部过电压确实由电力系统内部运行方式改变引发，如操作、故障等使系统参数变化产生过电压。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "过电压与谐振",
      "trap_tags": [],
      "highlight_terms": [
        "内部过电压是",
        "电力系统内部"
      ]
    },
    {
      "id": 731,
      "sourceId": "243203",
      "type": "judge",
      "stem": "内部过电压是系统内电磁能的振荡和积聚引起的。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "内部过电压成因是系统中电磁能在故障、操作等情况下振荡和积聚，引发电压异常升高，故描述正确。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "过电压与谐振",
      "trap_tags": [],
      "highlight_terms": [
        "内部过电压是",
        "系统内电磁能"
      ]
    },
    {
      "id": 887,
      "sourceId": "243359",
      "type": "judge",
      "stem": "外部过电压是指外部原因造成的过电压，它与气象条件有关，因此又称大气过电压。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "外部过电压由外部因素引发，和气象条件相关，而大气过电压特征正是如此，所以该表述正确。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "过电压与谐振",
      "trap_tags": [],
      "highlight_terms": [
        "外部过电压是",
        "指外部原因造"
      ]
    },
    {
      "id": 1253,
      "sourceId": "243725",
      "type": "judge",
      "stem": "造成高压电容器发热的原因之一是长期过电压。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "长期过电压会使高压电容器介质损耗增大，产生额外热量，同时加速绝缘老化，从而造成电容器发热。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "过电压与谐振",
      "trap_tags": [],
      "highlight_terms": [
        "造成高压电容",
        "器发热的原因"
      ]
    },
    {
      "id": 342,
      "sourceId": "242814",
      "type": "single",
      "stem": "电力系统过电压分成两大类（）。",
      "images": [],
      "options": [
        "外部过电压和内部过电压",
        "外部过电压和大气过电压",
        "操作过电压和短路过电压"
      ],
      "answer": 0,
      "explanation": "电力系统过电压按来源分两类，外部过电压源于大气等，内部过电压由系统操作等产生，对应选项A 。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "过电压与谐振",
      "trap_tags": [],
      "highlight_terms": [
        "电力系统过电",
        "压分成两大类"
      ]
    },
    {
      "id": 455,
      "sourceId": "242927",
      "type": "single",
      "stem": "断线过电压属于（）。",
      "images": [],
      "options": [
        "工频过电压",
        "操作过电压",
        "谐振过电压"
      ],
      "answer": 2,
      "explanation": "断线时系统参数变化，易引发电感、电容参数匹配产生谐振，使电压升高，属谐振过电压。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "过电压与谐振",
      "trap_tags": [],
      "highlight_terms": [
        "断线过电压属"
      ]
    },
    {
      "id": 463,
      "sourceId": "242935",
      "type": "single",
      "stem": "对电气设备和电力系统安全运行危害极大的是（）。",
      "images": [],
      "options": [
        "过电压",
        "额定线电压",
        "系统最高电压"
      ],
      "answer": 0,
      "explanation": "过电压会使电气设备绝缘承受超出正常的电压应力，易造成绝缘击穿损坏，对安全运行危害极大。",
      "orig_cat": "其他",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "过电压与谐振",
      "trap_tags": [],
      "highlight_terms": [
        "对电气设备和",
        "电力系统安全"
      ]
    },
    {
      "id": 864,
      "sourceId": "243336",
      "type": "single",
      "stem": "所谓内部过电压的倍数就是内部过电压的（）与电网最大工频相电压有效值的比值。",
      "images": [],
      "options": [
        "幅值",
        "有效值",
        "平均值"
      ],
      "answer": 0,
      "explanation": "内部过电压倍数衡量过电压严重程度，幅值体现其峰值，用幅值与电网最大工频相电压有效值比更能反映危害。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "过电压与谐振",
      "trap_tags": [],
      "highlight_terms": [
        "所谓内部过电",
        "压的倍数就是"
      ]
    },
    {
      "id": 886,
      "sourceId": "243358",
      "type": "single",
      "stem": "外部过电压，与气象条件有关，又称为（）。",
      "images": [],
      "options": [
        "气象过电压",
        "大气过电压",
        "污秽过电压"
      ],
      "answer": 1,
      "explanation": "外部过电压因与气象条件有关，是由大气中雷电等产生，所以也叫大气过电压，对应选项B。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "过电压与谐振",
      "trap_tags": [],
      "highlight_terms": [
        "与气象条件有",
        "外部过电压"
      ]
    },
    {
      "id": 1113,
      "sourceId": "243585",
      "type": "single",
      "stem": "由于长期过电压而造成高压电容器发热时，处理方法之一是（）。",
      "images": [],
      "options": [
        "将电容器调换为较低额定电压的电容器",
        "加强维护保养",
        "将电容器调换成较高额定电压的电容器"
      ],
      "answer": 2,
      "explanation": "长期过电压致电容器发热，换较高额定电压电容器可承受更高电压，避免因过压发热问题。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "过电压与谐振",
      "trap_tags": [],
      "highlight_terms": [
        "由于长期过电",
        "压而造成高压"
      ]
    },
    {
      "id": 1402,
      "sourceId": "288732",
      "type": "single",
      "stem": "雷击线路靠近地面时，导线上的感应雷过电压与导线的（）。",
      "images": [],
      "options": [
        "电阻率成正比",
        "电阻率成反比",
        "悬挂高度成正比"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "过电压与谐振",
      "trap_tags": [],
      "highlight_terms": [
        "雷击线路靠近",
        "导线上的感应"
      ]
    },
    {
      "id": 804,
      "sourceId": "243276",
      "type": "judge",
      "stem": "三相系统中发生的短路有4种基本类型:三相短路，两相短路，单相接地短路和两相接地短路。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "三相系统短路基本类型确有三相、两相、单相接地、两相接地短路这4种，符合电力系统短路知识。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与接地技术",
      "trap_tags": [],
      "highlight_terms": [
        "短路"
      ]
    },
    {
      "id": 319,
      "sourceId": "242791",
      "type": "single",
      "stem": "电荷的多少和位置都不变化的电场称为（）。",
      "images": [],
      "options": [
        "静电场",
        "有旋电场",
        "均匀电场"
      ],
      "answer": 0,
      "explanation": "静电场的特点就是电荷的多少和位置都不变化，有旋电场与变化磁场有关，均匀电场强调场强特性，故选A。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与接地技术",
      "trap_tags": [],
      "highlight_terms": [
        "电荷的多少和",
        "位置都不变化"
      ]
    },
    {
      "id": 1125,
      "sourceId": "243597",
      "type": "single",
      "stem": "云中的水滴受强烈气流的摩擦产生电荷，而且小水滴带（）。",
      "images": [],
      "options": [
        "正电",
        "负电",
        "静电"
      ],
      "answer": 1,
      "explanation": "强烈气流摩擦时，云中微小水滴易吸附电子，电子带负电，故小水滴带负电。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与接地技术",
      "trap_tags": [],
      "highlight_terms": [
        "云中的水滴受",
        "强烈气流的摩"
      ]
    },
    {
      "id": 1211,
      "sourceId": "243683",
      "type": "single",
      "stem": "在三相系统中发生的短路中，除（）时，三相回路依旧对称，其余三类均属不对称短路。",
      "images": [],
      "options": [
        "三相短路",
        "单相接地短路",
        "两相短路"
      ],
      "answer": 0,
      "explanation": "三相短路时三相电压、电流大小相等、相位互差120°，保持对称关系，而另两类短路会破坏此对称特性。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与接地技术",
      "trap_tags": [],
      "highlight_terms": [
        "短路"
      ]
    },
    {
      "id": 1369,
      "sourceId": "288699",
      "type": "single",
      "stem": "在建筑物，电气设备和构筑物上能产生电效应，热效应和机械效应，具有较大的破坏作用的雷属于（）。",
      "images": [],
      "options": [
        "球形雷",
        ",感应雷",
        "直击雷"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "防雷与接地技术",
      "trap_tags": [],
      "highlight_terms": [
        "电气设备和构",
        "筑物上能产生"
      ]
    },
    {
      "id": 182,
      "sourceId": "242654",
      "type": "judge",
      "stem": "除独立避雷针之外，在接地电阻满足要求的前提下，防雷接地装置可以和其他接地装置共用。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "防雷接地与其他接地在接地电阻达标时共用，可节省成本且便于维护，还能避免电位差危害，所以可以共用。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地电阻",
      "trap_tags": [],
      "highlight_terms": [
        "避雷针",
        "接地电阻",
        "可以"
      ]
    },
    {
      "id": 253,
      "sourceId": "242725",
      "type": "single",
      "stem": "当电气设备发生接地故障，接地电流通过接地体向大地流散，若人在接地短路点周围行走，其两脚间的电位差引起的触电叫（）触电。",
      "images": [],
      "options": [
        "单相",
        "跨步电压",
        "感应电压"
      ],
      "answer": 1,
      "explanation": "接地故障时电流向大地流散，人在接地短路点周围行走，两脚间电位差引发的触电就是跨步电压触电。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地电阻",
      "trap_tags": [],
      "highlight_terms": [
        "触电",
        "短路"
      ]
    },
    {
      "id": 519,
      "sourceId": "242991",
      "type": "single",
      "stem": "杆塔接地电阻应（）愈好。",
      "images": [],
      "options": [
        "愈大",
        "愈小",
        "在土壤电阻率小的地区愈大"
      ],
      "answer": 1,
      "explanation": "杆塔接地电阻愈小，雷击等故障电流入地时地电位升越低，可更好保障设备和人员安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地电阻",
      "trap_tags": [],
      "highlight_terms": [
        "接地电阻"
      ]
    },
    {
      "id": 651,
      "sourceId": "243123",
      "type": "single",
      "stem": "接地电阻测量仪是测量（）的装置。",
      "images": [],
      "options": [
        "绝缘电阻",
        "直流电阻",
        "接地电阻"
      ],
      "answer": 2,
      "explanation": "接地电阻测量仪，从名称可知其用途，就是专门用于测量接地电阻，能精准获取相关阻值数据。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "接地电阻",
      "trap_tags": [],
      "highlight_terms": [
        "接地电阻"
      ]
    },
    {
      "id": 150,
      "sourceId": "242622",
      "type": "judge",
      "stem": "不对称的接地短路，其不平衡电流将产生较强的不平衡磁场。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "不对称接地短路时，三相电流不平衡，根据电磁感应，不平衡电流会产生较强且分布不均的不平衡磁场。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "短路"
      ]
    },
    {
      "id": 1388,
      "sourceId": "288718",
      "type": "judge",
      "stem": "低电阻接地方式的主要特点是能较好限制单相接地故障电流。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "低电阻接地方",
        "式的主要特点"
      ]
    },
    {
      "id": 1104,
      "sourceId": "243576",
      "type": "single",
      "stem": "由于（），带电的云层在大地表面会感应出与云块异号的电荷。",
      "images": [],
      "options": [
        "静电感应",
        "电磁感应",
        "空间效应"
      ],
      "answer": 0,
      "explanation": "静电感应指导体受外电场作用电荷重新分布，带电云层电场使大地表面感应出异号电荷，符合此情况。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "带电的云层在",
        "大地表面会感"
      ]
    },
    {
      "id": 1371,
      "sourceId": "288701",
      "type": "single",
      "stem": "低电阻接地方式的主要特点是在电网发生单相接地时，能获得较大的（）。",
      "images": [],
      "options": [
        "容性电流",
        "阻性电流",
        "感性电流"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "低电阻接地方",
        "式的主要特点"
      ]
    },
    {
      "id": 699,
      "sourceId": "243171",
      "type": "judge",
      "stem": "雷电是带电荷的云所引起的放电现象。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "带电荷云内部或不同云间，电荷积累到一定程度会击穿空气放电，这就是雷电，所以雷电是带电荷云引起的放电现象。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "雷电是带电荷",
        "的云所引起的"
      ]
    },
    {
      "id": 700,
      "sourceId": "243172",
      "type": "judge",
      "stem": "雷电直接击中建筑物或其他物体，对其放电，强大的雷电流通过这些物体入地，产生破坏性很大的热效应和机械效应，雷电的这种破坏形式称为直击雷击过电压。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "雷电直接击中物体放电，强大雷电流入地，产生热和机械效应，此破坏形式正是直击雷击过电压。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "雷电直接击中",
        "建筑物或其他"
      ]
    },
    {
      "id": 1184,
      "sourceId": "243656",
      "type": "judge",
      "stem": "在防雷装置中用以接受雷云放电的金属导体称为消雷器。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "在防雷装置中接受雷云放电的金属导体是接闪器，消雷器是主动消除或减弱雷电活动装置，并非此导体。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "验电与接地线",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "在防雷装置中",
        "用以接受雷云"
      ]
    },
    {
      "id": 1183,
      "sourceId": "243655",
      "type": "single",
      "stem": "在防雷装置中用以接受雷云放电的（）称为接闪器。",
      "images": [],
      "options": [
        "金属导体",
        "引下线",
        "接地体"
      ],
      "answer": 0,
      "explanation": "接闪器是防雷接受雷云放电部件，金属导体有良好导电性可承担此功能，引下线、接地体功能不同。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "在防雷装置中",
        "用以接受雷云"
      ]
    },
    {
      "id": 332,
      "sourceId": "242804",
      "type": "judge",
      "stem": "电力电缆是指外包绝缘的绞合导线，有的还包有金属外皮并加以接地。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电力电缆结构通常是外包绝缘的绞合导线，为防干扰等，部分还包金属外皮并接地，此描述符合其特征。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "电力电缆是指",
        "外包绝缘的绞"
      ]
    },
    {
      "id": 661,
      "sourceId": "243133",
      "type": "single",
      "stem": "接续金具的作用是用于（）等。",
      "images": [],
      "options": [
        "导线和避雷线的接续和修补",
        "用于作拉线的连接",
        "将悬式绝缘子组装成串"
      ],
      "answer": 0,
      "explanation": "接续金具主要功能是连接导线和避雷线，也可用于其修补，B是拉线金具功能，C是绝缘子串组装金具功能。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "接续金具的作",
        "用是用于"
      ]
    },
    {
      "id": 901,
      "sourceId": "243373",
      "type": "single",
      "stem": "为防止直接雷击架空线路，一般多采用（）。",
      "images": [],
      "options": [
        "避雷针",
        "避雷线",
        "避雷器"
      ],
      "answer": 1,
      "explanation": "避雷线可架于线路上方，保护范围广能防直击雷，避雷针用于保护建筑物等，避雷器防感应雷，故架空线路选避雷线。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 1256,
      "sourceId": "243728",
      "type": "single",
      "stem": "造成运行中的高压电容器爆炸的原因之一是（）。",
      "images": [],
      "options": [
        "内部发生局部放电",
        "内部发生相间短路",
        "内部产生过电压"
      ],
      "answer": 1,
      "explanation": "相间短路会使电流剧增，产生大量热量和能量，引发高压电容器内部压力急剧上升，最终导致爆炸。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "电容器与无功",
      "trap_tags": [],
      "highlight_terms": [
        "造成运行中的",
        "高压电容器爆"
      ]
    },
    {
      "id": 1258,
      "sourceId": "243730",
      "type": "single",
      "stem": "造成运行中的高压电容器外壳渗漏油的原因之一是（）。",
      "images": [],
      "options": [
        "电容器内部过电压",
        "内部产生局部放电",
        "运行中温度剧烈变化"
      ],
      "answer": 2,
      "explanation": "运行中温度剧烈变化会使电容器外壳热胀冷缩，破坏密封结构，从而导致外壳出现渗漏油现象。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "电容器与无功",
      "trap_tags": [],
      "highlight_terms": [
        "造成运行中的",
        "高压电容器外"
      ]
    },
    {
      "id": 1366,
      "sourceId": "288696",
      "type": "single",
      "stem": "为避免高压变配电站遭受直击雷，引发大面积停电事故，一般可用（）来防雷。",
      "images": [],
      "options": [
        "接闪器",
        "接闪网",
        "阀型避雷器"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "倒闸操作",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 938,
      "sourceId": "243410",
      "type": "single",
      "stem": "线路或设备的绝缘电阻是用（）测量。",
      "images": [],
      "options": [
        "万用表的电阻档",
        "接地电阻表",
        "兆欧表"
      ],
      "answer": 2,
      "explanation": "万用表电阻档量程有限，接地电阻表测接地电阻，兆欧表专门测高值绝缘电阻，适合测线路或设备绝缘电阻。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "接地·防雷与过电压",
      "cluster_key": "绝缘电阻",
      "trap_tags": [],
      "highlight_terms": [
        "绝缘电阻"
      ]
    },
    {
      "id": 87,
      "sourceId": "242559",
      "type": "judge",
      "stem": "棒式绝缘子一般只能用在一些受力比较小的承力杆，且不宜用于跨越公路、铁路或市中心区域等重要地区的线路。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "棒式绝缘子机械强度有限，承力小，用于重要地区线路可靠性低，故只能用于受力小承力杆且不宜用于重要区域。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "只能",
        "不宜",
        "一般"
      ]
    },
    {
      "id": 291,
      "sourceId": "242763",
      "type": "judge",
      "stem": "导线允许载流量取决于其容许工作温度。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "导线允许载流量不仅取决于容许工作温度，还与导线材质、截面、散热条件等多种因素有关。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "导线允许载流",
        "量取决于其容"
      ]
    },
    {
      "id": 354,
      "sourceId": "242826",
      "type": "judge",
      "stem": "电力线路按架设方式可分为架空电力线路和电缆电力线路。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电力线路按架设方式划分，主要就是通过露天架设在杆塔上的架空线路和敷设于地下等的电缆线路，故该说法正确。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "电力线路按架",
        "设方式可分为"
      ]
    },
    {
      "id": 602,
      "sourceId": "243074",
      "type": "judge",
      "stem": "横担定位在电杆的上部，用来支持绝缘子和导线等，并使导线间满足规定的距离。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "横担装于电杆上部，其作用就是支撑绝缘子与导线，能保证导线间维持规定距离，描述与实际相符。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "横担定位在电",
        "用来支持绝缘"
      ]
    },
    {
      "id": 625,
      "sourceId": "243097",
      "type": "judge",
      "stem": "架空电力线路的绝缘子的巡视检查内容包含绝缘子的型号是否正确。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "巡视检查主要关注绝缘子外观、电气性能等状况，型号是否正确在安装时已确认，并非巡视检查内容。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "正确"
      ]
    },
    {
      "id": 627,
      "sourceId": "243099",
      "type": "judge",
      "stem": "架空电力线路的运行要求导线接头须用同一型号导线相连结。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "不同型号导线也可相连，只要满足机械强度、载流量等技术要求，并非须用同一型号导线连接。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "同一"
      ]
    },
    {
      "id": 631,
      "sourceId": "243103",
      "type": "judge",
      "stem": "架空线路中的耐张杆塔用于限制线路发生断线、倒杆事故时波及的范围。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "耐张杆塔能承受较大拉力，将线路分段。当断线、倒杆时可阻止事故范围扩大，所以可限制波及范围。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "架空线路中的",
        "耐张杆塔用于"
      ]
    },
    {
      "id": 663,
      "sourceId": "243135",
      "type": "judge",
      "stem": "金具必须有足够的机械强度，并能满足耐腐蚀的要求。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "金具在电力等系统中承担荷载，需足够机械强度保证安全；长期暴露易腐蚀，满足耐腐蚀要求可延长使用寿命。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "必须"
      ]
    },
    {
      "id": 664,
      "sourceId": "243136",
      "type": "judge",
      "stem": "金具在架空线路中主要用于支持、固定、连接、接续、调节及保护作用。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "金具在架空线路中能实现支持导线、固定杆塔、连接部件、接续导线、调节拉力及保护线路等功能，故表述正确。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "金具在架空线",
        "路中主要用于"
      ]
    },
    {
      "id": 678,
      "sourceId": "243150",
      "type": "judge",
      "stem": "绝缘子是用来固定导线，并使导线与杆塔之间保持绝缘状态。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "绝缘子主要功能就是固定导线，其具备良好绝缘性，能有效使导线与杆塔间维持绝缘状态，故描述正确。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "绝缘子是用来",
        "并使导线与杆"
      ]
    },
    {
      "id": 682,
      "sourceId": "243154",
      "type": "judge",
      "stem": "空气是架空电力线路导线之间及导线对地的自然绝缘介质。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "架空电力线路中，导线间及导线对地无实体绝缘物，空气隔开它们并起到绝缘作用，所以空气是自然绝缘介质。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "空气是架空电",
        "力线路导线之"
      ]
    },
    {
      "id": 764,
      "sourceId": "243236",
      "type": "judge",
      "stem": "确定导线截面，须按允许电压损失和发热条件进行校验。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "确定导线截面时，考虑允许电压损失可保证电能质量，按发热条件校验能确保导线安全运行，故需二者校验。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "确定导线截面",
        "须按允许电压"
      ]
    },
    {
      "id": 903,
      "sourceId": "243375",
      "type": "judge",
      "stem": "为降低线路跳闸率，可在大跨越地带杆塔增加绝缘子串数目。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "增加绝缘子串数目主要是提高绝缘水平、防止污闪等，降低线路跳闸率需综合多种措施，大跨越地带增加它非主要降跳闸率办法。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "为降低线路跳",
        "可在大跨越地"
      ]
    },
    {
      "id": 955,
      "sourceId": "243427",
      "type": "judge",
      "stem": "箱式变电站不能作为城市配电电缆化改造所使用的配电设备。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "箱式变电站具有占地小、安装快等优点，能满足城市配电电缆化改造需求，可作为该改造的配电设备。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "不能"
      ]
    },
    {
      "id": 976,
      "sourceId": "243448",
      "type": "judge",
      "stem": "悬式绝缘子具有良好的电气性能和较高的机械强度，按防污性能分为普通型和防污型两种。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "悬式绝缘子确有良好电气性能与较高机械强度，按防污性能分普通型和防污型，描述与实际相符。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "悬式绝缘子具",
        "有良好的电气"
      ]
    },
    {
      "id": 1057,
      "sourceId": "243529",
      "type": "judge",
      "stem": "移动电气设备电源应采用高强度铜芯橡皮护套硬绝缘电缆。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "移动电气设备电源应采用高强度铜芯橡皮护套软绝缘电缆，而非硬绝缘电缆，硬的不适合移动设备。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "移动电气设备",
        "电源应采用高"
      ]
    },
    {
      "id": 1100,
      "sourceId": "243572",
      "type": "judge",
      "stem": "用右手螺旋定则判定长直载流导线的磁场时，右手握住导线，伸直拇指，大拇指指向磁场的方向，则四指环绕的方向为电流的方向。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "用右手螺旋定则判定长直载流导线磁场时，应是拇指指向电流方向，四指环绕方向才是磁场方向，题干说法相反。",
      "orig_cat": "电工基础",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "用右手螺旋定",
        "则判定长直载"
      ]
    },
    {
      "id": 1110,
      "sourceId": "243582",
      "type": "judge",
      "stem": "由于受到线路空间走廊限制，有时在同一基杆塔上架设多回线路。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "线路空间走廊受限情况下，为充分利用杆塔资源、节约用地等，在同一基杆塔上架设多回线路是常见做法。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "同一"
      ]
    },
    {
      "id": 1263,
      "sourceId": "243735",
      "type": "judge",
      "stem": "长直载流导线周围的磁场，离导线越近，磁场越弱，离导线越远，磁场越强。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "长直载流导线周围磁场强度与距离成反比，离导线越近磁场越强，离导线越远磁场越弱，题干说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "长直载流导线",
        "周围的磁场"
      ]
    },
    {
      "id": 1268,
      "sourceId": "243740",
      "type": "judge",
      "stem": "针式绝缘子主要用于直线杆塔或角度较小的转角杆塔上，也有在耐张杆塔上用以固定导线跳线的作用。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "针式绝缘子结构适合直线或小角度转角杆塔，其特性也能满足耐张杆塔固定导线跳线需求，故描述正确。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "针式绝缘子主",
        "要用于直线杆"
      ]
    },
    {
      "id": 1425,
      "sourceId": "288755",
      "type": "judge",
      "stem": "在交流电路中当频率高到一定时，电流就明显地集中到导线表面附近流动，这种现象称为趋肤效应。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "在交流电路中",
        "当频率高到一"
      ]
    },
    {
      "id": 248,
      "sourceId": "242720",
      "type": "single",
      "stem": "当电缆导体温度等于电缆最高长期工作温度，而电缆中的发热与散热达到平衡时的负载电流称为（）。",
      "images": [],
      "options": [
        "电缆长期允许载流量",
        "短时间允许载流量",
        "短路允许载流量"
      ],
      "answer": 0,
      "explanation": "电缆长期允许载流量指导体达最高长期工作温度、发热散热平衡时负载电流，A选项符合此定义。",
      "orig_cat": "电工基础",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "当电缆导体温",
        "度等于电缆最"
      ]
    },
    {
      "id": 325,
      "sourceId": "242797",
      "type": "single",
      "stem": "电缆型号YJV32表示的电缆为（）。",
      "images": [],
      "options": [
        "交联聚乙烯绝缘铜芯细钢丝铠装聚氯乙烯护套电力电缆",
        "交联聚乙烯绝缘铜芯聚氯乙烯护套电力电缆",
        "聚氯乙烯绝缘铜芯细钢丝铠装聚氯乙烯护套电缆"
      ],
      "answer": 0,
      "explanation": "YJV代表交联聚乙烯绝缘，3指细钢丝铠装，2指聚氯乙烯护套，合起来是交联聚乙烯绝缘铜芯细钢丝铠装聚氯乙烯护套电力电缆",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "表示的电缆为",
        "电缆型号"
      ]
    },
    {
      "id": 330,
      "sourceId": "242802",
      "type": "single",
      "stem": "电力电缆的基本结构分为（）。",
      "images": [],
      "options": [
        "线芯(导体)、绝缘层、屏蔽层、保护层",
        "线芯(导体)、绝缘层、屏蔽层、凯装层",
        "线芯(导体)、绝缘层、防水层、保护层"
      ],
      "answer": 0,
      "explanation": "电力电缆基本结构含线芯传输电流，绝缘层防漏电，屏蔽层平衡电场，保护层防外界破坏，对应A选项。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "电力电缆的基",
        "本结构分为"
      ]
    },
    {
      "id": 335,
      "sourceId": "242807",
      "type": "single",
      "stem": "电力电缆中，（）具有容许温升高，允许载流量较大，耐热性能好，介电性能优良的特点。",
      "images": [],
      "options": [
        "交联聚乙烯绝缘电缆",
        "不滴漏油浸纸绝缘型电缆",
        "聚氯乙烯绝缘电缆"
      ],
      "answer": 0,
      "explanation": "交联聚乙烯绝缘电缆分子结构稳定，可承受高温，载流量大，耐热好且介电性能优，符合题干描述。",
      "orig_cat": "电器与设备",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "具有容许温升",
        "允许载流量较"
      ]
    },
    {
      "id": 353,
      "sourceId": "242825",
      "type": "single",
      "stem": "电力线路按架设方式可分为（）。",
      "images": [],
      "options": [
        "输电线路和配电线路",
        "高压线路和低压线路",
        "架空电力线路和电力电缆线路"
      ],
      "answer": 2,
      "explanation": "按架设方式分，电力线路有在空中架设的架空电力线路，也有埋地等敷设的电力电缆线路，C符合此分类。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "电力线路按架",
        "设方式可分为"
      ]
    },
    {
      "id": 512,
      "sourceId": "242984",
      "type": "single",
      "stem": "分支终端杆的单横担应装在（）。",
      "images": [],
      "options": [
        "受电侧",
        "拉线侧",
        "供电侧"
      ],
      "answer": 1,
      "explanation": "分支终端杆单横担装在拉线侧，可平衡电杆受力，避免因导线拉力使电杆倾斜，保障线路稳定。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "分支终端杆的",
        "单横担应装在"
      ]
    },
    {
      "id": 523,
      "sourceId": "242995",
      "type": "single",
      "stem": "刚好使导线的稳定温度达到电缆最高允许温度时的载流量，称为（）。",
      "images": [],
      "options": [
        "额定载流量",
        "最大载流量",
        "允许载流量"
      ],
      "answer": 2,
      "explanation": "刚好让导线稳定温度达电缆最高允许温度的载流量，符合允许载流量定义，所以选此概念。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "刚好使导线的",
        "稳定温度达到"
      ]
    },
    {
      "id": 546,
      "sourceId": "243018",
      "type": "single",
      "stem": "高压架空电力线路不应跨越（）。",
      "images": [],
      "options": [
        "高速铁路",
        "耐火屋顶的建筑物",
        "屋顶为燃烧材料做成的建筑物"
      ],
      "answer": 2,
      "explanation": "高压架空电力线路跨越燃烧材料屋顶建筑物，遇故障放电易引火灾，而高铁有防护，耐火屋顶较安全。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不应"
      ]
    },
    {
      "id": 623,
      "sourceId": "243095",
      "type": "single",
      "stem": "架空导线型号JKLYJ-120表示的含义为（）。",
      "images": [],
      "options": [
        "标称截面为120mm2的铝芯交链聚乙烯绝缘线",
        "标称截面为120mm2的铝芯聚氯乙烯绝缘线",
        "标称截面为120mm2的钢芯铝绞绝缘线"
      ],
      "answer": 0,
      "explanation": "JKLYJ中J代表架空，L是铝芯，YJ是交联聚乙烯绝缘，120指标称截面120mm²，对应A描述。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "架空导线型号",
        "表示的含义为"
      ]
    },
    {
      "id": 629,
      "sourceId": "243101",
      "type": "single",
      "stem": "架空线路的导线一般采用钢芯铝绞线，其钢芯的主要作用是（）。",
      "images": [],
      "options": [
        "提高导电能力",
        "提高绝缘强度",
        "提高机械强度"
      ],
      "answer": 2,
      "explanation": "钢芯铝绞线中铝负责导电，钢芯机械强度高，能承受拉力等外力，增强导线整体机械性能。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 673,
      "sourceId": "243145",
      "type": "single",
      "stem": "聚氯乙烯绝缘铜芯细钢丝铠装聚氯乙烯护套电缆型号表示为（）。",
      "images": [],
      "options": [
        "YJV32",
        "YJV",
        "VV32"
      ],
      "answer": 2,
      "explanation": "型号中“VV”代表聚氯乙烯绝缘及护套，“32”表示细钢丝铠装，C选项VV32符合该电缆特征。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "聚氯乙烯绝缘",
        "铜芯细钢丝铠"
      ]
    },
    {
      "id": 707,
      "sourceId": "243179",
      "type": "single",
      "stem": "连接金具的作用是（），并将一串或数串绝缘子连接起来悬挂在横担上。",
      "images": [],
      "options": [
        "用于作拉线的调节",
        "将悬式绝缘子组装成串",
        "用于作拉线的连接"
      ],
      "answer": 1,
      "explanation": "连接金具主要功能是把悬式绝缘子组装成串，再将其连接起来挂在横担上，这与选项B表述相符。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "连接金具的作",
        "并将一串或数"
      ]
    },
    {
      "id": 737,
      "sourceId": "243209",
      "type": "single",
      "stem": "农村配电线路基本以（）为主。",
      "images": [],
      "options": [
        "电力电缆线路",
        "架空电力线路",
        "高压线路"
      ],
      "answer": 1,
      "explanation": "农村地域广、成本受限，架空电力线路建设维护简便、成本低，能满足配电需求，所以农村配电以其为主。",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "农村配电线路",
        "基本以"
      ]
    },
    {
      "id": 953,
      "sourceId": "243425",
      "type": "single",
      "stem": "相邻两杆塔导线悬挂点连线（）称为弧垂。",
      "images": [],
      "options": [
        "中点对导线铅垂距离",
        "与导线间垂直距离",
        "与导线最低点间垂直距离"
      ],
      "answer": 0,
      "explanation": "弧垂定义就是相邻两杆塔导线悬挂点连线中点到导线的铅垂距离，A选项准确表述此概念。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "相邻两杆塔导",
        "线悬挂点连线"
      ]
    },
    {
      "id": 998,
      "sourceId": "243470",
      "type": "single",
      "stem": "一般情况下，直线杆横担和杆顶支架装在（）。",
      "images": [],
      "options": [
        "受电侧",
        "拉线侧",
        "供电侧"
      ],
      "answer": 0,
      "explanation": "直线杆横担和杆顶支架装受电侧，可使线路受力合理，减少风偏影响，保障供电稳定与安全。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 1107,
      "sourceId": "243579",
      "type": "single",
      "stem": "由于架空电力线路与电缆电力线路相比，具有显著优点，因此除特殊情况外，电力线路一般均采用（）。",
      "images": [],
      "options": [
        "高压线路",
        "低压线路",
        "架空电力线路"
      ],
      "answer": 2,
      "explanation": "架空电力线路有显著优点，除特殊情况，成本低、建设维护易等优势使其成为电力线路常用选择。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 1124,
      "sourceId": "243596",
      "type": "single",
      "stem": "预装式箱式变电站高压进线和低压出线一般采用（）线路。",
      "images": [],
      "options": [
        "封闭母线",
        "电缆",
        "架空"
      ],
      "answer": 1,
      "explanation": "预装式箱式变电站安装位置灵活，电缆敷设方便、占地小、受环境影响小，适合高低压进出线，所以选电缆。",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 1278,
      "sourceId": "243750",
      "type": "single",
      "stem": "正常情况直线杆塔仅承受（）。",
      "images": [],
      "options": [
        "导线顺线路方向的张力",
        "导线、绝缘子、覆冰等重量和风力",
        "相邻两档导线的不平衡张力"
      ],
      "answer": 1,
      "explanation": "直线杆塔主要起支持作用，正常时承受导线、绝缘子、覆冰重量及风力，而非顺线张力和不平衡张力。",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "仅"
      ]
    },
    {
      "id": 1294,
      "sourceId": "243766",
      "type": "single",
      "stem": "中低压电力电缆中，（）具有化学稳定性高，安装工艺简单，材料来源充足，能适应高落差敷设，敷设维护简单方便的特点。",
      "images": [],
      "options": [
        "不滴漏油浸纸绝缘型电缆",
        "交联聚乙烯绝缘电缆",
        "聚氯乙烯绝缘电缆"
      ],
      "answer": 2,
      "explanation": "聚氯乙烯绝缘电缆化学稳定性高、工艺简单、材料足，能高落差敷设，敷设维护简便，符合题干特点。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "中低压电力电",
        "具有化学稳定"
      ]
    },
    {
      "id": 1295,
      "sourceId": "243767",
      "type": "single",
      "stem": "中低压电力电缆中，（）具有柔软性好，易弯曲，具有较好的耐寒性能、电气性能、机械性能和化学稳定性的特点。",
      "images": [],
      "options": [
        "交联聚乙烯绝缘电缆",
        "聚氯乙烯绝缘电缆",
        "橡胶绝缘电缆"
      ],
      "answer": 2,
      "explanation": "橡胶绝缘电缆柔软易弯曲，耐寒、电气、机械和化学稳定性佳，交联和聚氯乙烯电缆不具备这些综合优势。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "中低压电力电",
        "具有柔软性好"
      ]
    },
    {
      "id": 1373,
      "sourceId": "288703",
      "type": "single",
      "stem": "10~35kV单回架空线路的导线，一般采用（）。",
      "images": [],
      "options": [
        "垂直排列",
        "三角、水平混合排列",
        "三角排列或水平排列"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "35kV",
        "一般"
      ]
    },
    {
      "id": 2,
      "sourceId": "242474",
      "type": "judge",
      "stem": "无功的含义是交换的意思，而不是消耗或无用，是相对有功而言的。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "无功指交流电路中电能与磁场能或电场能周期性交换，不对外做功消耗，是相对有功提出，此说法正确。",
      "orig_cat": "其他",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电容器与无功",
      "trap_tags": [],
      "highlight_terms": [
        "无功的含义是",
        "而不是消耗或"
      ]
    },
    {
      "id": 219,
      "sourceId": "242691",
      "type": "judge",
      "stem": "单台三相高压电容器的电容元件组在外壳内部一般接成三角形。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "三相高压电容器内部接成三角形，能使相电压等于线电压，承受电压高、容量大，利于发挥性能，故说法正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电容器与无功",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 462,
      "sourceId": "242934",
      "type": "judge",
      "stem": "对电力系统进行无功补偿可提高功率因素。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "无功补偿能减少无功功率传输，使视在功率更接近有功功率，降低二者比值，从而有效提高功率因数。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电容器与无功",
      "trap_tags": [],
      "highlight_terms": [
        "对电力系统进",
        "行无功补偿可"
      ]
    },
    {
      "id": 472,
      "sourceId": "242944",
      "type": "judge",
      "stem": "对于感性负载电路，可以通过无功补偿将电路的功率因数cosφ提高到等于1，电路仍能够正常运行。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "感性负载存在电感，实际中难以消除其无功，且将功率因数提至1可能致电压电流相位等异常，影响电路正常运行。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电容器与无功",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 488,
      "sourceId": "242960",
      "type": "judge",
      "stem": "额定电压和标定容量均相同的单相高压电容器，接入同一电压等级的电网时，电容器组的结线方式接成三角形和接成星形的补偿效果相同。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "三角形接线时电容承受线电压，星形接线承受相电压，二者承受电压不同，补偿电流等不同，补偿效果也就不同。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电容器与无功",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "同一"
      ]
    },
    {
      "id": 593,
      "sourceId": "243065",
      "type": "judge",
      "stem": "硅整流电容储能直流电源，当整流装置受电源发生短路故障时，会引起交流电源电压下降，可利用电容器储能的办法解决。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "硅整流电容储能直流电源中，交流电源短路电压下降时，电容器可释放储存电能，维持直流电源工作，所以说法正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电容器与无功",
      "trap_tags": [],
      "highlight_terms": [
        "短路"
      ]
    },
    {
      "id": 800,
      "sourceId": "243272",
      "type": "judge",
      "stem": "三相交流电路的功率和单相交流电路的功率一样，都有有功功率、无功功率和视在功率之分。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "三相交流电路和单相交流电路本质类似，都涉及电能实际消耗、转换及电源容量，故都有三种功率之分。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电容器与无功",
      "trap_tags": [],
      "highlight_terms": [
        "三相交流电路",
        "的功率和单相"
      ]
    },
    {
      "id": 904,
      "sourceId": "243376",
      "type": "judge",
      "stem": "为了保证电能质量和电力系统安全可靠运行，电力系统中应保持无功平衡。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "无功平衡可维持电压稳定，降低损耗，避免设备损坏及系统崩溃，对保证电能质量和系统安全可靠运行至关重要。",
      "orig_cat": "其他",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电容器与无功",
      "trap_tags": [],
      "highlight_terms": [
        "为了保证电能",
        "质量和电力系"
      ]
    },
    {
      "id": 916,
      "sourceId": "243388",
      "type": "judge",
      "stem": "为适应各种电压等级的要求，在电容器内部电容元件可接成串联或并联。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电容器内部电容元件接成串联或并联，可改变耐压和容量，能适应不同电压等级要求，此说法合理。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电容器与无功",
      "trap_tags": [],
      "highlight_terms": [
        "为适应各种电",
        "压等级的要求"
      ]
    },
    {
      "id": 1192,
      "sourceId": "243664",
      "type": "judge",
      "stem": "在供电系统设计时要正确选择设备，防止出现\"大马拉小车\"等不合理现象，即提高自然功率因数。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "正确选设备避免“大马拉小车”，能使设备运行更高效，减少无功功率，从而提高自然功率因数。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电容器与无功",
      "trap_tags": [],
      "highlight_terms": [
        "正确"
      ]
    },
    {
      "id": 1195,
      "sourceId": "243667",
      "type": "judge",
      "stem": "在将较低额定电压的电容器换成较高额定电压的电容器时，只要两者的标定容量相等，补偿效果也相同。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "补偿效果不仅与容量有关，还受电容耐压、实际工作电压等影响，仅容量相等，换高耐压电容补偿效果或不同。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电容器与无功",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "只"
      ]
    },
    {
      "id": 1273,
      "sourceId": "243745",
      "type": "judge",
      "stem": "正常情况下，当系统电压偏低时，也可投入高压电容器组。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "高压电容器组可补偿无功功率，系统电压偏低时投入，能提高功率因数，向系统输送无功，有助于提升系统电压至正常水平。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电容器与无功",
      "trap_tags": [],
      "highlight_terms": [
        "当系统电压偏",
        "也可投入高压"
      ]
    },
    {
      "id": 1274,
      "sourceId": "243746",
      "type": "judge",
      "stem": "正常情况下，高压电容器组的投入或退出运行与系统无功潮流无关。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "高压电容器组用于调节系统无功，其投入或退出需根据系统无功潮流变化，并非与之无关，故说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电容器与无功",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "高压电容器组",
        "的投入或退出"
      ]
    },
    {
      "id": 906,
      "sourceId": "243378",
      "type": "single",
      "stem": "为了保证频率偏差不超过规定值，必须维持电力系统的（）平衡，采取相应的调频措施。",
      "images": [],
      "options": [
        "自然功率",
        "有功功率",
        "无功功率"
      ],
      "answer": 1,
      "explanation": "频率与有功功率密切相关，维持电力系统有功功率平衡，能使发电机转速稳定，从而保证频率偏差不超规定值。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电容器与无功",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "必须"
      ]
    },
    {
      "id": 924,
      "sourceId": "243396",
      "type": "single",
      "stem": "系统中过多的（）传送，很可能引起系统中电压损耗增加电压下降，从而引起电网电压偏低。",
      "images": [],
      "options": [
        "无功功率",
        "自然功率",
        "有功功率"
      ],
      "answer": 0,
      "explanation": "无功功率传送会产生额外电压损耗，过多传送时使电压损耗大幅增加，导致电网电压下降而偏低。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电容器与无功",
      "trap_tags": [],
      "highlight_terms": [
        "系统中过多的",
        "很可能引起系"
      ]
    },
    {
      "id": 1133,
      "sourceId": "243605",
      "type": "single",
      "stem": "运行中的高压电容器发生爆炸时，应首先（）。",
      "images": [],
      "options": [
        "保护现场等候处理",
        "消防灭火",
        "切断电容器与电网的连接"
      ],
      "answer": 2,
      "explanation": "运行中高压电容器爆炸，先切断其与电网连接可防止故障扩大、避免二次危害，保障后续处理安全。",
      "orig_cat": "电工基础",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电容器与无功",
      "trap_tags": [],
      "highlight_terms": [
        "首先"
      ]
    },
    {
      "id": 1149,
      "sourceId": "243621",
      "type": "single",
      "stem": "在纯电感交流电路中，电路的无功功率（）。",
      "images": [],
      "options": [
        "等于零",
        "等于电路电压与电流的有效值的乘积",
        "小于电路电压与电流的有效值的乘积"
      ],
      "answer": 1,
      "explanation": "纯电感交流电路中，无功功率用来衡量电感与电源间能量交换规模，其值为电压与电流有效值乘积。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电容器与无功",
      "trap_tags": [],
      "highlight_terms": [
        "在纯电感交流",
        "电路的无功功"
      ]
    },
    {
      "id": 1163,
      "sourceId": "243635",
      "type": "single",
      "stem": "在电路中，负载功率与其通电时间t的乘积称为（）。",
      "images": [],
      "options": [
        "负载消耗的无功功率Q",
        "负载消耗的有功功率P",
        "负载消耗的电能W"
      ],
      "answer": 2,
      "explanation": "功率与时间乘积是能量，电路中负载功率和通电时间t乘积就是负载消耗的电能W 。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电容器与无功",
      "trap_tags": [],
      "highlight_terms": [
        "负载功率与其",
        "的乘积称为"
      ]
    },
    {
      "id": 1210,
      "sourceId": "243682",
      "type": "single",
      "stem": "在三相交流电路中，负载消耗的总有功功率等于（）。",
      "images": [],
      "options": [
        "各相无功功率之差",
        "各相有功功率之和",
        "各相视在功率之和"
      ],
      "answer": 1,
      "explanation": "三相交流电路中，负载总有功是各相负载实际做功总和，有功功率可独立叠加，故为各相有功功率之和。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电容器与无功",
      "trap_tags": [],
      "highlight_terms": [
        "在三相交流电",
        "负载消耗的总"
      ]
    },
    {
      "id": 1368,
      "sourceId": "288698",
      "type": "single",
      "stem": "在感性负载交流电路中，采用（）的方法可提高电路功率因数。",
      "images": [],
      "options": [
        "串联电阻",
        "并联电容",
        "串联电容"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电容器与无功",
      "trap_tags": [],
      "highlight_terms": [
        "在感性负载交",
        "的方法可提高"
      ]
    },
    {
      "id": 1391,
      "sourceId": "288721",
      "type": "single",
      "stem": "电力系统进行无功补偿起到的作用之一是（）。",
      "images": [],
      "options": [
        "提高设备安全性",
        "提高设备可靠性",
        "提高设备利用效率"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "其他",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电容器与无功",
      "trap_tags": [],
      "highlight_terms": [
        "电力系统进行",
        "无功补偿起到"
      ]
    },
    {
      "id": 492,
      "sourceId": "242964",
      "type": "single",
      "stem": "发电厂与用电负荷中心相距较远，为了减少网络损耗，所以必须建设（）、高压、超高压输电线路，将电能从发电厂远距离输送到负荷中心。",
      "images": [],
      "options": [
        "升压变电所",
        "降压变电所",
        "中压变电所"
      ],
      "answer": 0,
      "explanation": "发电厂电压低，升压变电所可升高电压，降低输送电流，减少远距离输电网络损耗，利于电能输送。",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "线路与无功补偿",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "必须"
      ]
    },
    {
      "id": 567,
      "sourceId": "243039",
      "type": "single",
      "stem": "各种类型的发电厂变电所通过（）连接成一个系统。",
      "images": [],
      "options": [
        "发电线路",
        "用电线路",
        "输配电线路"
      ],
      "answer": 2,
      "explanation": "发电厂和变电所靠输配电线路将电输送、分配，实现连接，发电、用电线路不能完整达成此功能。",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "线路与无功补偿",
      "trap_tags": [],
      "highlight_terms": [
        "各种类型的发",
        "电厂变电所通"
      ]
    },
    {
      "id": 622,
      "sourceId": "243094",
      "type": "single",
      "stem": "加强型钢芯铝绞线多用于（）。",
      "images": [],
      "options": [
        "大跨越地段或对机械强度要求很高的线路",
        "平原地区且气象条件较好的高压线路中",
        "110kV及以上的输电线路上"
      ],
      "answer": 0,
      "explanation": "加强型钢芯铝绞线机械强度高，大跨越地段等对机械强度要求高，能满足其安全稳定运行需求。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "线路与无功补偿",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "加强型钢芯铝",
        "绞线多用于"
      ]
    },
    {
      "id": 632,
      "sourceId": "243104",
      "type": "single",
      "stem": "架设在发电厂升压变电所与区域变电所之间的线路以及区域变电所与区域变电所之间的线路，称为（）。",
      "images": [],
      "options": [
        "配电线路",
        "所用电线路",
        "输电线路"
      ],
      "answer": 2,
      "explanation": "发电厂升压变电所与区域变电所、区域与区域变电所间线路用于电能传输，这类线路就是输电线路，符合描述的正是此类线路特点。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "线路与无功补偿",
      "trap_tags": [],
      "highlight_terms": [
        "架设在发电厂",
        "升压变电所与"
      ]
    },
    {
      "id": 759,
      "sourceId": "243231",
      "type": "single",
      "stem": "钳形电流表使用时应先用较大量程然后再视被测电流的大小变换量程切换量程时应（）。",
      "images": [],
      "options": [
        "直接转动量程开关",
        "先退出导线，再转动量程开关",
        "一边进线一边换挡"
      ],
      "answer": 1,
      "explanation": "钳形电流表切换量程时，若带电操作易产生电弧损坏仪表，先退出导线再转量程开关可避免此风险。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "先",
        "后"
      ]
    },
    {
      "id": 844,
      "sourceId": "243316",
      "type": "single",
      "stem": "使用钳形电流表时，下列操作错误的是（）。",
      "images": [],
      "options": [
        "测量完毕，可将量程开关置于任意位置",
        "测量前先估计被测量的大小",
        "测量时导线放在钳口中央"
      ],
      "answer": 0,
      "explanation": "测量完毕应将量程开关置于最大量程位置，而非任意位置，可保护仪表，A操作错误。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "错误"
      ]
    },
    {
      "id": 541,
      "sourceId": "243013",
      "type": "judge",
      "stem": "高压电容器的瓷套管发生严重放电、闪络时，只要加强监视，不需要将电容器立即退出运行。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "瓷套管严重放电闪络会危及设备和人员安全，可能引发更大故障，应立即退出运行，加强监视不能替代及时处理。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "验电与接地线",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "只"
      ]
    },
    {
      "id": 263,
      "sourceId": "242735",
      "type": "single",
      "stem": "当高压电容器内部设有放电电阻时，电容器组仍应设（）。",
      "images": [],
      "options": [
        "残压监视装置",
        "电容器内部放电电阻测量装置",
        "合格的放电装置"
      ],
      "answer": 2,
      "explanation": "即便高压电容器有内部放电电阻，为确保安全快速放电，仍需合格的放电装置来应对各种情况。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "当高压电容器",
        "内部设有放电"
      ]
    },
    {
      "id": 950,
      "sourceId": "243422",
      "type": "judge",
      "stem": "线芯是电力电缆的导电部分，用来输送电能。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "线芯作为电力电缆导电部分，承担传导电流作用，能将电能从一端输送到另一端，所以该说法正确。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "线芯是电力电",
        "缆的导电部分"
      ]
    },
    {
      "id": 314,
      "sourceId": "242786",
      "type": "judge",
      "stem": "电工刀的手柄是无绝缘保护的，不能在带电导线或器材上剖切，以免触电。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电工刀手柄无绝缘保护，带电剖切时电流会通过手柄传导，易使人触电，所以不能在带电处剖切。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "equipment",
      "subgroup": "线路·电缆与电容器",
      "cluster_key": "触电与急救",
      "trap_tags": [],
      "highlight_terms": [
        "触电",
        "不能"
      ]
    },
    {
      "id": 155,
      "sourceId": "242627",
      "type": "judge",
      "stem": "部分电路欧姆定律表明，当电流一定时，电阻大小与电阻两端的电压成正比。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "此说法错误。部分电路欧姆定律中，电阻由自身性质决定，与电压、电流无关，并非电流一定时电阻与电压成正比。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "部分电路欧姆",
        "当电流一定时"
      ]
    },
    {
      "id": 156,
      "sourceId": "242628",
      "type": "judge",
      "stem": "部分电路欧姆定律表明，当电压一定时，通过电阻的电流与电阻大小成正比。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "部分电路欧姆定律中，电压一定时，通过电阻的电流与电阻大小成反比，而非正比，故说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "部分电路欧姆",
        "当电压一定时"
      ]
    },
    {
      "id": 157,
      "sourceId": "242629",
      "type": "judge",
      "stem": "部分电路欧姆定律表明，当电阻一定时，通过电阻的电流与电阻两端的电压成正比。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "部分电路欧姆定律表达式为\\(I = U/R\\)，当\\(R\\)一定，\\(I\\)随\\(U\\)增大而增大，故电流与电压成正比。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "部分电路欧姆",
        "当电阻一定时"
      ]
    },
    {
      "id": 191,
      "sourceId": "242663",
      "type": "judge",
      "stem": "磁场中某点的磁感应强度B与磁导率μ的比值，称为该点的磁场强度H。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "根据磁场强度定义，磁场中某点磁场强度H等于该点磁感应强度B与磁导率μ的比值，此说法正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "磁场中某点的",
        "称为该点的磁"
      ]
    },
    {
      "id": 192,
      "sourceId": "242664",
      "type": "judge",
      "stem": "磁感应强度B与垂直于磁场方向的面积S的乘积，称为通过该面积的磁通量Ф，简称磁通，即Ф＝BS。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "磁通量定义就是磁感应强度B与垂直磁场方向面积S的乘积，此说法符合定义，所以正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "与垂直于磁场",
        "称为通过该面"
      ]
    },
    {
      "id": 193,
      "sourceId": "242665",
      "type": "judge",
      "stem": "磁力线上某点的法线方向就是该点磁场的方向。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "磁力线上某点的切线方向才是该点磁场方向，而非法线方向，所以此说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "磁力线上某点",
        "的法线方向就"
      ]
    },
    {
      "id": 194,
      "sourceId": "242666",
      "type": "judge",
      "stem": "磁力线是闭合曲线。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "磁力线在磁体外部从N极到S极，内部从S极到N极，首尾相连形成闭合路径，所以磁力线是闭合曲线。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "磁力线是闭合",
        "曲线"
      ]
    },
    {
      "id": 195,
      "sourceId": "242667",
      "type": "judge",
      "stem": "磁力线是描述磁场结构的一组曲线，磁力线的疏密程度，反映磁场中各点磁场的强弱。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "磁力线可直观展现磁场，其疏密与磁场强弱相关，密处磁场强，疏处磁场弱，所以该描述正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "磁力线是描述",
        "磁场结构的一"
      ]
    },
    {
      "id": 196,
      "sourceId": "242668",
      "type": "judge",
      "stem": "磁力线在某区域的密度与该区域的磁场强弱成正比。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "磁力线密度反映穿过单位面积的磁力线条数，条数越多表示磁场越强，故磁力线密度与磁场强弱成正比。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "磁力线在某区",
        "域的密度与该"
      ]
    },
    {
      "id": 200,
      "sourceId": "242672",
      "type": "judge",
      "stem": "从发电厂发电机开始一直到变电设备为止，这一整体称为电力系统。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电力系统包括发电、输电、变电、配电和用电等环节，不止从发电机到变电设备，说法不完整。",
      "orig_cat": "电器与设备",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "从发电厂发电",
        "机开始一直到"
      ]
    },
    {
      "id": 230,
      "sourceId": "242702",
      "type": "judge",
      "stem": "弹簧储能操作机构的合闸弹簧可采用电动机或人力使合闸弹簧储能。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "弹簧储能操作机构合闸弹簧有两种储能方式，电动机和人力均可实现，所以“可采用电动机或人力使合闸弹簧储能”表述正确。",
      "orig_cat": "电器与设备",
      "b1_chapter": "电机与照明",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "弹簧储能操作",
        "机构的合闸弹"
      ]
    },
    {
      "id": 286,
      "sourceId": "242758",
      "type": "judge",
      "stem": "导体处于变化的磁场中时，导体内会产生感应电动势。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "根据电磁感应定律，变化的磁场会产生电场，导体处于其中，导体内自由电荷受电场力会产生感应电动势。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "导体处于变化",
        "导体内会产生"
      ]
    },
    {
      "id": 412,
      "sourceId": "242884",
      "type": "judge",
      "stem": "电位差是产生电阻的原因。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电位差是形成电流的原因，电阻由导体材料、长度、横截面积和温度决定，并非电位差产生电阻。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "电位差是产生",
        "电阻的原因"
      ]
    },
    {
      "id": 430,
      "sourceId": "242902",
      "type": "judge",
      "stem": "电阻的单位是欧姆，符号表示为Ω。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电阻基本单位是欧姆，这是国际通用规定，其符号就是Ω，这是电学常识，所以“电阻单位是欧姆，符号为Ω”表述正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "电阻的单位是",
        "符号表示为"
      ]
    },
    {
      "id": 439,
      "sourceId": "242911",
      "type": "judge",
      "stem": "短路电流通过线路，会产生很大的电流降，使系统的电流水平骤降，引起电动机转速突然下降，甚至停转，严重影响电气设备的正常运行。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "短路使系统电压骤降而非电流水平，电压降低会影响电机转速，题干说电流降表述错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "电机与照明",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "短路"
      ]
    },
    {
      "id": 461,
      "sourceId": "242933",
      "type": "judge",
      "stem": "对电动机而言，频率增高将使其转速降低，从而导致电动机功率降低，这将影响所带动转动机械的出力，并影响电动机的寿命。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "频率增高，电动机转速升高而非降低，功率和带动机械出力一般也会相应变化，并非题干所说情况，所以表述错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "电机与照明",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "对电动机而言",
        "频率增高将使"
      ]
    },
    {
      "id": 530,
      "sourceId": "243002",
      "type": "judge",
      "stem": "高压电动机不采用低电压保护。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "高压电动机需采用低电压保护，可防止电压过低损坏设备或影响正常运行，不采用会有安全隐患。",
      "orig_cat": "电工基础",
      "b1_chapter": "电机与照明",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "高压电动机不",
        "采用低电压保"
      ]
    },
    {
      "id": 583,
      "sourceId": "243055",
      "type": "judge",
      "stem": "供电电压过低或过高不属于高压电动机的故障。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "供电电压过低或过高是外部电源问题，非高压电动机自身故障，所以此说法正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "电机与照明",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "供电电压过低",
        "或过高不属于"
      ]
    },
    {
      "id": 710,
      "sourceId": "243182",
      "type": "judge",
      "stem": "两个电阻并联，其等效电阻比其中任何一个电阻都大。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "并联电阻等效电阻公式为\\(1/R = 1/R_1 + 1/R_2\\)，计算出的\\(R\\)比\\(R_1\\)、\\(R_2\\)都",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "两个电阻并联",
        "其等效电阻比"
      ]
    },
    {
      "id": 865,
      "sourceId": "243337",
      "type": "judge",
      "stem": "所谓线圈的同极性端，是指当电流从两个线圈的同极性端流入(或流出)时，产生的磁通方向相反。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "线圈同极性端指电流从两端流入（或流出）时，产生的磁通方向相同，而非相反，所以该说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "所谓线圈的同",
        "是指当电流从"
      ]
    },
    {
      "id": 873,
      "sourceId": "243345",
      "type": "judge",
      "stem": "通电时间增加，人体电阻因出汗而增加，导致通过人体的电流减小。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "通电时间增加，人体出汗会使电阻减小，而非增加，根据欧姆定律，电阻减小电流会增大，所以该说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "通电时间增加",
        "人体电阻因出"
      ]
    },
    {
      "id": 874,
      "sourceId": "243346",
      "type": "judge",
      "stem": "通过电磁感应现象可以知道，线圈中磁通变化越快，感应电动势越小。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "根据电磁感应定律，感应电动势与磁通变化率成正比，线圈中磁通变化越快，磁通变化率越大，感应电动势越大。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 876,
      "sourceId": "243348",
      "type": "judge",
      "stem": "通过与磁场方向平行的某一面积上的磁力线总线，称为通过该面积的磁通。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "磁通是通过与磁场方向垂直面积上的磁力线总数，并非平行，所以“与磁场方向平行”表述错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "通过与磁场方",
        "向平行的某一"
      ]
    },
    {
      "id": 946,
      "sourceId": "243418",
      "type": "judge",
      "stem": "线圈匝数越多，线圈电感越大。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "根据电感计算公式，电感与线圈匝数平方成正比，匝数增多，磁通和磁链增大，故线圈匝数越多电感越大。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "线圈匝数越多",
        "线圈电感越大"
      ]
    },
    {
      "id": 948,
      "sourceId": "243420",
      "type": "judge",
      "stem": "线圈中通过的电流越小，在其周围产生磁场就越强。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "根据安培定律，线圈产生磁场强度与电流大小成正比，电流越小，周围产生的磁场越弱，并非越强。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "线圈中通过的",
        "在其周围产生"
      ]
    },
    {
      "id": 1122,
      "sourceId": "243594",
      "type": "judge",
      "stem": "右手螺旋定则可以用已知电流方向来判断他所产生的磁场方向，也可以用已知磁场的方向来判断产生磁场的电流方向。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "右手螺旋定则核心就是建立电流与磁场方向的对应关系，已知电流能判磁场方向，反之已知磁场也能判电流方向。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 1171,
      "sourceId": "243643",
      "type": "judge",
      "stem": "在电阻并联的电路中，电路的电流等于各分支电流之和。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "根据并联电路特点，各支路两端电压相等，干路电流会分配到各支路，故电路电流等于各分支电流之和。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "在电阻并联的",
        "电路的电流等"
      ]
    },
    {
      "id": 1174,
      "sourceId": "243646",
      "type": "judge",
      "stem": "在电阻并联的电路中，电路的总功率等于各分支电路的功率之和。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "根据功率公式\\(P = UI\\)，并联电路各支路电压\\(U\\)相等，总电流\\(I\\)是各支路电流之和，故总功率等于各支路功率之和。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "在电阻并联的",
        "电路的总功率"
      ]
    },
    {
      "id": 1177,
      "sourceId": "243649",
      "type": "judge",
      "stem": "在电阻串联的电路中，电路的总功率等于各串联电阻的功率之和。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "串联电路中，总电压等于各电阻电压之和，电流处处相等。由\\(P = UI\\)可得总功率\\(P_{总}=U_{总}I=(U_1 + U_2+\\cdots)I",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "在电阻串联的",
        "电路的总功率"
      ]
    },
    {
      "id": 1197,
      "sourceId": "243669",
      "type": "judge",
      "stem": "在交流电路中，电阻、纯电感和纯电容都是耗能元件。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电阻是耗能元件，纯电感和纯电容在交流电路中只进行能量存储与交换，不消耗电能，故说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "在交流电路中",
        "纯电感和纯电"
      ]
    },
    {
      "id": 1384,
      "sourceId": "288714",
      "type": "judge",
      "stem": "磁感应强度B是用来描述磁场的强弱和方向的物理量。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "是用来描述磁",
        "场的强弱和方"
      ]
    },
    {
      "id": 1396,
      "sourceId": "288726",
      "type": "judge",
      "stem": "感应电动势的方向与磁力线方向、导体运动方向无关。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "感应电动势的",
        "方向与磁力线"
      ]
    },
    {
      "id": 1400,
      "sourceId": "288730",
      "type": "judge",
      "stem": "交流电流的频率越高，则电感元件的感抗值越小，而电容元件的容抗值越大。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "交流电流的频",
        "则电感元件的"
      ]
    },
    {
      "id": 95,
      "sourceId": "242567",
      "type": "single",
      "stem": "闭合回路中感应电流产生的磁场总是（）。",
      "images": [],
      "options": [
        "阻碍原来磁通量的变化",
        "顺应原来磁通量的变化",
        "阻碍原来电流的变化"
      ],
      "answer": 0,
      "explanation": "这是楞次定律内容，感应电流磁场目的是反抗磁通量变化，以维持回路磁通量稳定，而非顺应或针对电流。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "闭合回路中感",
        "应电流产生的"
      ]
    },
    {
      "id": 158,
      "sourceId": "242630",
      "type": "single",
      "stem": "部分电路欧姆定律表明，当电阻一定时，通过该电阻的电流与该电阻两端的电压（）。",
      "images": [],
      "options": [
        "成正比",
        "成反比",
        "符合正弦规律"
      ],
      "answer": 0,
      "explanation": "部分电路欧姆定律公式\\(I = U/R\\)，\\(R\\)一定时，\\(I\\)随\\(U\\)增大而增大，故电流与电压成正比。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "部分电路欧姆",
        "当电阻一定时"
      ]
    },
    {
      "id": 215,
      "sourceId": "242687",
      "type": "single",
      "stem": "带电物体相互作用是因为带电物体周围存在着（）。",
      "images": [],
      "options": [
        "电压",
        "磁场",
        "电场"
      ],
      "answer": 2,
      "explanation": "带电物体周围存在电场，电场对放入其中的电荷有力的作用，这使带电物体间产生相互作用。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "带电物体相互",
        "作用是因为带"
      ]
    },
    {
      "id": 256,
      "sourceId": "242728",
      "type": "single",
      "stem": "当电压过高时，电动机可能（）。",
      "images": [],
      "options": [
        "绝缘老化加快",
        "反转",
        "不能启动"
      ],
      "answer": 0,
      "explanation": "电压过高会使电动机磁路饱和，电流增大发热，加速绝缘材料老化，而反转、不能启动并非电压高常见后果。",
      "orig_cat": "电工基础",
      "b1_chapter": "电机与照明",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "当电压过高时",
        "电动机可能"
      ]
    },
    {
      "id": 264,
      "sourceId": "242736",
      "type": "single",
      "stem": "当金属块处在变化的磁场中或相对于磁场运动时，金属块内部产生感应电流，金属块中形成一圈圈的闭合电流线，类似流体中的涡旋，称为（）。",
      "images": [],
      "options": [
        "涡压",
        "涡流",
        "电流"
      ],
      "answer": 1,
      "explanation": "金属块在变化磁场或相对磁场运动时，内部产生的一圈圈闭合电流线类似涡旋，这种电流就叫涡流。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "当金属块处在",
        "变化的磁场中"
      ]
    },
    {
      "id": 411,
      "sourceId": "242883",
      "type": "single",
      "stem": "电网谐波的产生，主要在于电力系统中存在各种（）元件。",
      "images": [],
      "options": [
        "电感",
        "电容",
        "非线性"
      ],
      "answer": 2,
      "explanation": "电网谐波是因电流波形畸变产生，而电力系统中非线性元件会使电流电压关系不呈线性，导致波形畸变形成谐波。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "电网谐波的产",
        "主要在于电力"
      ]
    },
    {
      "id": 427,
      "sourceId": "242899",
      "type": "single",
      "stem": "电压质量包含（）、电压允许波动与闪变、三相电压允许不平衡度等内容。",
      "images": [],
      "options": [
        "电流允许偏差",
        "电压允许偏差",
        "电阻允许偏差"
      ],
      "answer": 1,
      "explanation": "电压质量衡量指标含电压允许偏差、波动与闪变、三相不平衡度等，电流、电阻偏差非电压质量内容。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "电压质量包含",
        "电压允许波动"
      ]
    },
    {
      "id": 507,
      "sourceId": "242979",
      "type": "single",
      "stem": "方向不变，大小随时间有脉动变化的电流叫做（）。",
      "images": [],
      "options": [
        "正弦交流电",
        "简谐交流电",
        "脉动交流电"
      ],
      "answer": 2,
      "explanation": "正弦、简谐交流电大小和方向都周期性变化，而脉动交流电方向不变，大小随时间脉动变化，所以选C。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "大小随时间有",
        "脉动变化的电"
      ]
    },
    {
      "id": 589,
      "sourceId": "243061",
      "type": "single",
      "stem": "关于磁场强度和磁感应强度，错误的说法是（）。",
      "images": [],
      "options": [
        "磁感应强度和磁场强度都是表征磁场强弱和方向的物理量，是一个矢量",
        "磁场强度与磁介质性质有关",
        "磁感应强度的单位是特斯拉"
      ],
      "answer": 1,
      "explanation": "磁场强度是描述磁场本身特性，与磁介质无关，磁感应强度与磁介质有关，A、C说法正确，故B错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "错误"
      ]
    },
    {
      "id": 592,
      "sourceId": "243064",
      "type": "single",
      "stem": "规定在磁体外部，磁力线的方向是（）。",
      "images": [],
      "options": [
        "由S极到达N极",
        "由N极到达S极",
        "由N极出发到无穷远处"
      ],
      "answer": 1,
      "explanation": "磁体外部磁力线特性是从N极出发，再回到S极，这是磁学基本规定，能直观体现磁场方向。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "规定在磁体外",
        "磁力线的方向"
      ]
    },
    {
      "id": 711,
      "sourceId": "243183",
      "type": "single",
      "stem": "两个电阻串联接入电路，当两个电阻阻值不相等时，则（）。",
      "images": [],
      "options": [
        "两电阻的电流相等",
        "电阻小的电流小",
        "电阻大的电流大"
      ],
      "answer": 0,
      "explanation": "串联电路中各处电流都相等，与电阻大小无关，所以两电阻阻值不等时，通过它们的电流也相等。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "两个电阻串联",
        "当两个电阻阻"
      ]
    },
    {
      "id": 1126,
      "sourceId": "243598",
      "type": "single",
      "stem": "运行过程中易发生过负荷和需要防止起动或自起动时间过长的电动机应装设（）。",
      "images": [],
      "options": [
        "过负荷保护",
        "低电压保护",
        "失步保护"
      ],
      "answer": 0,
      "explanation": "过负荷保护可针对运行中易过负荷及需防起动或自起动时间长的电动机，监测并防范异常负荷情况。",
      "orig_cat": "电器与设备",
      "b1_chapter": "电机与照明",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "运行过程中易",
        "发生过负荷和"
      ]
    },
    {
      "id": 1148,
      "sourceId": "243620",
      "type": "single",
      "stem": "在纯电感交流电路中，电路的（）。",
      "images": [],
      "options": [
        "有功功率大于零",
        "有功功率等于零",
        "有功功率小于零"
      ],
      "answer": 1,
      "explanation": "纯电感交流电路中，电流与电压相位差 90°，瞬时功率正负交替，一个周期内平均功率即有功功率为零。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "在纯电感交流",
        "电路中"
      ]
    },
    {
      "id": 1151,
      "sourceId": "243623",
      "type": "single",
      "stem": "在纯电阻的交流电路中，电路的有功功率（）电路电流的有效值乘以电压的有效值。",
      "images": [],
      "options": [
        "大于",
        "小于",
        "等于"
      ],
      "answer": 2,
      "explanation": "纯电阻交流电路中，电压与电流同相位，有功功率定义就是电流有效值乘电压有效值。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "在纯电阻的交",
        "电路的有功功"
      ]
    },
    {
      "id": 1152,
      "sourceId": "243624",
      "type": "single",
      "stem": "在纯电阻电路中，电流和电压（）。",
      "images": [],
      "options": [
        "同相位",
        "反相位",
        "相位差为π/2"
      ],
      "answer": 0,
      "explanation": "纯电阻电路中，欧姆定律适用，电压与电流关系为U = IR，二者变化同步，故电流和电压同相位。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "在纯电阻电路",
        "电流和电压"
      ]
    },
    {
      "id": 1162,
      "sourceId": "243634",
      "type": "single",
      "stem": "在电路中，电阻的联接方法主要有（）。",
      "images": [],
      "options": [
        "串联、并联和混联",
        "并联和混联",
        "串联和混联"
      ],
      "answer": 0,
      "explanation": "电路中电阻联接方法有串联，各电阻首尾相连；并联，各电阻两端分别连一起；还有二者组合的混联。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "电阻的联接方",
        "在电路中"
      ]
    },
    {
      "id": 1164,
      "sourceId": "243636",
      "type": "single",
      "stem": "在电路中，将两个及以上的电阻按头尾相接的顺序联接起来，称为电阻的（）。",
      "images": [],
      "options": [
        "混联",
        "串联",
        "并联"
      ],
      "answer": 1,
      "explanation": "电阻头尾相接顺序联接，这种连接方式符合串联定义，而混联有串有并，并联是首首、尾尾相连，所以此联接为串联。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "将两个及以上",
        "的电阻按头尾"
      ]
    },
    {
      "id": 1165,
      "sourceId": "243637",
      "type": "single",
      "stem": "在电路中，将两个及以上的电阻的一端全部联接在一点上，而另一端全部连接在另一点上，这样的联接称为电阻的（）。",
      "images": [],
      "options": [
        "串联",
        "并联",
        "混联"
      ],
      "answer": 1,
      "explanation": "电阻一端全连一点，另一端全连另一点，此连接方式各电阻两端电压相同，符合并联特征。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "将两个及以上",
        "的电阻的一端"
      ]
    },
    {
      "id": 1172,
      "sourceId": "243644",
      "type": "single",
      "stem": "在电阻并联的电路中，电路的端电压U等于（）。",
      "images": [],
      "options": [
        "各并联支路端电压的平均值",
        "各并联支路的端电压",
        "各并联支路的端电压之和"
      ],
      "answer": 1,
      "explanation": "并联电路特点是各支路两端电压相等，所以电阻并联电路中，端电压等于各并联支路端电压。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "在电阻并联的",
        "电路的端电压"
      ]
    },
    {
      "id": 1175,
      "sourceId": "243647",
      "type": "single",
      "stem": "在电阻串联的电路中，电路的端电压U等于（）。",
      "images": [],
      "options": [
        "各串联电阻端电压的最小值",
        "各串联电阻端电压的最大值",
        "各串联电阻端电压的总和"
      ],
      "answer": 2,
      "explanation": "串联电路中电流处处相等，据U=IR，端电压分配在各电阻上，故电路端电压等于各串联电阻端电压总和。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "在电阻串联的",
        "电路的端电压"
      ]
    },
    {
      "id": 1176,
      "sourceId": "243648",
      "type": "single",
      "stem": "在电阻串联的电路中，电路的总电阻等于（）。",
      "images": [],
      "options": [
        "各串联电阻之和的倒数",
        "各串联电阻之和",
        "各串联电阻的平均值"
      ],
      "answer": 1,
      "explanation": "电阻串联时，电流只有一条路径，各电阻对电流阻碍作用累加，总电阻等于各串联电阻之和。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "在电阻串联的",
        "电路的总电阻"
      ]
    },
    {
      "id": 1240,
      "sourceId": "243712",
      "type": "single",
      "stem": "在直流电路中，电感元件的（）。",
      "images": [],
      "options": [
        "感抗值大于零",
        "感抗值小于零",
        "感抗值等于零"
      ],
      "answer": 2,
      "explanation": "直流电路中电流恒定，变化率为零。由感抗公式\\(X_L = 2\\pi fL\\)，直流\\(f = 0\\)，则感抗\\(X_L = 0\\)。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "在直流电路中",
        "电感元件的"
      ]
    },
    {
      "id": 1370,
      "sourceId": "288700",
      "type": "single",
      "stem": "在正弦交流电的交变过程中，随着时间变化而改变的参数是（）。",
      "images": [],
      "options": [
        "有效值",
        "最大值",
        "瞬时值"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "在正弦交流电",
        "的交变过程中"
      ]
    },
    {
      "id": 1383,
      "sourceId": "288713",
      "type": "single",
      "stem": "磁场中某点磁感应强度B的方向就是该点（）的切线方向。",
      "images": [],
      "options": [
        "磁场强度",
        "磁通",
        "磁力线"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "磁场中某点磁",
        "的方向就是该"
      ]
    },
    {
      "id": 1387,
      "sourceId": "288717",
      "type": "single",
      "stem": "导体的电阻越小，则其电导就（）。",
      "images": [],
      "options": [
        "不变",
        "越大",
        "越小"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "导体的电阻越",
        "则其电导就"
      ]
    },
    {
      "id": 1399,
      "sourceId": "288729",
      "type": "single",
      "stem": "交流电可以通过线圈，但是线圈的电感对交流电有阻碍作用，这个阻碍叫做（）。",
      "images": [],
      "options": [
        "阻抗",
        "感抗",
        "容抗"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 1421,
      "sourceId": "288751",
      "type": "single",
      "stem": "用于分析通过电阻的电流与端电压关系的定律称为（）。",
      "images": [],
      "options": [
        "全电路欧姆定律",
        "电磁感应定律",
        "部分电路欧姆定律"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "用于分析通过",
        "电阻的电流与"
      ]
    },
    {
      "id": 1424,
      "sourceId": "288754",
      "type": "single",
      "stem": "在交流电路中，电感元件的感抗与线圈的电感（）。",
      "images": [],
      "options": [
        "成反比",
        "成正比",
        "无关系"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [],
      "highlight_terms": [
        "在交流电路中",
        "电感元件的感"
      ]
    },
    {
      "id": 107,
      "sourceId": "242579",
      "type": "judge",
      "stem": "变、配电所中用来承担输送和分配电能任务的电路，称为一次电路或电气主接线。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "变、配电所里承担输送和分配电能任务的电路，就是一次电路或电气主接线，此表述与定义相符。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "配电所中用来",
        "承担输送和分"
      ]
    },
    {
      "id": 197,
      "sourceId": "242669",
      "type": "judge",
      "stem": "磁铁两端磁性最强的区域称为磁极。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "磁铁两端吸引铁磁性物质能力最强，这两端磁性最强的区域就被定义为磁极，所以该说法正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "磁铁两端磁性",
        "最强的区域称"
      ]
    },
    {
      "id": 218,
      "sourceId": "242690",
      "type": "judge",
      "stem": "带有电荷的物体具有一定的电位能，称为电能。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电能是电流所具有能量，是能量转化量度。带电体电位能仅是电势能，并非电能，概念混淆所以表述错。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "带有电荷的物",
        "体具有一定的"
      ]
    },
    {
      "id": 257,
      "sourceId": "242729",
      "type": "judge",
      "stem": "当电源内阻为零时，电源端电压等于电源电动势。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "根据闭合电路欧姆定律，电源端电压U = E - Ir，内阻r为零，Ir为零，此时U = E，故电源端电压等于电动势。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "当电源内阻为",
        "电源端电压等"
      ]
    },
    {
      "id": 309,
      "sourceId": "242781",
      "type": "judge",
      "stem": "电导越大，表示该导体的导电性能越好。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电导是衡量导体导电能力的物理量，电导数值越大，意味着导体对电流阻碍越小，导电性能自然越好。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "表示该导体的",
        "导电性能越好"
      ]
    },
    {
      "id": 320,
      "sourceId": "242792",
      "type": "judge",
      "stem": "电弧电流的本质是离子导电。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电弧电流中，气体被电离产生大量离子，离子定向移动形成电流，所以电弧电流本质是离子导电。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "电弧电流的本",
        "质是离子导电"
      ]
    },
    {
      "id": 321,
      "sourceId": "242793",
      "type": "judge",
      "stem": "电弧灼伤是电流的热效应造成的伤害。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电弧灼伤是因电弧高温使人体局部组织损伤，这是电流热效应产生高温导致，所以此说法正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "电弧灼伤是电",
        "流的热效应造"
      ]
    },
    {
      "id": 322,
      "sourceId": "242794",
      "type": "judge",
      "stem": "电火花、电弧的温度很高，不仅能引起可燃物燃烧，还能使金属熔化、飞溅，构成危险的火源。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电火花、电弧温度极高，足以使可燃物燃烧，还能让金属熔化飞溅，会成为危险火源，所以描述正确。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "仅"
      ]
    },
    {
      "id": 349,
      "sourceId": "242821",
      "type": "judge",
      "stem": "电力系统中相与相之间通过金属导体、电弧或其他较小阻抗连结而形成的正常状态称为短路。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "短路是相与相或相与地间非正常连接，形成低阻抗通路，引发故障，并非正常状态，题干说正常状态表述错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "短路"
      ]
    },
    {
      "id": 420,
      "sourceId": "242892",
      "type": "judge",
      "stem": "电压和电位差的单位都是欧姆，用字母V表示。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电压和电位差单位是伏特，用字母V表示，欧姆是电阻单位，所以“单位是欧姆”说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "电压和电位差",
        "的单位都是欧"
      ]
    },
    {
      "id": 438,
      "sourceId": "242910",
      "type": "judge",
      "stem": "短路电流通过导体时，会使导体大量发热，温度急剧升高，从而破坏设备绝缘。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "短路电流大，通过导体产生大量热，使温度急剧上升，过高温度会损坏设备绝缘材料，破坏绝缘。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "短路"
      ]
    },
    {
      "id": 615,
      "sourceId": "243087",
      "type": "judge",
      "stem": "计算电路中某点的电位就是求该点与参考点之间的电位差。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电位是相对参考点而言的，某点电位数值等于该点与参考点电位差，所以计算某点电位就是求其与参考点电位差。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "计算电路中某",
        "点的电位就是"
      ]
    },
    {
      "id": 675,
      "sourceId": "243147",
      "type": "judge",
      "stem": "绝缘不良造成电气闪络等也都会有电火花、电弧产生。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "绝缘不良会使电气设备性能变差，电场分布改变，易引发闪络，过程中会产生电火花、电弧。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "绝缘不良造成",
        "电气闪络等也"
      ]
    },
    {
      "id": 680,
      "sourceId": "243152",
      "type": "judge",
      "stem": "开关断开电路时会产生强烈的电弧。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "开关断开时，触头间电压使空气电离形成导电通道，产生强烈电弧，尤其在大电流等情况更明显。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "开关断开电路",
        "时会产生强烈"
      ]
    },
    {
      "id": 738,
      "sourceId": "243210",
      "type": "judge",
      "stem": "判断导体内的感应电动势的方向时，应使用左手定则。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "判断导体内感应电动势方向用右手定则，左手定则用于判断通电导体在磁场中受力方向，故该说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "判断导体内的",
        "感应电动势的"
      ]
    },
    {
      "id": 799,
      "sourceId": "243271",
      "type": "judge",
      "stem": "三相交流电的相序是U－V－W－U，称为正序。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "三相交流电中，U－V－W－U顺序符合正序定义，按此顺序依次到达最大值，所以描述正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "三相交流电的",
        "称为正序"
      ]
    },
    {
      "id": 802,
      "sourceId": "243274",
      "type": "judge",
      "stem": "三相交流对称电路中，如采用星形接线时，线电压等于相电压。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "三相交流对称电路星形接线时，线电压与相电压大小关系为线电压是相电压的√3倍，并非相等。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "三相交流对称",
        "如采用星形接"
      ]
    },
    {
      "id": 877,
      "sourceId": "243349",
      "type": "judge",
      "stem": "同等电压等级，直流电弧的烧伤较交流电弧烧伤严重。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "同等电压下，直流电弧电流方向不变，维持时间长、能量高，对人体组织热效应和破坏大，故烧伤更严重。",
      "orig_cat": "电工基础",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "同等电压等级",
        "直流电弧的烧"
      ]
    },
    {
      "id": 949,
      "sourceId": "243421",
      "type": "judge",
      "stem": "线圈自身电流变化在线圈中产生的感应电动势称为自感电动势。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "根据自感电动势定义，线圈因自身电流变化引发磁通量改变，进而在线圈中产生的感应电动势就是自感电动势。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "线圈自身电流",
        "变化在线圈中"
      ]
    },
    {
      "id": 954,
      "sourceId": "243426",
      "type": "judge",
      "stem": "相线与中性线(或零线)间的电压称为相电压。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "相线与中性线（或零线）间电压就是相电压，这是电力系统中相电压的定义，所以描述正确。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "相线与中性线",
        "间的电压称为"
      ]
    },
    {
      "id": 959,
      "sourceId": "243431",
      "type": "judge",
      "stem": "箱式变电站组合设备一般分为数个间隔并各自有向外打开的门。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "箱式变电站组合设备为便于操作、维护等，通常分为数个间隔，且各间隔设有向外打开的门，方便进出。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 1141,
      "sourceId": "243613",
      "type": "judge",
      "stem": "在爆炸危险场所，应采用三相四线制，单相三线制方式供电。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "爆炸危险场所应采用TN-S系统，即三相五线制、单相三线制，而非三相四线制，所以该说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "在爆炸危险场",
        "应采用三相四"
      ]
    },
    {
      "id": 1145,
      "sourceId": "243617",
      "type": "judge",
      "stem": "在并联运行的同一电力系统中，不论装机容量的大小、任一瞬间的频率在全系统都是一致的。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电力系统并联运行时，各部分同步运转，能量瞬间均匀分配，频率相互牵制，故任一瞬间全系统频率一致。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "同一"
      ]
    },
    {
      "id": 1150,
      "sourceId": "243622",
      "type": "judge",
      "stem": "在纯电容电路中，容抗XC与线圈的电容C和交流电频率f成正比。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "容抗\\(X_{C}=\\frac{1}{2\\pi fC}\\)，容抗与电容\\(C\\)和频率\\(f\\)成反比，并非成正比，故说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "在纯电容电路",
        "与线圈的电容"
      ]
    },
    {
      "id": 1166,
      "sourceId": "243638",
      "type": "judge",
      "stem": "在电路中A、B两点的电压用UAB表示，则UAB=UB-UA。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电压UAB定义是A点电位减B点电位，即UAB = UA - UB ，并非UAB = UB - UA ，故说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "两点的电压用",
        "在电路中"
      ]
    },
    {
      "id": 1199,
      "sourceId": "243671",
      "type": "judge",
      "stem": "在开关电器中，利用温度较低的气体吹动电弧是加速电弧熄灭的方法之一。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "低温气体吹动电弧，可带走热量降低弧温，减少热游离，增强去游离，从而加速电弧熄灭，此方法可行。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "在开关电器中",
        "利用温度较低"
      ]
    },
    {
      "id": 1239,
      "sourceId": "243711",
      "type": "judge",
      "stem": "在直流电路中，常用棕色表示正极。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "在直流电路里，国际电工标准常用棕色表示正极，这是约定俗成规范，所以“常用棕色表示正极”说法正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "在直流电路中",
        "常用棕色表示"
      ]
    },
    {
      "id": 1376,
      "sourceId": "288706",
      "type": "judge",
      "stem": "按变电所在电力系统中的位置、作用及其特点划分，变电所的主要类型有枢纽变电所、区域变电所、地区变电所、配电变电所、用户变电所、地下变电所和无人值班变电所等。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "按变电所在电",
        "力系统中的位"
      ]
    },
    {
      "id": 1404,
      "sourceId": "288734",
      "type": "judge",
      "stem": "流过导体单位截面积的电流叫电流密度，其单位为A/mm²。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "流过导体单位",
        "截面积的电流"
      ]
    },
    {
      "id": 84,
      "sourceId": "242556",
      "type": "single",
      "stem": "按照计数方法，电工仪表主要分为指针式仪表和（）式仪表。",
      "images": [],
      "options": [
        "电动",
        "比较",
        "数字"
      ],
      "answer": 2,
      "explanation": "电工仪表按计数方法分指针式与数字式，数字式以数字显示测量结果，与指针式不同，所以选数字式。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "按照计数方法",
        "电工仪表主要"
      ]
    },
    {
      "id": 209,
      "sourceId": "242681",
      "type": "single",
      "stem": "大型的（）和大型电弧炉，产生的谐波电流最为突出，是造成电网谐波的主要因素。",
      "images": [],
      "options": [
        "荧光灯",
        "晶闸管变流设备",
        "高压汞灯"
      ],
      "answer": 1,
      "explanation": "晶闸管变流设备工作时会频繁换相，导致电流波形畸变产生大量谐波，相比荧光灯等，它谐波电流突出。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "和大型电弧炉",
        "产生的谐波电"
      ]
    },
    {
      "id": 307,
      "sourceId": "242779",
      "type": "single",
      "stem": "电场中某点A的电位等于单位（）在该点所具有的电势能。",
      "images": [],
      "options": [
        "正电荷",
        "负电荷",
        "电子"
      ],
      "answer": 0,
      "explanation": "电位定义中，电场中某点电位是单位正电荷在该点电势能，这是电位概念规定，便于统一描述电场性质。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "的电位等于单",
        "在该点所具有"
      ]
    },
    {
      "id": 339,
      "sourceId": "242811",
      "type": "single",
      "stem": "电力系统的运行电压在正常情况下一般不会超过（）。",
      "images": [],
      "options": [
        "绝缘水平",
        "最高工作电压",
        "额定线电压"
      ],
      "answer": 1,
      "explanation": "电力系统正常运行时，为保障设备安全，运行电压一般不会超过设备能承受的最高工作电压。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 341,
      "sourceId": "242813",
      "type": "single",
      "stem": "电力系统发生短路时，短路点的（）可能烧毁电气设备的载流部分。",
      "images": [],
      "options": [
        "电弧",
        "电场",
        "电磁"
      ],
      "answer": 0,
      "explanation": "短路时短路点电弧温度极高，能产生大量热能，足以烧毁电气设备载流部分，而电场、电磁无此直接危害。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "短路"
      ]
    },
    {
      "id": 366,
      "sourceId": "242838",
      "type": "single",
      "stem": "电流的方向规定为导体中（）移动的方向。",
      "images": [],
      "options": [
        "负电荷",
        "电子",
        "正电荷"
      ],
      "answer": 2,
      "explanation": "物理学中，为统一标准便于研究，规定正电荷定向移动方向为电流方向，而负电荷移动方向与之相反。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "电流的方向规",
        "定为导体中"
      ]
    },
    {
      "id": 385,
      "sourceId": "242857",
      "type": "single",
      "stem": "电路闭合时，电源的端电压等于（）。",
      "images": [],
      "options": [
        "电源电动势减去外阻的压降",
        "电源电动势减去电源的内阻压降",
        "电源电动势加上电源的内阻压降"
      ],
      "answer": 1,
      "explanation": "闭合电路中，电源电动势等于端电压与内阻压降之和，所以端电压等于电源电动势减去电源的内阻压降。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "电源的端电压",
        "电路闭合时"
      ]
    },
    {
      "id": 392,
      "sourceId": "242864",
      "type": "single",
      "stem": "电路中任意两点间电位（）称为电压(或称电位差)。",
      "images": [],
      "options": [
        "之和",
        "之差",
        "之积"
      ],
      "answer": 1,
      "explanation": "电压定义为电路中任意两点间电位的差值，体现两点电位相对大小，反映电场力做功能力。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "任意"
      ]
    },
    {
      "id": 407,
      "sourceId": "242879",
      "type": "single",
      "stem": "电气设备载流部分的绝缘损坏，可能是设备长期运行，绝缘自然老化造成的，它可引起的故障是（）。",
      "images": [],
      "options": [
        "短路",
        "过负荷",
        "接触不良"
      ],
      "answer": 0,
      "explanation": "电气设备载流部分绝缘损坏，会使不同电位导体相连，电流不按正常路径流动，从而引发短路故障。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "电气设备载流",
        "部分的绝缘损"
      ]
    },
    {
      "id": 470,
      "sourceId": "242942",
      "type": "single",
      "stem": "对仪表准确度的要求是（）。",
      "images": [],
      "options": [
        "越底越好",
        "满足要求即可",
        "越高越好"
      ],
      "answer": 1,
      "explanation": "仪表准确度并非越低或越高越好，过高成本高，过低难达测量要求，满足实际测量需求即可。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "对仪表准确度",
        "的要求是"
      ]
    },
    {
      "id": 505,
      "sourceId": "242977",
      "type": "single",
      "stem": "反磁物质的相对导磁率（）。",
      "images": [],
      "options": [
        "小于1",
        "大于1",
        "等于1"
      ],
      "answer": 0,
      "explanation": "反磁物质受外磁场作用会产生反向附加磁场，削弱原磁场，使总磁场减弱，其相对导磁率小于1 。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "反磁物质的相",
        "对导磁率"
      ]
    },
    {
      "id": 529,
      "sourceId": "243001",
      "type": "single",
      "stem": "高压成套装置根据（），选择所需的功能单元。",
      "images": [],
      "options": [
        "现场布置条件",
        "用电负荷性质",
        "电气主接线的要求"
      ],
      "answer": 2,
      "explanation": "高压成套装置需依电气主接线要求来确定电路连接和功能实现，从而选择适配的功能单元。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "高压成套装置",
        "选择所需的功"
      ]
    },
    {
      "id": 584,
      "sourceId": "243056",
      "type": "single",
      "stem": "供电电压允许偏差通常是以电压实际值和电压额定值之差与电压（）之比的百分数来表示。",
      "images": [],
      "options": [
        "额定值",
        "有效值",
        "实际值"
      ],
      "answer": 0,
      "explanation": "供电电压允许偏差定义就是实际与额定值之差和额定值之比的百分数，以额定值作参照更具标准性。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "供电电压允许",
        "偏差通常是以"
      ]
    },
    {
      "id": 646,
      "sourceId": "243118",
      "type": "single",
      "stem": "交流电气设备的铭牌上所注明的额定电压和额定电流都是指电压和电流的（）。",
      "images": [],
      "options": [
        "瞬时值",
        "最大值",
        "有效值"
      ],
      "answer": 2,
      "explanation": "交流电气设备按有效值工作，铭牌标注额定值为保证设备正常运行时电压电流有效值，选它符合实际使用。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "交流电气设备",
        "的铭牌上所注"
      ]
    },
    {
      "id": 803,
      "sourceId": "243275",
      "type": "single",
      "stem": "三相四线制的相线截面为LJ-70、LGJ-70以下，其零线截面应（）。",
      "images": [],
      "options": [
        "不大于相线截面的50％",
        "不小于相线截面的35％",
        "与相线截面相同"
      ],
      "answer": 2,
      "explanation": "三相四线制中，相线截面为LJ - 70、LGJ - 70以下时，为保证安全和性能，零线截面需与相线相同。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "三相四线制的",
        "其零线截面应"
      ]
    },
    {
      "id": 871,
      "sourceId": "243343",
      "type": "single",
      "stem": "铁磁性物质的相对导磁率（）。",
      "images": [],
      "options": [
        "远大于1",
        "略大于1",
        "等于1"
      ],
      "answer": 0,
      "explanation": "铁磁性物质内部有磁畴，外磁场作用下磁畴取向排列使磁场显著增强，故相对导磁率远大于1 。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "铁磁性物质的",
        "相对导磁率"
      ]
    },
    {
      "id": 920,
      "sourceId": "243392",
      "type": "single",
      "stem": "无论三相电路是Y接或△接，当三相电路对称时，其总有功功率为（）。",
      "images": [],
      "options": [
        "P=1.414ULILcosφ",
        "P=1.732ULILcosφ",
        "P=3ULILcosφ"
      ],
      "answer": 1,
      "explanation": "三相电路对称时，根据功率公式推导，线电压、线电流与功率关系为P=1.732ULILcosφ 。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "无论三相电路",
        "当三相电路对"
      ]
    },
    {
      "id": 947,
      "sourceId": "243419",
      "type": "single",
      "stem": "线圈中感应电动势的大小，与线圈的匝数（）。",
      "images": [],
      "options": [
        "成反比",
        "成正比",
        "无关"
      ],
      "answer": 1,
      "explanation": "根据法拉第电磁感应定律，感应电动势等于匝数与磁通量变化率乘积，匝数越多，感应电动势越大，故成正比。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "线圈中感应电",
        "与线圈的匝数"
      ]
    },
    {
      "id": 1088,
      "sourceId": "243560",
      "type": "single",
      "stem": "用楞次定律可判电断感应电动势(电流)的（）。",
      "images": [],
      "options": [
        "大小和方向",
        "大小",
        "方向"
      ],
      "answer": 2,
      "explanation": "楞次定律核心是判断感应电流磁场与原磁场关系，进而确定感应电流方向，不涉及感应电动势（电流）大小。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "用楞次定律可",
        "判电断感应电"
      ]
    },
    {
      "id": 1120,
      "sourceId": "243592",
      "type": "single",
      "stem": "有功功率P和视在功率S的比值可表示为（）。",
      "images": [],
      "options": [
        "tgφ",
        "sinφ",
        "cosφ"
      ],
      "answer": 2,
      "explanation": "根据功率关系，有功功率P与视在功率S的比值是功率因数，而功率因数等于电压电流相位差φ的余弦值，即cosφ 。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "的比值可表示",
        "和视在功率"
      ]
    },
    {
      "id": 1137,
      "sourceId": "243609",
      "type": "single",
      "stem": "在R、L、C串联的交流电路中，当XL〉XC时，电路呈（）。",
      "images": [],
      "options": [
        "容抗性质",
        "阻抗性质",
        "感抗性质"
      ],
      "answer": 2,
      "explanation": "在R、L、C串联电路里，XL为感抗，XC为容抗，XL＞XC时，感抗占主导，电路呈感抗性质。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "串联的交流电",
        "电路呈"
      ]
    },
    {
      "id": 1170,
      "sourceId": "243642",
      "type": "single",
      "stem": "在电源内部，正电荷是由（）。",
      "images": [],
      "options": [
        "低电位移向高电位",
        "高电位移向低电位",
        "高电位移向参考电位"
      ],
      "answer": 0,
      "explanation": "电源内部非静电力做功，将正电荷从负极（低电位）移向正极（高电位），使电荷电势能增加。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "在电源内部",
        "正电荷是由"
      ]
    },
    {
      "id": 1200,
      "sourceId": "243672",
      "type": "single",
      "stem": "在开关电器中，气体吹动电弧的方法为纵吹时，气体吹动方向与电弧轴线相（）。",
      "images": [],
      "options": [
        "平行",
        "垂直",
        "倾斜30°角度"
      ],
      "answer": 0,
      "explanation": "纵吹指气体吹动方向与电弧轴线平行，能有效拉长电弧，增强冷却和去游离作用灭弧。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "在开关电器中",
        "气体吹动电弧"
      ]
    },
    {
      "id": 1204,
      "sourceId": "243676",
      "type": "single",
      "stem": "在某一个时段内，电压急剧变化而偏离（）的现象，称为电压波动。",
      "images": [],
      "options": [
        "最大值",
        "最小值",
        "额定值"
      ],
      "answer": 2,
      "explanation": "电压波动指在时段内电压急剧变化，额定值是标准参考值，电压偏离它就会出现波动现象。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "在某一个时段",
        "电压急剧变化"
      ]
    },
    {
      "id": 1231,
      "sourceId": "243703",
      "type": "single",
      "stem": "在易燃、易爆危险场所，供电线路应采用（）方式供电。",
      "images": [],
      "options": [
        "单相三线制，三相四线制",
        "单相三线制，三相五线制",
        "单相两线制，三相五线制"
      ],
      "answer": 1,
      "explanation": "易燃、易爆场所为保障安全，需防触电与漏电，单相三线、三相五线制能更好接地保护，降低事故风险。",
      "orig_cat": "其他",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "易爆危险场所",
        "供电线路应采"
      ]
    },
    {
      "id": 1238,
      "sourceId": "243710",
      "type": "single",
      "stem": "在直接编设备文字符号中，第一号小空气开关用（）表示。",
      "images": [],
      "options": [
        "1K",
        "1LP",
        "1n"
      ],
      "answer": 0,
      "explanation": "在直接编设备文字符号里，小空气开关常用K表示，第一号则加序号1，所以第一号小空气开关用1K表示。",
      "orig_cat": "电器与设备",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "在直接编设备",
        "第一号小空气"
      ]
    },
    {
      "id": 1377,
      "sourceId": "288707",
      "type": "single",
      "stem": "变电所通常按其（）来分类，如500kV变电所，220kV变电所等。",
      "images": [],
      "options": [
        "最低一级电压",
        "最高一级电压",
        "中间电压"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "500kV",
        "220kV"
      ]
    },
    {
      "id": 1422,
      "sourceId": "288752",
      "type": "single",
      "stem": "在闭合电路中，当电源电动势大小和内阻大小一定时，若电路中的电流变大，则电源端电压的数值（）。",
      "images": [],
      "options": [
        "变大",
        "变小",
        "不变"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "在闭合电路中",
        "当电源电动势"
      ]
    },
    {
      "id": 1432,
      "sourceId": "288762",
      "type": "single",
      "stem": "在阻抗三角形中，电抗X的大小等于（）。",
      "images": [],
      "options": [
        "XL+XC",
        "XC-XL",
        "XL-XC"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工与测量基础",
      "trap_tags": [],
      "highlight_terms": [
        "在阻抗三角形",
        "的大小等于"
      ]
    },
    {
      "id": 170,
      "sourceId": "242642",
      "type": "judge",
      "stem": "测量电压时，电压表应与被测电路并联。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电压表内阻极大，并联接入不影响电路，能准确测被测电路两端电势差，故测量电压时应并联。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "电压表应与被",
        "测量电压时"
      ]
    },
    {
      "id": 311,
      "sourceId": "242783",
      "type": "judge",
      "stem": "电动势的正方向规定为从低电位指向高电位，测量时电压表应正极接电源负极、而电压表负极接电源的正极。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "测量时电压表应正极接电源正极、负极接电源负极，与题干说法相反，故答案为错。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "电动势的正方",
        "向规定为从低"
      ]
    },
    {
      "id": 312,
      "sourceId": "242784",
      "type": "judge",
      "stem": "电度表是专门用来测量设备功率的装置。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电度表是测量电能的装置，通过记录一段时间用电总量来计量，并非专门测量设备功率，功率测量有其他仪器。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "电度表是专门",
        "用来测量设备"
      ]
    },
    {
      "id": 361,
      "sourceId": "242833",
      "type": "judge",
      "stem": "电流表的量程应等于被测电路中实际电流的数值。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电流表量程应略大于被测电路实际电流值，若等于实际电流可能损坏电流表，所以该说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "电流表的量程",
        "应等于被测电"
      ]
    },
    {
      "id": 362,
      "sourceId": "242834",
      "type": "judge",
      "stem": "电流表的内阻越小越好。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "内阻小，电流表分压小，对电路电流影响小，能更准确测量电流，所以电流表内阻越小越好。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "电流表的内阻",
        "越小越好"
      ]
    },
    {
      "id": 365,
      "sourceId": "242837",
      "type": "judge",
      "stem": "电流的大小用电流表来测量，测量时将其并联在电路中。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电流表应串联在电路中测量电流，若并联会因电阻小致短路，所以“测量时将其并联在电路中”说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "电流的大小用",
        "电流表来测量"
      ]
    },
    {
      "id": 415,
      "sourceId": "242887",
      "type": "judge",
      "stem": "电压表内阻越大越好。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电压表内阻大，分流小，测量时对被测电路影响小，能更准确测量电压，所以电压表内阻越大越好。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "电压表内阻越",
        "大越好"
      ]
    },
    {
      "id": 416,
      "sourceId": "242888",
      "type": "judge",
      "stem": "电压表在测量时，量程要大于等于被测线路电压。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "若量程小于被测线路电压，电压表可能超量程损坏，量程大于等于才能正常安全测量。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "电压表在测量",
        "量程要大于等"
      ]
    },
    {
      "id": 417,
      "sourceId": "242889",
      "type": "judge",
      "stem": "电压的大小用电压表来测量，测量时将其串联在电路中。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电压表应并联在电路中测电压，若串联会因内阻大使电路近乎断路，无法正常测电压，故该说法错。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "电压的大小用",
        "电压表来测量"
      ]
    },
    {
      "id": 644,
      "sourceId": "243116",
      "type": "judge",
      "stem": "交流电流表和电压表测量所测得的值都是有效值。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "交流电流表和电压表内部构造基于有效值设计，测量时能将交变电流、电压转换显示为有效值。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "交流电流表和",
        "电压表测量所"
      ]
    },
    {
      "id": 648,
      "sourceId": "243120",
      "type": "judge",
      "stem": "交流钳形电流表可测量交直流电流。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "交流钳形电流表利用电磁感应测电流，只能感应交变磁场，故只能测交流电流，不能测直流电流。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "交流钳形电流",
        "表可测量交直"
      ]
    },
    {
      "id": 724,
      "sourceId": "243196",
      "type": "judge",
      "stem": "某一段时间内负载消耗的电能可以用电度表来测量。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电度表是专门用于测量一段时间内负载消耗电能的仪表，能准确记录电能使用量，故说法正确。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 758,
      "sourceId": "243230",
      "type": "judge",
      "stem": "钳形电流表可做成既能测交流电流，也能测量直流电流。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "钳形电流表有电磁感应和霍尔效应两种原理，前者测交流，后者可测直流，故能测交、直流电流。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "钳形电流表可",
        "做成既能测交"
      ]
    },
    {
      "id": 846,
      "sourceId": "243318",
      "type": "judge",
      "stem": "使用万用表测量电阻，每换一次欧姆档都要进行欧姆调零。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "不同欧姆档内部等效电阻不同，导致通过表头电流改变，为使测量准确，每换档都需欧姆调零。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "使用万用表测",
        "每换一次欧姆"
      ]
    },
    {
      "id": 866,
      "sourceId": "243338",
      "type": "judge",
      "stem": "所有的电桥均是测量直流电阻的。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电桥有多种类型，除测量直流电阻的，还有测量交流阻抗等参数的，并非都用于测直流电阻。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "所有的电桥均",
        "是测量直流电"
      ]
    },
    {
      "id": 889,
      "sourceId": "243361",
      "type": "judge",
      "stem": "万用表测量电压时是通过改变并联附加电阻的阻值来改变测量不同电压的量程。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "万用表测电压是通过改变串联附加电阻阻值来改变量程，并非并联，所以该说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "不同"
      ]
    },
    {
      "id": 895,
      "sourceId": "243367",
      "type": "judge",
      "stem": "万用表在测量电阻时，指针指在刻度盘中间最准确。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "万用表电阻刻度不均匀，中间刻度较稀疏，读数误差小，指针指在中间能让测量值更接近真实值，故最准确。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "万用表在测量",
        "指针指在刻度"
      ]
    },
    {
      "id": 1089,
      "sourceId": "243561",
      "type": "judge",
      "stem": "用钳表测量电动机空转电流时，应当用小电流档一次测量。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "测量电动机空转电流，应先选大电流档粗测，再据情况换小电流档精确测量，而非直接用小电流档一次测。",
      "orig_cat": "电工基础",
      "b1_chapter": "电机与照明",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "用钳表测量电",
        "动机空转电流"
      ]
    },
    {
      "id": 1091,
      "sourceId": "243563",
      "type": "judge",
      "stem": "用钳形电流表测量电动机空转电流时，不需要档位变换可直接进行测量。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "不同电动机空转电流大小有差异，直接测可能超量程损坏仪表，测量前需合理选档，不能直接测。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "用钳形电流表",
        "测量电动机空"
      ]
    },
    {
      "id": 1154,
      "sourceId": "243626",
      "type": "judge",
      "stem": "在单相电度表前允许安装开关，以方便用户维护电度表。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电度表属供电计量设备，表前开关应由供电部门控制，用户私自装开关易引发窃电等问题，故不允许。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "在单相电度表",
        "前允许安装开"
      ]
    },
    {
      "id": 1283,
      "sourceId": "243755",
      "type": "judge",
      "stem": "直流电压表的\"＋\"端接电路的高电位点，\"－\"端接电路的低电位点。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "直流电压表测电压需使电流从“＋”进“－”出，将“＋”接高电位、“－”接低电位可保证正确测量电压值。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "直流电压表的",
        "端接电路的高"
      ]
    },
    {
      "id": 1362,
      "sourceId": "288692",
      "type": "judge",
      "stem": "电路中电流大小可以用电流表进行测量，测量时是将电流表并联在电路中。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 8,
      "sourceId": "242480",
      "type": "single",
      "stem": "（）仪表由固定的永久磁铁，可转动的线圈及转轴、游丝、指针、机械调零机构等组成。",
      "images": [],
      "options": [
        "磁电式",
        "电磁式",
        "感应式"
      ],
      "answer": 0,
      "explanation": "磁电式仪表利用永久磁铁产生磁场，配合可转动线圈等部件工作，与题干描述部件相符。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "仪表由固定的",
        "可转动的线圈"
      ]
    },
    {
      "id": 169,
      "sourceId": "242641",
      "type": "single",
      "stem": "测量电路中电流时，电流表应（）在该电路中。",
      "images": [],
      "options": [
        "串联",
        "并联",
        "混联"
      ],
      "answer": 0,
      "explanation": "串联电路电流处处相等，将电流表串联可测通过该部分电路电流，并联会短路损坏电表。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "测量电路中电",
        "在该电路中"
      ]
    },
    {
      "id": 242,
      "sourceId": "242714",
      "type": "single",
      "stem": "当测量未知电流时，应该先使用（）量程的电流表试测。",
      "images": [],
      "options": [
        "中间",
        "较小",
        "较大"
      ],
      "answer": 2,
      "explanation": "先选大量程试测，若电流小再换小量程，可避免因电流过大损坏电流表，保障测量安全与仪表完好。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "先"
      ]
    },
    {
      "id": 393,
      "sourceId": "242865",
      "type": "single",
      "stem": "电能表是测量（）用的仪器。",
      "images": [],
      "options": [
        "电流",
        "电压",
        "电能"
      ],
      "answer": 2,
      "explanation": "电能表是专门设计用于测量消耗电能的仪器，电流由电流表测，电压由电压表测，故测电能选它。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "电能表是测量",
        "用的仪器"
      ]
    },
    {
      "id": 757,
      "sourceId": "243229",
      "type": "single",
      "stem": "钳形电流表测量电流时，可以在（）电路的情况下进行。",
      "images": [],
      "options": [
        "断开",
        "短接",
        "不断开"
      ],
      "answer": 2,
      "explanation": "钳形电流表利用电磁感应原理，无需断开电路，将被测导线放入钳口，就能测电流，不断开电路操作方便且不影响电路正常运行。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 890,
      "sourceId": "243362",
      "type": "single",
      "stem": "万用表电压量程2.5V是当指针指在（）位置时电压值为2.5V。",
      "images": [],
      "options": [
        "1/2量程",
        "满量程",
        "2/3量程"
      ],
      "answer": 1,
      "explanation": "万用表量程指满刻度对应测量值，2.5V量程即指针到满量程处代表测量的电压值为2.5V。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "2.5V"
      ]
    },
    {
      "id": 891,
      "sourceId": "243363",
      "type": "single",
      "stem": "万用表实质是一个带有整流器的（）仪表。",
      "images": [],
      "options": [
        "磁电式",
        "电磁式",
        "电动式"
      ],
      "answer": 0,
      "explanation": "磁电式仪表灵敏度高、测量准确，万用表需将交流转直流测量，带整流器的磁电式仪表能满足此要求。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "万用表实质是",
        "一个带有整流"
      ]
    },
    {
      "id": 894,
      "sourceId": "243366",
      "type": "single",
      "stem": "万用表由表头、（）及转换开关三个主要部分组成。",
      "images": [],
      "options": [
        "测量电路",
        "线圈",
        "指针"
      ],
      "answer": 0,
      "explanation": "万用表表头需与测量电路配合测不同电量，转换开关切换功能，线圈、指针非主要构成，故主要部分含测量电路。",
      "orig_cat": "电器与设备",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "万用表由表头",
        "及转换开关三"
      ]
    },
    {
      "id": 978,
      "sourceId": "243450",
      "type": "single",
      "stem": "选择电压表时，其内阻（）被测负载的电阻为好。",
      "images": [],
      "options": [
        "远小于",
        "远大于",
        "等于"
      ],
      "answer": 1,
      "explanation": "电压表并联测电压，内阻远大于被测负载电阻时，分流极小，对电路影响小，能较准确测电压。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "选择电压表时",
        "被测负载的电"
      ]
    },
    {
      "id": 1098,
      "sourceId": "243570",
      "type": "single",
      "stem": "用万用表测量电阻时，黑表笔接表内电源的（）。",
      "images": [],
      "options": [
        "两极",
        "负极",
        "正极"
      ],
      "answer": 2,
      "explanation": "万用表测电阻时，内部电源与表头构成回路，黑表笔连接表内电源正极，以实现正确测量。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "用万用表测量",
        "黑表笔接表内"
      ]
    },
    {
      "id": 1291,
      "sourceId": "243763",
      "type": "single",
      "stem": "指针式万用表测量电阻时标度尺最右侧是（）。",
      "images": [],
      "options": [
        "∞",
        "0",
        "不确定"
      ],
      "answer": 1,
      "explanation": "指针式万用表测电阻时，标度尺右侧对应表笔短接情况，此时电阻为0，故标度尺最右侧是0。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电工仪表",
      "trap_tags": [],
      "highlight_terms": [
        "指针式万用表",
        "测量电阻时标"
      ]
    },
    {
      "id": 109,
      "sourceId": "242581",
      "type": "judge",
      "stem": "变电所中，信号设备所使用的电源为操作电源。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "变电所信号设备需可靠供电，操作电源能提供稳定电能，满足其工作要求，所以信号设备用操作电源。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "信号设备所使",
        "用的电源为操"
      ]
    },
    {
      "id": 110,
      "sourceId": "242582",
      "type": "judge",
      "stem": "变电所中的操作电源不允许出现短时中断。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "变电所操作电源用于控制、保护等设备，短时中断会致设备异常，影响系统稳定，甚至引发事故，故不允许。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "倒闸操作",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不允许"
      ]
    },
    {
      "id": 161,
      "sourceId": "242633",
      "type": "judge",
      "stem": "采用硅整流加储能电容作为直流操作电源的变电所，维护不当容易引发事故，还是需要对这一系统进行严密监视。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "硅整流加储能电容作直流操作电源的变电所，维护不当易出事故，严密监视可及时发现问题，避免事故扩大。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "采用硅整流加",
        "储能电容作为"
      ]
    },
    {
      "id": 304,
      "sourceId": "242776",
      "type": "judge",
      "stem": "低压电气设备停电检修时，检修人员走错位置，误入带电间隔及过分接近带电部分，可能导致触电事故。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "低压电气设备检修时，人员走错位置、误入带电间隔或过分接近带电部分，身体易接触带电体，会引发触电事故。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "触电"
      ]
    },
    {
      "id": 163,
      "sourceId": "242635",
      "type": "single",
      "stem": "操作电源在变电所中是一个（）电源。",
      "images": [],
      "options": [
        "独立",
        "应急",
        "非独立"
      ],
      "answer": 0,
      "explanation": "操作电源为变电所控制、保护等设备供电，不受主电源影响，能独立工作，所以是独立电源。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "操作电源在变",
        "电所中是一个"
      ]
    },
    {
      "id": 476,
      "sourceId": "242948",
      "type": "single",
      "stem": "对于接线方式较为简单的小容量变电所，操作电源常常采用（）。",
      "images": [],
      "options": [
        "直流操作电源",
        "交流操作电源",
        "逆变操作电源"
      ],
      "answer": 1,
      "explanation": "小容量变电所接线简单，交流操作电源结构简易、成本低，能满足其需求，故常采用。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "对于接线方式",
        "较为简单的小"
      ]
    },
    {
      "id": 935,
      "sourceId": "243407",
      "type": "single",
      "stem": "现在变电所用的操作电源一般以（）为主。",
      "images": [],
      "options": [
        "交流操作电源",
        "镉镍蓄电池",
        "铅酸蓄电池"
      ],
      "answer": 1,
      "explanation": "镉镍蓄电池寿命长、维护简单、可靠性高，能适应复杂环境与工况，更契合变电所操作电源需求。",
      "orig_cat": "其他",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "倒闸操作",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 168,
      "sourceId": "242640",
      "type": "judge",
      "stem": "测量电机的对地绝缘电阻和相间绝缘电阻，常使用兆欧表。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "兆欧表能测量电气设备绝缘电阻，电机对地和相间绝缘电阻测量属于其应用范畴，所以用它测量合理。",
      "orig_cat": "电工基础",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "绝缘电阻",
      "trap_tags": [],
      "highlight_terms": [
        "绝缘电阻"
      ]
    },
    {
      "id": 709,
      "sourceId": "243181",
      "type": "judge",
      "stem": "良好的摇表，在摇表两连接线(L、E)短接时，摇动手柄，指针应在\"0\"处。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "摇表两连接线短接时，相当于被测电阻为零，摇动手柄指针指示“0”是其正常工作特性。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "绝缘电阻",
      "trap_tags": [],
      "highlight_terms": [
        "在摇表两连接",
        "良好的摇表"
      ]
    },
    {
      "id": 848,
      "sourceId": "243320",
      "type": "judge",
      "stem": "使用兆欧表测量前不必切断被测设备的电源。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "测量前必须切断被测设备电源，否则可能损坏兆欧表，还会危及人员安全，所以“不必切断”说法错误。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "绝缘电阻",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不必"
      ]
    },
    {
      "id": 986,
      "sourceId": "243458",
      "type": "judge",
      "stem": "摇表可以直接对被测设备进行绝缘测量。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "摇表不能直接测量，需先确保设备停电、放电，检查摇表正常，测量时注意接线和转速等规范。",
      "orig_cat": "仪表与测量",
      "b1_chapter": "仪表与测量",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "绝缘电阻",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 987,
      "sourceId": "243459",
      "type": "judge",
      "stem": "摇表摇动后产生的电压，L端为负极，E端为正极。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "摇表工作时，内部发电机原理使L端电势低于E端，所以L端为负极，E端为正极，此说法正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "绝缘电阻",
      "trap_tags": [],
      "highlight_terms": [
        "后"
      ]
    },
    {
      "id": 167,
      "sourceId": "242639",
      "type": "single",
      "stem": "测量电动机线圈对地的绝缘电阻时，摇表的L、E两个接线柱应（）。",
      "images": [],
      "options": [
        "E接在电动机出线的端子，L接电动机的外壳",
        "L接在电动机出线的端子，E接电动机的外壳",
        "随便接，没有规定"
      ],
      "answer": 1,
      "explanation": "摇表L接被测导体，E接接地端。测电动机线圈对地绝缘，线圈是被测导体接L，外壳接地接E。",
      "orig_cat": "电工基础",
      "b1_chapter": "电机与照明",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "绝缘电阻",
      "trap_tags": [],
      "highlight_terms": [
        "绝缘电阻"
      ]
    },
    {
      "id": 1099,
      "sourceId": "243571",
      "type": "single",
      "stem": "用摇表测量电阻的单位是（）。",
      "images": [],
      "options": [
        "欧姆",
        "千欧",
        "兆欧"
      ],
      "answer": 2,
      "explanation": "摇表主要用于测电气设备绝缘电阻，其阻值大，常用兆欧作单位，能更方便表示测量结果。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "绝缘电阻",
      "trap_tags": [],
      "highlight_terms": [
        "用摇表测量电",
        "阻的单位是"
      ]
    },
    {
      "id": 35,
      "sourceId": "242507",
      "type": "judge",
      "stem": "Ⅱ类手持电动工具比Ⅰ类工具安全可靠。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "Ⅱ类手持电动工具具有双重绝缘或加强绝缘，无需接地接零，相比依赖接地接零的Ⅰ类工具，安全可靠。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [],
      "highlight_terms": [
        "类手持电动工",
        "类工具安全可"
      ]
    },
    {
      "id": 858,
      "sourceId": "243330",
      "type": "judge",
      "stem": "手持电动工具有两种分类方式，即按工作电压分类和按防潮程度分类。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "手持电动工具分类方式是按触电保护方式，并非按工作电压和防潮程度分类，所以说法错误。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "手持电动工具",
        "有两种分类方"
      ]
    },
    {
      "id": 1058,
      "sourceId": "243530",
      "type": "judge",
      "stem": "移动电气设备可以参考手持电动工具的有关要求进行使用。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "移动电气设备与手持电动工具有相似安全使用要点，参考其要求能保障操作规范和人员设备安全。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 36,
      "sourceId": "242508",
      "type": "single",
      "stem": "Ⅱ类手持电动工具是带有（）绝缘的设备。",
      "images": [],
      "options": [
        "基本",
        "防护",
        "双重"
      ],
      "answer": 2,
      "explanation": "Ⅱ类手持电动工具靠双重绝缘防护触电，有基本绝缘和附加绝缘，所以是带有双重绝缘的设备。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [],
      "highlight_terms": [
        "类手持电动工",
        "绝缘的设备"
      ]
    },
    {
      "id": 1147,
      "sourceId": "243619",
      "type": "single",
      "stem": "在潮湿场所或金属构架上选用电动工具，以下说法正确的是（）。",
      "images": [],
      "options": [
        "必须使用Ⅱ类或Ⅲ类电动工具，如使用Ⅰ类电动工具必须装动作电流不大于30mA，动作时间不大于0.1s的漏电开关",
        "仅使用Ⅱ类电动工具",
        "仅使用Ⅲ类电动工具"
      ],
      "answer": 0,
      "explanation": "潮湿或金属构架场所，Ⅱ类、Ⅲ类工具绝缘好可直接用，Ⅰ类需装动作电流30mA、时间0.1s漏电开关保障安全。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "正确"
      ]
    },
    {
      "id": 975,
      "sourceId": "243447",
      "type": "judge",
      "stem": "蓄电池的充电放电过程，可以重复循环，所以蓄电池又称为二次电池。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "蓄电池充电放电可循环进行，能多次使用，基于此特性，它被定义为二次电池，故表述正确。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 566,
      "sourceId": "243038",
      "type": "single",
      "stem": "镉镍蓄电池的缺点是（）。",
      "images": [],
      "options": [
        "价格昂贵",
        "放电电压平稳",
        "体积小"
      ],
      "answer": 0,
      "explanation": "镉镍蓄电池因制造工艺及材料成本等因素，价格较贵，而放电平稳、体积小是其优点，故缺点是价格昂贵。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "镉镍蓄电池的",
        "缺点是"
      ]
    },
    {
      "id": 1203,
      "sourceId": "243675",
      "type": "single",
      "stem": "在两块异号电荷的雷云之间，当（）达到一定值时，便发生云层之间放电。",
      "images": [],
      "options": [
        "电压",
        "电场强度",
        "电流"
      ],
      "answer": 1,
      "explanation": "云层间电场强度达一定值，会使空气被击穿电离成导体，形成导电通道，进而发生云层间放电。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "在两块异号电",
        "荷的雷云之间"
      ]
    },
    {
      "id": 908,
      "sourceId": "243380",
      "type": "judge",
      "stem": "为了防止电气火花，电弧等引燃爆炸物，应选用防爆电气级别和温度组别与环境相适应的防爆电气设备。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "选用与环境适配的防爆电气设备，可有效避免电气火花、电弧产生，从而防止引燃爆炸物，保障安全。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [],
      "highlight_terms": [
        "防爆"
      ]
    },
    {
      "id": 211,
      "sourceId": "242683",
      "type": "single",
      "stem": "带“回”字符号标志的手持电动工具是（）工具。",
      "images": [],
      "options": [
        "Ⅰ类",
        "Ⅱ类",
        "Ⅲ类"
      ],
      "answer": 1,
      "explanation": "Ⅱ类手持电动工具采用双重绝缘或加强绝缘，标志有带“回”字符号，能增强安全防护。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [],
      "highlight_terms": [
        "字符号标志的",
        "手持电动工具"
      ]
    },
    {
      "id": 400,
      "sourceId": "242872",
      "type": "single",
      "stem": "电气火灾的引发是由于危险温度的存在，危险温度的引发主要是由于（）。",
      "images": [],
      "options": [
        "设备负载轻",
        "电流大于设备额定值",
        "电压波动大"
      ],
      "answer": 1,
      "explanation": "电流大于设备额定值会使设备发热，热量积聚产生危险温度，易引发电气火灾，而负载轻、电压波动大一般不会直接导致。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电气灭火",
      "trap_tags": [],
      "highlight_terms": [
        "电气火灾的引",
        "发是由于危险"
      ]
    },
    {
      "id": 1236,
      "sourceId": "243708",
      "type": "single",
      "stem": "在运行中，（）和电火花或电弧等都是电气火灾的直接原因。",
      "images": [],
      "options": [
        "电流的热量",
        "电压高低",
        "环境温度"
      ],
      "answer": 0,
      "explanation": "电流通过导体产生热量，热量积聚使温度升高，达到可燃物燃点就引发火灾，故电流热量是电气火灾直接原因。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "电气灭火",
      "trap_tags": [],
      "highlight_terms": [
        "和电火花或电",
        "弧等都是电气"
      ]
    },
    {
      "id": 270,
      "sourceId": "242742",
      "type": "judge",
      "stem": "当人体触及漏电设备的外壳，加于人手与脚之间的电位差称为接触电压。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "接触电压指人体触及漏电设备外壳时，加于人手与脚间电位差，此表述符合接触电压定义，所以说法正确。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "触电与急救",
      "trap_tags": [],
      "highlight_terms": [
        "接触电压"
      ]
    },
    {
      "id": 774,
      "sourceId": "243246",
      "type": "single",
      "stem": "人体同时接触带电设备或线路中的两相导体时，电流从一相通过人体流入另一相，这种触电现象称为（）触电。",
      "images": [],
      "options": [
        "单相",
        "两相",
        "感应电"
      ],
      "answer": 1,
      "explanation": "人体同时接触两相导体，电流从一相经人体流入另一相，此触电现象符合两相触电特征。",
      "orig_cat": "电工基础",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "触电与急救",
      "trap_tags": [],
      "highlight_terms": [
        "触电",
        "同时"
      ]
    },
    {
      "id": 805,
      "sourceId": "243277",
      "type": "judge",
      "stem": "闪变是指非周期性电压急剧波动引起灯光闪烁，光通量急剧波动而造成人眼视觉不舒适的现象。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "闪变是周期性电压急剧波动使灯光闪烁、光通量波动致视觉不舒适，题干说非周期性，表述错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "闪变是指非周",
        "期性电压急剧"
      ]
    },
    {
      "id": 956,
      "sourceId": "243428",
      "type": "single",
      "stem": "箱式变电站的缺点之一是（）。",
      "images": [],
      "options": [
        "体积小",
        "出线回路数少",
        "现场施工周期长"
      ],
      "answer": 1,
      "explanation": "箱式变电站因结构紧凑，内部空间有限，限制了电气设备布置，导致出线回路数少，而体积小是优点，施工周期短。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [],
      "highlight_terms": [
        "箱式变电站的",
        "缺点之一是"
      ]
    },
    {
      "id": 934,
      "sourceId": "243406",
      "type": "judge",
      "stem": "县级以上各级人民政府及其有关部门对报告重大事故隐患或者举报安全生产违法行为的有功人员，给予奖励。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《安全生产法》规定，县级以上政府及有关部门对报告隐患或举报违法有功人员应给予奖励，这利于安全生产监管。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [],
      "highlight_terms": [
        "事故隐患",
        "重大事故隐患"
      ]
    },
    {
      "id": 82,
      "sourceId": "242554",
      "type": "single",
      "stem": "按照电气安全用具使用要求，安全用具的技术性能必须符合规定，选用安全用具必须符合（）规定。",
      "images": [],
      "options": [
        "工作电压",
        "线电压",
        "相电压"
      ],
      "answer": 0,
      "explanation": "安全用具需适应电气工作环境，工作电压涵盖不同情况，能全面反映实际使用要求，故按工作电压规定选用。",
      "orig_cat": "其他",
      "b1_chapter": "安全用具与防护",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "安全用具",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "必须"
      ]
    },
    {
      "id": 772,
      "sourceId": "243244",
      "type": "judge",
      "stem": "人体过分接近带电体，其间距小于放电距离时，会直接产生强烈的电弧对人放电，造成大面积烧伤而死亡。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "人体距带电体小于放电距离，会引发强烈电弧放电，电弧高温可致大面积烧伤，严重时致人死亡。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "安全距离",
      "trap_tags": [],
      "highlight_terms": [
        "人体过分接近",
        "其间距小于放"
      ]
    },
    {
      "id": 1260,
      "sourceId": "243732",
      "type": "judge",
      "stem": "展开图中体现交流电压回路。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "展开图是电力系统二次回路图纸表达形式，可清晰呈现各电气量关系，能体现交流电压回路。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "看图识隐患",
      "trap_tags": [],
      "highlight_terms": [
        "展开图中体现",
        "交流电压回路"
      ]
    },
    {
      "id": 532,
      "sourceId": "243004",
      "type": "judge",
      "stem": "高压电动机的过负荷保护根据需要可动作于跳闸或作用于信号。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "高压电动机过负荷时，根据实际运行需求和保护策略，过负荷保护可选择动作于跳闸切断电源或仅发出信号。",
      "orig_cat": "电器与设备",
      "b1_chapter": "电机与照明",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "继电保护",
      "trap_tags": [],
      "highlight_terms": [
        "高压电动机的",
        "过负荷保护根"
      ]
    },
    {
      "id": 338,
      "sourceId": "242810",
      "type": "single",
      "stem": "电力网中，当电感原件与电容原件串联且感抗等于容抗时，就会发生（）谐振现场。",
      "images": [],
      "options": [
        "电流",
        "铁磁",
        "电压"
      ],
      "answer": 2,
      "explanation": "电感与电容串联且感抗等于容抗时，总阻抗最小，电压大多降在电抗元件上，出现电压谐振现象。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "equipment",
      "subgroup": "电工基础·仪表与电机",
      "cluster_key": "过电压与谐振",
      "trap_tags": [],
      "highlight_terms": [
        "当电感原件与",
        "电容原件串联"
      ]
    },
    {
      "id": 1,
      "sourceId": "242473",
      "type": "judge",
      "stem": "两票三制是从长期的生产运行中总结出来的安全工作制度，是防止电气事故的有效技术措施。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "两票三制是安全工作制度，但不只是防止电气事故，还用于保障电力生产各环节安全，并非仅为电气事故。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "两票三制"
      ]
    },
    {
      "id": 166,
      "sourceId": "242638",
      "type": "judge",
      "stem": "操作票中，一项操作任务需要书写多页时，须注明转接页号，且页号相连。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "操作票书写多页时注明转接页号且页号相连，可保证操作票完整性和连贯性，便于准确记录与查阅操作任务内容。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [],
      "highlight_terms": [
        "操作票"
      ]
    },
    {
      "id": 294,
      "sourceId": "242766",
      "type": "judge",
      "stem": "倒闸操作票操作完毕后，操作人应向发令人报告操作任务的执行时间和执行情况。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "倒闸操作票操作完毕，应是监护人向发令人报告操作任务的执行时间和执行情况，而非操作人。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "操作票",
        "倒闸操作",
        "后"
      ]
    },
    {
      "id": 297,
      "sourceId": "242769",
      "type": "judge",
      "stem": "倒闸操作要有正确的调度命令和合格的操作票。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "倒闸操作需严谨规范，正确调度命令明确任务，合格操作票保障步骤无误，能确保操作安全，故说法正确。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [],
      "highlight_terms": [
        "操作票",
        "倒闸操作",
        "正确"
      ]
    },
    {
      "id": 299,
      "sourceId": "242771",
      "type": "judge",
      "stem": "倒闸操作中发生疑问时，根据设备实际状况可更改操作票，但不准随意解除闭锁装置。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "倒闸操作中发生疑问，不得擅自更改操作票，应立即停止操作并向发令人报告，随意改票易引发事故。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "操作票",
        "倒闸操作",
        "闭锁",
        "不准",
        "随意"
      ]
    },
    {
      "id": 571,
      "sourceId": "243043",
      "type": "judge",
      "stem": "工作负责人为了工作方便，在同一时间内可以写两张操作票。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "操作票需保证操作准确性与安全性，同一时间写两张易分散精力、引发误操作，不允许这样做。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "操作票",
        "同一",
        "可以"
      ]
    },
    {
      "id": 572,
      "sourceId": "243044",
      "type": "judge",
      "stem": "工作负责人应负责审查工作票所列安全措施是否正确完善，是否符合现场条件，并负责落实施工现场的安全措施。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "工作负责人负责检查安全措施落实情况，审查安全措施是否正确完善等是工作票签发人职责，并非工作负责人。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "工作票",
        "正确"
      ]
    },
    {
      "id": 578,
      "sourceId": "243050",
      "type": "judge",
      "stem": "工作票是准许在电气设备或线路上工作的书面安全要求之一。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "工作票明确工作内容、安全措施等，是准许在电气设备或线路工作的书面安全要求，所以表述正确。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [],
      "highlight_terms": [
        "工作票"
      ]
    },
    {
      "id": 579,
      "sourceId": "243051",
      "type": "judge",
      "stem": "工作票是准许在电气设备上工作的书面命令，是执行保证安全技术措施的书面依据，一般有三种格式。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "工作票一般有两种格式，即电气第一种工作票和电气第二种工作票，并非三种，所以表述错误。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "工作票",
        "一般"
      ]
    },
    {
      "id": 581,
      "sourceId": "243053",
      "type": "judge",
      "stem": "工作许可人应将工作票的编号、工作任务、许可及终结时间记入登记簿。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "工作许可人负责工作许可相关事宜，将工作票编号、任务、许可及终结时间记入登记簿，可规范管理、便于查询追溯。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [],
      "highlight_terms": [
        "工作票"
      ]
    },
    {
      "id": 582,
      "sourceId": "243054",
      "type": "judge",
      "stem": "工作许可制度是指在电气设备上进行任何电气作业，都必须填写工作票，并根据工作票布置安全措施和办理开工，终结等手续。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "工作许可制度核心就是电气作业须填工作票，按其布置安全措施、办理开工与终结手续，这保障作业安全，所以该表述正确。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "工作票",
        "必须"
      ]
    },
    {
      "id": 686,
      "sourceId": "243158",
      "type": "judge",
      "stem": "拉合断路器(开关)的单一操作可以不用操作票。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "拉合断路器单一操作简单、风险低，按规定可不用操作票，以提高操作效率并适应实际需求。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [],
      "highlight_terms": [
        "断路器",
        "操作票",
        "可以"
      ]
    },
    {
      "id": 851,
      "sourceId": "243323",
      "type": "judge",
      "stem": "事故应急处理可以不用操作票。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "事故应急处理争分夺秒，需快速行动控制局面，按规定可不使用操作票，以保障应急处置及时性。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [],
      "highlight_terms": [
        "操作票",
        "可以"
      ]
    },
    {
      "id": 879,
      "sourceId": "243351",
      "type": "judge",
      "stem": "同一变电站的操作票应事先连续编号，操作票按编号顺序使用。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "同一变电站操作票事先连续编号并按顺序使用，可规范操作流程、便于管理与追溯，保障操作准确有序。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [],
      "highlight_terms": [
        "操作票",
        "先",
        "同一"
      ]
    },
    {
      "id": 1006,
      "sourceId": "243478",
      "type": "judge",
      "stem": "一张工作票中，工作票签发人、工作负责人和工作许可人三者不得互相兼任。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "工作票签发人、负责人和许可人职责不同，互相兼任易致安全管理混乱，为保安全三者不得兼任。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "工作票",
        "不得"
      ]
    },
    {
      "id": 1281,
      "sourceId": "243753",
      "type": "judge",
      "stem": "执行工作票制度有如下方式:填用操作票及执行口头或电话命令。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "执行工作票制度方式有填用工作票、执行口头或电话命令，而非填用操作票，题干表述错误。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "工作票",
        "操作票"
      ]
    },
    {
      "id": 1314,
      "sourceId": "243786",
      "type": "judge",
      "stem": "作废的操作票，应注明“作废”字样。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "为规范操作票管理，明确其状态，作废操作票注明“作废”字样，可避免误用，保证操作安全有序。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [],
      "highlight_terms": [
        "操作票"
      ]
    },
    {
      "id": 5,
      "sourceId": "242477",
      "type": "single",
      "stem": "（）是保证电气作业安全的技术措施之一。",
      "images": [],
      "options": [
        "工作票制度",
        "验电",
        "工作许可制度"
      ],
      "answer": 1,
      "explanation": "工作票与工作许可制度属组织措施。验电可确认设备是否带电，能避免触电，是保证电气作业安全技术措施。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [],
      "highlight_terms": [
        "是保证电气作",
        "业安全的技术"
      ]
    },
    {
      "id": 92,
      "sourceId": "242564",
      "type": "single",
      "stem": "保证变配电所安全运行的\"两票三制\"，的二票是指执行（）、操作票。",
      "images": [],
      "options": [
        "工作票",
        "业务传票",
        "工作记录票"
      ],
      "answer": 0,
      "explanation": "“两票三制”中两票指工作票和操作票，工作票用于准许电气设备上工作，是保证安全的组织措施。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [],
      "highlight_terms": [
        "两票三制",
        "操作票"
      ]
    },
    {
      "id": 164,
      "sourceId": "242636",
      "type": "single",
      "stem": "操作票上要用正规的调度术语，设备要写双重名称（）。",
      "images": [],
      "options": [
        "设备编号，设备型号",
        "设备名称、设备型号",
        "设备编号、设备名称"
      ],
      "answer": 2,
      "explanation": "操作票要求用正规调度术语，设备双重名称指设备编号与设备名称，可准确识别设备，保障操作安全。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [],
      "highlight_terms": [
        "操作票"
      ]
    },
    {
      "id": 165,
      "sourceId": "242637",
      "type": "single",
      "stem": "操作票填写要严格按倒闸操作原则，根据（）和运行方式及操作任务和操作中的要求进行，操作步骤要绝对正确，不能遗漏。",
      "images": [],
      "options": [
        "电气主接线",
        "接地方式",
        "设备状况"
      ],
      "answer": 0,
      "explanation": "操作票填写需依电气主接线，它决定设备连接关系，结合运行方式等能确定正确操作步骤，避免遗漏。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "操作票",
        "倒闸操作",
        "不能",
        "正确"
      ]
    },
    {
      "id": 402,
      "sourceId": "242874",
      "type": "single",
      "stem": "电气设备检修时，工作票的有效期限以（）为限。",
      "images": [],
      "options": [
        "当天",
        "批准的检修期",
        "工作完成期"
      ],
      "answer": 1,
      "explanation": "工作票有效期限按批准的检修期确定，它规定了检修工作开展时间范围，保障检修有序安全进行。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [],
      "highlight_terms": [
        "工作票"
      ]
    },
    {
      "id": 404,
      "sourceId": "242876",
      "type": "single",
      "stem": "电气设备由事故转为检修时，应（）。",
      "images": [],
      "options": [
        "填写工作票",
        "直接检修",
        "汇报领导后进行检修"
      ],
      "answer": 0,
      "explanation": "电气设备从事故转检修，需规范操作保障安全，填写工作票可明确任务、安全措施等，避免盲目作业。",
      "orig_cat": "其他",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [],
      "highlight_terms": [
        "电气设备由事",
        "故转为检修时"
      ]
    },
    {
      "id": 573,
      "sourceId": "243045",
      "type": "single",
      "stem": "工作过程中，（）和工作许可人任何一方不得擅自变更安全措施。",
      "images": [],
      "options": [
        "工作票签发人",
        "工作负责人",
        "运行值班人员"
      ],
      "answer": 1,
      "explanation": "工作负责人在工作现场直接指挥作业，与工作许可人配合确保安全，擅自变更措施易出事故，所以不能擅自变更。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不得"
      ]
    },
    {
      "id": 576,
      "sourceId": "243048",
      "type": "single",
      "stem": "工作票不能由（）填写。",
      "images": [],
      "options": [
        "工作班成员",
        "工作负责人",
        "工作票签发人"
      ],
      "answer": 0,
      "explanation": "工作班成员主要执行工作任务，对工作整体情况掌握不足，工作票需熟悉工作的负责人或签发人填写。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [],
      "highlight_terms": [
        "工作票",
        "不能"
      ]
    },
    {
      "id": 577,
      "sourceId": "243049",
      "type": "single",
      "stem": "工作票签发人由检修部门熟悉人员技术水平、熟悉设备情况、熟悉《电业安全工作规程》的（）担任。",
      "images": [],
      "options": [
        "技术人员",
        "安全员",
        "工作许可人"
      ],
      "answer": 0,
      "explanation": "工作票签发需专业判断，技术人员熟悉人员技术、设备及规程，能准确评估工作风险，安全员、许可人职责侧重不同，故选技术人员。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [],
      "highlight_terms": [
        "工作票"
      ]
    },
    {
      "id": 580,
      "sourceId": "243052",
      "type": "single",
      "stem": "工作票执行过程中，如需变更工作班成员时，须经过（）同意。",
      "images": [],
      "options": [
        "运行值班人员",
        "工作票签发人",
        "工作负责人"
      ],
      "answer": 2,
      "explanation": "工作负责人全面负责工作班任务与安全，变更成员影响工作安排及安全，所以变更须经其同意。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [],
      "highlight_terms": [
        "工作票"
      ]
    },
    {
      "id": 870,
      "sourceId": "243342",
      "type": "single",
      "stem": "填写工作票时要字体规范，字迹清楚，不得涂改和不得用（）笔填写。",
      "images": [],
      "options": [
        "钢笔",
        "圆珠笔",
        "铅笔"
      ],
      "answer": 2,
      "explanation": "铅笔字迹易模糊、易被擦改，无法保证工作票内容的准确性和严肃性，而钢笔、圆珠笔能清晰留存，所以不用铅笔。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "工作票",
        "不得"
      ]
    },
    {
      "id": 1168,
      "sourceId": "243640",
      "type": "single",
      "stem": "在电气设备上工作，保证安全的组织措施有:工作票制度;工作许可制度;工作监护制度及（）。",
      "images": [],
      "options": [
        "安全保卫制度",
        "工作间断转移和终结制度",
        "操作票制度"
      ],
      "answer": 1,
      "explanation": "电气设备工作保证安全组织措施含工作票、许可、监护制度，还有工作间断转移和终结制度，选B符合规定",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [],
      "highlight_terms": [
        "工作票"
      ]
    },
    {
      "id": 1202,
      "sourceId": "243674",
      "type": "single",
      "stem": "在控制盘、低压配电盘、低压配电箱、低压电源干线上工作应填用（）。",
      "images": [],
      "options": [
        "操作票",
        "第二种工作票",
        "第一种工作票"
      ],
      "answer": 1,
      "explanation": "控制盘等低压设备工作，不停电或简单安全措施可完成，按规定填用第二种工作票，它适用这类非高压不停电作业。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [],
      "highlight_terms": [
        "低压电源干线",
        "上工作应填用"
      ]
    },
    {
      "id": 1222,
      "sourceId": "243694",
      "type": "single",
      "stem": "在同一电气连接部分用同一工作票依次在几个工作地点转移工作时，全部安全措施由（）在开工前一次做完，不需要办理转移手续。",
      "images": [],
      "options": [
        "工作负责人",
        "工作班成员",
        "工作票签发人"
      ],
      "answer": 0,
      "explanation": "工作负责人负责组织实施工作，由其在开工前一次做完全部安全措施，便于统筹安排与现场管理。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [],
      "highlight_terms": [
        "工作票",
        "同一"
      ]
    },
    {
      "id": 1252,
      "sourceId": "243724",
      "type": "single",
      "stem": "在转移工作地点时，（）应向工作人员交代带电范围、安全措施和注意事项。",
      "images": [],
      "options": [
        "工作许可人",
        "工作票签发人",
        "工作负责人"
      ],
      "answer": 2,
      "explanation": "工作负责人全程参与工作，熟悉情况，转移地点时由其向工作人员交代带电范围等内容可确保安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [],
      "highlight_terms": [
        "在转移工作地",
        "应向工作人员"
      ]
    },
    {
      "id": 1280,
      "sourceId": "243752",
      "type": "single",
      "stem": "执行工作票时，如工作未按时完成，应由（）向值班负责人申请办理延期手续。",
      "images": [],
      "options": [
        "工作票签发人",
        "工作许可人",
        "工作负责人"
      ],
      "answer": 2,
      "explanation": "工作负责人是现场工作实际组织者和执行者，最了解工作进度，故未按时完成时由其向值班负责人申请延期。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [],
      "highlight_terms": [
        "工作票"
      ]
    },
    {
      "id": 1416,
      "sourceId": "288746",
      "type": "single",
      "stem": "一式二份的工作票，一份必须经常保存在工作地点，由（）收执，另一份由运行值班人员收执，按班移交。",
      "images": [],
      "options": [
        "工作票签发人",
        "工作许可人",
        "工作负责人"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "工作票与操作票",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "工作票",
        "必须"
      ]
    },
    {
      "id": 11,
      "sourceId": "242483",
      "type": "judge",
      "stem": "“在此工作!”标示牌挂在已停电的断路器和隔离开关上的操作把手上，防止运行人员误合断路器和隔离开关。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "“在此工作！”标示牌应挂在工作地点或检修设备上，“禁止合闸，有人工作！”才挂停电开关操作把手上防误合。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "标示牌与遮栏",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "隔离开关",
        "断路器"
      ]
    },
    {
      "id": 992,
      "sourceId": "243464",
      "type": "judge",
      "stem": "一般防护安全用具有携带型接地线、临时遮栏、绝缘垫、标示牌、警告牌、安全带、防护目镜等。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "携带型接地线是基本安全用具，并非一般防护安全用具，一般防护安全用具不包括它，故说法错误。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "安全用具与防护",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "标示牌与遮栏",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "接地线",
        "安全带",
        "一般"
      ]
    },
    {
      "id": 1190,
      "sourceId": "243662",
      "type": "judge",
      "stem": "在工作地点设置\"止步，高压危险!\"的标示牌。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "“止步，高压危险！”标示牌应设在禁止通行的过道、高压设备围栏等特定处，非所有工作地点都要设。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "标示牌与遮栏",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "在工作地点设",
        "高压危险"
      ]
    },
    {
      "id": 1220,
      "sourceId": "243692",
      "type": "judge",
      "stem": "在室内高压设备上工作，应在工作地点两旁及对面运行设备间隔的遮栏(围栏)上和禁止通行的过道遮栏(围栏)上悬挂\"止步，高压危险!\"的标示牌。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "在室内高压设备工作，为防人员误触危险区域，在指定遮栏挂“止步，高压危险！”标示牌，符合安全要求。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "标示牌与遮栏",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "禁止"
      ]
    },
    {
      "id": 1266,
      "sourceId": "243738",
      "type": "judge",
      "stem": "遮栏是为防止工作人员无意碰到设备带电部分而装设的屏护，分临时遮栏和常设遮栏两种。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "遮栏有防人员误碰带电设备作用，确实分为临时遮栏和常设遮栏两种，该表述与实际相符。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "标示牌与遮栏",
      "trap_tags": [],
      "highlight_terms": [
        "遮栏是为防止",
        "工作人员无意"
      ]
    },
    {
      "id": 9,
      "sourceId": "242481",
      "type": "single",
      "stem": "“禁止合闸，有人工作”的标志牌应制作为（）。",
      "images": [],
      "options": [
        "白底红字",
        "红底白字",
        "白底绿字"
      ],
      "answer": 0,
      "explanation": "“禁止合闸，有人工作”标志用白底红字，白色醒目作底，红色醒目示警，能清晰传达禁止信息，让人易识别并重视。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "标示牌与遮栏",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "禁止"
      ]
    },
    {
      "id": 10,
      "sourceId": "242482",
      "type": "single",
      "stem": "“禁止攀登，高压危险!”的标志牌应制作为（）。",
      "images": [],
      "options": [
        "白底红字",
        "红底白字",
        "白底红边黑字"
      ],
      "answer": 2,
      "explanation": "“禁止攀登，高压危险！”标志需醒目警示，白底视觉清晰，红边强调危险，黑字易辨认，C选项设计符合要求。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "标示牌与遮栏",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "禁止"
      ]
    },
    {
      "id": 1142,
      "sourceId": "243614",
      "type": "single",
      "stem": "在变电站外线路工作，一经合闸即可送电到施工线路的线路开关和刀闸操作手柄上应悬挂（）标示牌。",
      "images": [],
      "options": [
        "禁止合闸，线路有人工作",
        "止步，高压危险",
        "在此工作"
      ],
      "answer": 0,
      "explanation": "在变电站外线路工作，为防误合闸伤人，在开关和刀闸手柄挂“禁止合闸，线路有人工作”牌示警。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "标示牌与遮栏",
      "trap_tags": [],
      "highlight_terms": [
        "在变电站外线",
        "一经合闸即可"
      ]
    },
    {
      "id": 1191,
      "sourceId": "243663",
      "type": "single",
      "stem": "在工作人员上、下的临近带电设备的铁钩架上和运行中变压器的梯子上应悬挂（）标示牌。",
      "images": [],
      "options": [
        "止步，高压危险",
        "禁止攀登，高压危险",
        "在此工作"
      ],
      "answer": 1,
      "explanation": "铁钩架和运行中变压器梯子靠近带电设备，为防人员攀登触电，挂“禁止攀登，高压危险”牌警示。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "标示牌与遮栏",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 1207,
      "sourceId": "243679",
      "type": "single",
      "stem": "在全部停电和部分停电的电气设备上工作时，必须完成的技术措施有:停电、（）、挂接地线、装设遮栏和悬挂标示牌。",
      "images": [],
      "options": [
        "放电",
        "验电",
        "巡视安全检查"
      ],
      "answer": 1,
      "explanation": "停电后需验电来确认设备是否真正无电压，避免带电操作引发危险，是电气工作重要技术措施。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "标示牌与遮栏",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "接地线",
        "必须"
      ]
    },
    {
      "id": 539,
      "sourceId": "243011",
      "type": "judge",
      "stem": "高压电气设备停电检修时，为防止检修人员走错位置，误入带电间隔及过分接近带电部分，一般采用遮拦进行防护。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "高压电气设备停电检修，遮拦可阻挡检修人员，避免走错位置、误入带电间隔或过分接近带电部分，保障安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "倒闸操作",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 749,
      "sourceId": "243221",
      "type": "judge",
      "stem": "配电网是以高压甚至超高电压将发电厂变电所或变电所之间连接起来的送电网络，所以又称为电力网中的主网架。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "配电网是将电能分配给用户的网络，以中低压为主，并非以高压超高压连接的主网架，题干说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "倒闸操作",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "配电网是以高",
        "压甚至超高电"
      ]
    },
    {
      "id": 830,
      "sourceId": "243302",
      "type": "judge",
      "stem": "剩余电流保护器动作后，经检查未发现事故原因，试送电后再次动作，则应查明原因找出故障，不得连续强行送电。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "剩余电流保护器再次动作说明故障未排除，连续强行送电有安全隐患，应查明原因找出故障。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "倒闸操作",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不得",
        "后"
      ]
    },
    {
      "id": 1181,
      "sourceId": "243653",
      "type": "judge",
      "stem": "在断路器异常运行及处理中，值班人员发现设备有威胁电网安全运行且不停电难以消除的缺陷时，应在今后供电部门线路停电时及时配合处理。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "发现威胁电网安全且不停电难消除的缺陷，应立即停电处理，而非等供电部门线路停电时配合，故说法错误。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "倒闸操作",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "断路器",
        "后"
      ]
    },
    {
      "id": 295,
      "sourceId": "242767",
      "type": "single",
      "stem": "倒闸操作前，应先在（）进行模拟操作。",
      "images": [],
      "options": [
        "操作票上",
        "模拟图上",
        "实际设备上"
      ],
      "answer": 1,
      "explanation": "模拟图能直观反映电气设备状态，倒闸操作前在其上模拟可提前预演，避免实际操作失误，保障安全。",
      "orig_cat": "其他",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "倒闸操作",
        "先"
      ]
    },
    {
      "id": 300,
      "sourceId": "242772",
      "type": "single",
      "stem": "倒闸操作中发生疑问时，应立即停止操作并向（）或值班负责人报告，弄清问题后，再进行操作。",
      "images": [],
      "options": [
        "值班调度员",
        "操作人员",
        "监护人"
      ],
      "answer": 0,
      "explanation": "倒闸操作有疑问停操作，值班调度员掌握电网全局，向其报告利于准确判断，故应向其或值班负责人报告。",
      "orig_cat": "其他",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "倒闸操作",
        "后"
      ]
    },
    {
      "id": 932,
      "sourceId": "243404",
      "type": "single",
      "stem": "下列选项中，（）是保证电气作业安全的组织措施。",
      "images": [],
      "options": [
        "悬挂接地线",
        "工作许可制度",
        "停电"
      ],
      "answer": 1,
      "explanation": "工作许可制度是规范电气作业流程、明确人员职责的组织安排，能保障作业有序安全，而挂接地线和停电是技术措施。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "是保证电气作",
        "业安全的组织"
      ]
    },
    {
      "id": 1144,
      "sourceId": "243616",
      "type": "single",
      "stem": "在变配电站停电检修或安装时，（）负责完成安全技术措施与安全组织措施。",
      "images": [],
      "options": [
        "监护人",
        "值班员",
        "检修人员"
      ],
      "answer": 1,
      "explanation": "变配电站值班员熟悉站内电气设备及运行状况，有能力且职责所在，能完成检修或安装时的安全技术与组织措施。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "在变配电站停",
        "电检修或安装"
      ]
    },
    {
      "id": 397,
      "sourceId": "242869",
      "type": "judge",
      "stem": "电气工作开始前，必须完成工作许可手续。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电气工作有危险性，完成工作许可手续可确认安全措施到位、各方协调，保障工作有序安全开展，所以必须完成。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "安全作业制度",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "必须"
      ]
    },
    {
      "id": 406,
      "sourceId": "242878",
      "type": "judge",
      "stem": "电气设备运行状态指设备的开关和刀闸均在合上位置，已通电工作。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电气设备运行状态定义就是开关和刀闸合上，形成闭合回路通电工作，此描述符合该定义。",
      "orig_cat": "其他",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "安全作业制度",
      "trap_tags": [],
      "highlight_terms": [
        "电气设备运行",
        "状态指设备的"
      ]
    },
    {
      "id": 740,
      "sourceId": "243212",
      "type": "judge",
      "stem": "配备应急电源时，允许中断供电时间为秒级的系统可选用蓄电池不间断供电装置等。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "允许中断供电时间为毫秒级系统才选用蓄电池不间断供电装置，秒级系统说法错误。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "安全作业制度",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "配备应急电源",
        "允许中断供电"
      ]
    },
    {
      "id": 793,
      "sourceId": "243265",
      "type": "judge",
      "stem": "如没有得到有关人员口头指令或电话命令，也没有向值班人员联系，擅自进行工作，是违反《电力安全工作规程》的规定。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《电力安全工作规程》要求工作前获相关人员指令或与值班人员联系，擅自工作违反此规定。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "安全作业制度",
      "trap_tags": [],
      "highlight_terms": [
        "没有"
      ]
    },
    {
      "id": 1143,
      "sourceId": "243615",
      "type": "judge",
      "stem": "在变配电所内工作时，工作许可人应到现场检查所做的安全措施是否完备、可靠，并检验、证明、检修设备确无电压。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "工作许可人应会同工作负责人到现场检查安全措施，而检验、证明设备无电压是工作负责人的职责，并非工作许可人。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "安全作业制度",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "在变配电所内",
        "工作许可人应"
      ]
    },
    {
      "id": 888,
      "sourceId": "243360",
      "type": "single",
      "stem": "完成工作许可手续后，（）应向工作班人员交代现场安全措施、带电部位和其他注意事项。",
      "images": [],
      "options": [
        "工作许可人",
        "被监护人员",
        "工作负责人"
      ],
      "answer": 2,
      "explanation": "工作负责人全面负责工作班，完成许可手续后，有职责向班员交代现场安全、带电部位及其他注意事项。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "安全作业制度",
      "trap_tags": [],
      "highlight_terms": [
        "后"
      ]
    },
    {
      "id": 1380,
      "sourceId": "288710",
      "type": "single",
      "stem": "变压器正常运行时发出（）。",
      "images": [],
      "options": [
        "间断的嗡嗡声",
        "均匀的嗡嗡声",
        "均匀的沸腾声"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 159,
      "sourceId": "242631",
      "type": "judge",
      "stem": "部分停电的工作，安全距离小于规定距离以内的未停电设备，应装设临时遮栏。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "部分停电时，安全距离小于规定值的未停电设备有触电风险，装设临时遮栏可防人员误触，保障作业安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "安全距离",
      "trap_tags": [],
      "highlight_terms": [
        "部分停电的工",
        "安全距离小于"
      ]
    },
    {
      "id": 548,
      "sourceId": "243020",
      "type": "single",
      "stem": "高压开关柜带电显示器损坏的原因之一是（）。",
      "images": [],
      "options": [
        "送电后未将带电显示器退出运行",
        "停电后未将带电显示器退出运行",
        "耐压试验时未将带电显示器退出运行"
      ],
      "answer": 2,
      "explanation": "耐压试验电压高，若带电显示器未退出运行，会承受远超正常的电压冲击，易致其内部元件损坏。",
      "orig_cat": "其他",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "高压开关柜带",
        "电显示器损坏"
      ]
    },
    {
      "id": 983,
      "sourceId": "243455",
      "type": "judge",
      "stem": "验电是保证电气作业安全的技术措施之一。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "验电可确定设备是否带电，避免触电等事故，是保障电气作业人员安全的重要技术措施，所以正确。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "两票三制与工作许可",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "验电"
      ]
    },
    {
      "id": 174,
      "sourceId": "242646",
      "type": "judge",
      "stem": "拆除接地线应先拆除接地端再拆除导体端。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "拆除接地线应先拆导体端，后拆接地端，题干顺序错误，所以“先拆接地端再拆导体端”说法不对。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "验电与接地线",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "接地线",
        "先"
      ]
    },
    {
      "id": 176,
      "sourceId": "242648",
      "type": "judge",
      "stem": "拆接接地线的顺序应是同时拆导体端和接地端。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "拆接接地线顺序有严格要求，拆时先拆导体端再拆接地端，接时相反，并非同时拆两端。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "验电与接地线",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "接地线",
        "同时"
      ]
    },
    {
      "id": 212,
      "sourceId": "242684",
      "type": "judge",
      "stem": "带电挂接地线等，会产生强烈的电弧，将人严重灼伤。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "带电挂接地线会使电流急剧变化，产生强大电场激发气体放电形成强烈电弧，高温足以严重灼伤人体。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "接地线"
      ]
    },
    {
      "id": 324,
      "sourceId": "242796",
      "type": "judge",
      "stem": "电缆及电容器接地前应逐相充分放电。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电缆及电容器存有电荷，逐相充分放电可消除残余电荷，避免电击等危险，保障人员及设备安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "线路与电缆",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "电缆及电容器",
        "接地前应逐相"
      ]
    },
    {
      "id": 373,
      "sourceId": "242845",
      "type": "judge",
      "stem": "电流互感器需检查二次线圈有无开路，接地线是否良好，有无松动和断裂现象。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "电流互感器二次开路会产生高电压，危及设备与人员安全，检查接地等情况能确保其可靠运行，所以要检查。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "电流互感器",
        "接地线"
      ]
    },
    {
      "id": 639,
      "sourceId": "243111",
      "type": "judge",
      "stem": "检修人员未看到工作地点悬挂接地线，检修人员应进行质问并有权拒绝工作。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "工作地点悬挂接地线是保障检修人员安全的重要措施，未看到悬挂，检修人员质问并拒工合理。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "接地线"
      ]
    },
    {
      "id": 640,
      "sourceId": "243112",
      "type": "judge",
      "stem": "检修状态指设备的开关和刀闸均已拉开，而且接地线等安全措施均已做好，这时设备就处在检修状态。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "检修状态定义为开关和刀闸拉开，且做好接地线等安全措施，题干描述与之相符，所以说法正确。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "接地线"
      ]
    },
    {
      "id": 656,
      "sourceId": "243128",
      "type": "judge",
      "stem": "接地线要有统一的编号，有固定的存放位置。存放位置亦应编号，接地线号码与存放位置号码应一致。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "给接地线统一编号、固定存放位置并编号且二者一致，能方便管理与取用，确保操作规范准确，保障电气安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "接地线"
      ]
    },
    {
      "id": 658,
      "sourceId": "243130",
      "type": "judge",
      "stem": "接地线用黑/白双色表示。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "接地线标准颜色是黄绿双色，并非黑/白双色，所以“接地线用黑/白双色表示”说法错误。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "验电与接地线",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "接地线"
      ]
    },
    {
      "id": 659,
      "sourceId": "243131",
      "type": "judge",
      "stem": "接地装置中的接地线是埋在地下与土壤直接接触的金属导体。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "埋在地下与土壤直接接触的金属导体是接地极，接地线是连接接地极和电气设备的导体，并非与土壤直接接触，故说法错误。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "验电与接地线",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "接地线"
      ]
    },
    {
      "id": 674,
      "sourceId": "243146",
      "type": "judge",
      "stem": "绝缘安全用具中，基本安全用具有绝缘棒、绝缘夹钳、验电器等。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "绝缘棒、绝缘夹钳、验电器等能直接接触带电体，符合基本安全用具特征，所以“基本安全用具有这些”表述正确。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全用具与防护",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "验电",
        "验电器"
      ]
    },
    {
      "id": 981,
      "sourceId": "243453",
      "type": "judge",
      "stem": "验电时，不能将一相无电作为三相无电的依据。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "三相电路中各相情况独立，一相无电不代表其他相也无电，为确保安全，不能以一相无电作三相无电依据。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "验电",
        "不能"
      ]
    },
    {
      "id": 1308,
      "sourceId": "243780",
      "type": "judge",
      "stem": "装、拆接地线时，人体不得碰触接地线或未接地的导线，以防止触电。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "装、拆接地线时，人体碰触接地线或未接地导线，电流可能传导至人体致触电，所以不能碰触保障安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "验电与接地线",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "接地线",
        "触电",
        "不得"
      ]
    },
    {
      "id": 175,
      "sourceId": "242647",
      "type": "single",
      "stem": "拆除临时接地线的顺序是（）。",
      "images": [],
      "options": [
        "先拆除设备导体端，后拆除接地端",
        "同时拆除接地端和设备导体部分",
        "先拆除接地端，后拆除设备导体端"
      ],
      "answer": 0,
      "explanation": "拆除临时接地线时，先拆设备导体端可避免拆除接地端时产生较大电流冲击，保障人员和设备安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "接地线"
      ]
    },
    {
      "id": 654,
      "sourceId": "243126",
      "type": "single",
      "stem": "接地线必须使用专用的线夹固定在导体上，严禁采用（）的方法进行接地或短路。",
      "images": [],
      "options": [
        "绑扎",
        "螺栓连接",
        "缠绕"
      ],
      "answer": 2,
      "explanation": "缠绕方式不能保证接地线与导体可靠连接，易松动、接触不良，存在安全隐患，而绑扎、螺栓连接相对可靠。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "验电与接地线",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "接地线",
        "短路",
        "严禁",
        "必须"
      ]
    },
    {
      "id": 942,
      "sourceId": "243414",
      "type": "single",
      "stem": "线路验电应逐相进行。同杆架设的多层电力线路验电时，先（），先验下层后验上层。",
      "images": [],
      "options": [
        "验高压或低压",
        "验低压后验高压",
        "验低压或高压"
      ],
      "answer": 1,
      "explanation": "同杆多层线路验电先低压后高压、先下层后上层，是为保障安全，避免高压影响，按此顺序操作合理。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "验电",
        "先",
        "后"
      ]
    },
    {
      "id": 943,
      "sourceId": "243415",
      "type": "single",
      "stem": "线路验电应逐相进行。同杆架设的多层电力线路验电时，先验低压后验高压、（）。",
      "images": [],
      "options": [
        "先验上层后验下层",
        "验下层",
        "先验下层后验上层"
      ],
      "answer": 2,
      "explanation": "同杆多层线路验电，先低压后高压，先下层后上层，是为保障操作安全，避免上层对下层验电产生感应影响。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "验电",
        "先",
        "后"
      ]
    },
    {
      "id": 982,
      "sourceId": "243454",
      "type": "single",
      "stem": "验电时应在检修设备（）各相分别验电。",
      "images": [],
      "options": [
        "进出线两侧",
        "进线侧",
        "出线侧"
      ],
      "answer": 0,
      "explanation": "验电要全面检测设备可能来电处，进出线两侧各相都有来电可能，在两侧各相验电可确保安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "验电"
      ]
    },
    {
      "id": 1076,
      "sourceId": "243548",
      "type": "single",
      "stem": "因故需暂时中断作业时，所装设的临时接地线（）。",
      "images": [],
      "options": [
        "全部拆除",
        "保留不动",
        "待后更换"
      ],
      "answer": 1,
      "explanation": "暂时中断作业，保留临时接地线可维持设备接地状态，保障人员和设备安全，避免作业恢复时重复操作。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "接地线"
      ]
    },
    {
      "id": 1309,
      "sourceId": "243781",
      "type": "single",
      "stem": "装设接地线必须（），而且接触必须良好。",
      "images": [],
      "options": [
        "先接导体(设备)端，后接接地端，",
        "先接接地端，后接导体(设备)端，",
        "先测接地电阻，再接接地端"
      ],
      "answer": 1,
      "explanation": "先接接地端可保证在后续接导体端时人体与大地可靠连接，若有意外电流能导入大地，保障操作安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "验电与接地线",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "接地线",
        "必须"
      ]
    },
    {
      "id": 1428,
      "sourceId": "288758",
      "type": "single",
      "stem": "在验电操作过程中，不正确的行为是（）。",
      "images": [],
      "options": [
        "验电时，必须使用电压等级合适且合格的验电器",
        "验电时，应在检修设备的进线和出线两侧分别验电",
        "对已停电的线路设备，当其经常接入的电压表或其他信号指示无电，可以作为无电压的根据，不必进行验电"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "验电与接地线",
      "trap_tags": [],
      "highlight_terms": [
        "验电",
        "正确"
      ]
    },
    {
      "id": 292,
      "sourceId": "242764",
      "type": "judge",
      "stem": "倒闸操作每一个操作项目执行完毕后，监护人应用红笔将该项目打\"√\"勾销，然后准备进行下一项操作。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "倒闸操作规范要求，每完成一个操作项目，监护人用红笔打“√”勾销，以明确已执行，再进行下一项。",
      "orig_cat": "其他",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "倒闸操作",
        "后"
      ]
    },
    {
      "id": 293,
      "sourceId": "242765",
      "type": "judge",
      "stem": "倒闸操作每一项操作结束后，操作人应认真检查被操作的设备状态，被操作的设备状态应与操作项目的要求相符合，向监护人汇报并确认。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "倒闸操作要求严谨，每步结束操作人检查设备状态，与操作要求相符后向监护人汇报确认，确保操作准确安全。",
      "orig_cat": "其他",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "倒闸操作",
        "后"
      ]
    },
    {
      "id": 296,
      "sourceId": "242768",
      "type": "judge",
      "stem": "倒闸操作时操作人听监护人对操作内容复诵，认为一切无误后，便发布\"对，执行!\"的命令。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "倒闸操作应是监护人听操作人对操作内容复诵，确认无误后发布“对，执行！”命令，题干说法错误。",
      "orig_cat": "其他",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "倒闸操作",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "倒闸操作",
        "后"
      ]
    },
    {
      "id": 298,
      "sourceId": "242770",
      "type": "judge",
      "stem": "倒闸操作一般由二人进行，一人指挥，一人操作。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "倒闸操作两人进行时，应一人监护，一人操作，并非一人指挥一人操作，说法与规定不符。",
      "orig_cat": "其他",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "倒闸操作",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "倒闸操作",
        "一般"
      ]
    },
    {
      "id": 466,
      "sourceId": "242938",
      "type": "judge",
      "stem": "对某支路的电气设备合闸时，其倒闸顺序是先合隔离开关，再合断路器。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "隔离开关用于隔离电源，断路器用于切断和接通负荷电流。合闸先合隔离开关建立通路，再合断路器接通电路，符合倒闸操作顺序。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "隔离开关",
        "断路器",
        "先"
      ]
    },
    {
      "id": 642,
      "sourceId": "243114",
      "type": "judge",
      "stem": "将电气设备由一种工作状态变换到另一种工作状态所进行的一系列操作称为倒闸操作。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "倒闸操作定义就是将电气设备从一种工作状态转变到另一种工作状态所开展的一系列操作，该表述准确。",
      "orig_cat": "其他",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "倒闸操作"
      ]
    },
    {
      "id": 732,
      "sourceId": "243204",
      "type": "judge",
      "stem": "内部过电压与电网结构、各项参数、运行状态、停送电操作等多种因素有关。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "内部过电压由系统内部电磁能量转化产生，其大小受电网结构、参数、运行状态及停送电操作等多因素影响。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "内部过电压与",
        "停送电操作等"
      ]
    },
    {
      "id": 872,
      "sourceId": "243344",
      "type": "judge",
      "stem": "停电拉闸操作必须按照断路器(开关)→电源侧隔离开关(刀闸)→负荷侧隔离开关(刀闸)的顺序依次操作。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "停电拉闸应按断路器(开关)→负荷侧隔离开关(刀闸)→电源侧隔离开关(刀闸)顺序，原顺序错误。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "倒闸操作",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "隔离开关",
        "断路器",
        "必须"
      ]
    },
    {
      "id": 1085,
      "sourceId": "243557",
      "type": "judge",
      "stem": "用户变电站或配电室进行并路倒闸时，不应自行停用进线保护。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "用户变电站或配电室并路倒闸时，为防异常情况需自行停用进线保护，所以“不应自行停用”说法错误。",
      "orig_cat": "其他",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "倒闸操作",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不应"
      ]
    },
    {
      "id": 403,
      "sourceId": "242875",
      "type": "single",
      "stem": "电气设备冷备用状态指设备的（），要合上刀闸和开关后才能投入运行。",
      "images": [],
      "options": [
        "开关在打开位置",
        "开关和刀闸均在打开位置",
        "刀闸在打开位置"
      ],
      "answer": 1,
      "explanation": "冷备用状态需设备与电源完全隔离，开关和刀闸均打开才满足，合上二者才能投入运行。",
      "orig_cat": "其他",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "后"
      ]
    },
    {
      "id": 636,
      "sourceId": "243108",
      "type": "single",
      "stem": "检修的电气设备和线路停电后，在装设（）之前必须用验电器检验无电压。",
      "images": [],
      "options": [
        "隔离遮栏",
        "接地线",
        "绝缘垫"
      ],
      "answer": 1,
      "explanation": "停电检修设备和线路，装接地线前用验电器验无电压可确保安全，避免误操作使接地时触电，保障检修人员安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "倒闸操作",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "验电",
        "验电器",
        "必须",
        "后"
      ]
    },
    {
      "id": 766,
      "sourceId": "243238",
      "type": "single",
      "stem": "热备用状态指设备的（），只要开关合上，就能送电。",
      "images": [],
      "options": [
        "刀闸已合上，开关未合",
        "开关未合",
        "刀闸已合上"
      ],
      "answer": 0,
      "explanation": "热备用需刀闸合上形成通路，开关未合，此时合开关就能送电，A选项符合热备用状态特征。",
      "orig_cat": "其他",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "只"
      ]
    },
    {
      "id": 792,
      "sourceId": "243264",
      "type": "single",
      "stem": "如果在交接班过程中，需要进行重要操作，仍由（）负责处理，必要时可请接班人员协助工作。",
      "images": [],
      "options": [
        "交班人员",
        "接班人员",
        "调度员"
      ],
      "answer": 0,
      "explanation": "交接班时重要操作由交班人员处理，因其熟悉当前情况，能更好应对，必要时接班人员可协助，确保操作平稳过渡。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "如果在交接班",
        "需要进行重要"
      ]
    },
    {
      "id": 1275,
      "sourceId": "243747",
      "type": "single",
      "stem": "正常情况下，全变电所恢复送电操作时应（）。",
      "images": [],
      "options": [
        "电容器支路断路器和其他支路断路器同时合上",
        "先合上电容器支路断路器",
        "在其他支路断路器合上后再合上电容器支路断路器"
      ],
      "answer": 2,
      "explanation": "全变电所恢复送电，先合其他支路让系统稳定，再合电容器支路，避免合闸涌流冲击系统。",
      "orig_cat": "其他",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "全变电所恢复",
        "送电操作时应"
      ]
    },
    {
      "id": 1277,
      "sourceId": "243749",
      "type": "single",
      "stem": "正常情况下有明显断开的备用电源或备用设备或备用线路是指（）。",
      "images": [],
      "options": [
        "暗备用",
        "冷备用",
        "明备用"
      ],
      "answer": 2,
      "explanation": "明备用指正常时有明显断开的备用电源、设备或线路，暗备用无明显断开，冷备用侧重状态，所以选明备用。",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "正常情况下有",
        "明显断开的备"
      ]
    },
    {
      "id": 563,
      "sourceId": "243035",
      "type": "judge",
      "stem": "隔离开关合闸操作时应先合上隔离开关，后合上断路器，由断路器接通电路。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "合闸时先合隔离开关可建立明显断开点，后合断路器接通电路，符合安全操作顺序与规范。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "隔离开关",
        "断路器",
        "先",
        "后"
      ]
    },
    {
      "id": 444,
      "sourceId": "242916",
      "type": "single",
      "stem": "断路器的（）装置是保证在合闸过程中，若继电保护动作需要分闸时，能使断路器立即分闸。",
      "images": [],
      "options": [
        "安全联锁机构",
        "自由脱扣机构",
        "闭锁机构"
      ],
      "answer": 1,
      "explanation": "自由脱扣机构可让断路器在合闸时，若继电保护动作需分闸，能立即响应实现分闸操作。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器",
        "继电保护"
      ]
    },
    {
      "id": 549,
      "sourceId": "243021",
      "type": "single",
      "stem": "高压开关柜巡视检查项目包括开关柜的（）所在位置正确。",
      "images": [],
      "options": [
        "闭锁装置",
        "观察孔",
        "接地装置"
      ],
      "answer": 0,
      "explanation": "高压开关柜闭锁装置能防止误操作，其所在位置正确对保障安全运行至关重要，观察孔和接地装置与位置正确重点关联不大。",
      "orig_cat": "其他",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "正确"
      ]
    },
    {
      "id": 854,
      "sourceId": "243326",
      "type": "single",
      "stem": "手车式开关柜，小车已推入，开关合上，称之为（）。",
      "images": [],
      "options": [
        "运行状态",
        "备用状态",
        "检修状态"
      ],
      "answer": 0,
      "explanation": "手车式开关柜小车推入且开关合上，意味着设备通电正常工作，符合运行状态特征，所以是运行状态。",
      "orig_cat": "其他",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "手车式开关柜",
        "小车已推入"
      ]
    },
    {
      "id": 1276,
      "sourceId": "243748",
      "type": "single",
      "stem": "正常情况下没有断开的备用电源或备用设备，而是工作在分段母线状态，靠分段断路器取得相互备用是指（）。",
      "images": [],
      "options": [
        "暗备用",
        "冷备用",
        "明备用"
      ],
      "answer": 0,
      "explanation": "暗备用指正常无断开备用电源设备，工作于分段母线状态，靠分段断路器实现相互备用，符合题干描述。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器",
        "没有"
      ]
    },
    {
      "id": 1374,
      "sourceId": "288704",
      "type": "single",
      "stem": "CD系列电磁操作机构在合闸时，依靠（）等机械部分使断路器保持在合闸状态。",
      "images": [],
      "options": [
        "闭锁挂钩",
        "电磁力",
        "托架"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [],
      "highlight_terms": [
        "断路器"
      ]
    },
    {
      "id": 1426,
      "sourceId": "288756",
      "type": "single",
      "stem": "在接通分断电路时，隔离开关与断路器配合，操作隔离开关必须执行（）的原则。",
      "images": [],
      "options": [
        "后合先断",
        "先合后断",
        "先断后合"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "隔离开关",
        "断路器",
        "必须"
      ]
    },
    {
      "id": 216,
      "sourceId": "242688",
      "type": "judge",
      "stem": "带负荷拉合隔离开关等，会产生强烈的电弧，将人严重灼伤。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "带负荷拉合隔离开关违反操作规定，会引发强烈电弧，电弧温度高，能量大，易将人严重灼伤。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "隔离开关与负荷开关",
      "trap_tags": [],
      "highlight_terms": [
        "隔离开关"
      ]
    },
    {
      "id": 217,
      "sourceId": "242689",
      "type": "judge",
      "stem": "带接地刀闸的隔离开关金属基座不需要设接地装置。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "带接地刀闸的隔离开关金属基座仍需设接地装置，以防接地刀闸故障或其他意外时保障设备和人员安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "隔离开关与负荷开关",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "隔离开关"
      ]
    },
    {
      "id": 564,
      "sourceId": "243036",
      "type": "judge",
      "stem": "隔离开关可在有负荷时进行拉、合操作。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "隔离开关无灭弧装置，有负荷时拉、合操作会产生电弧，易引发事故，所以不能在有负荷时操作。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "隔离开关与负荷开关",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "隔离开关"
      ]
    },
    {
      "id": 557,
      "sourceId": "243029",
      "type": "single",
      "stem": "隔离开关采用操作机构进行操作，具有（）的优点。",
      "images": [],
      "options": [
        "保证操作安全可靠",
        "不受闭锁装置影响",
        "不发生误操作"
      ],
      "answer": 0,
      "explanation": "操作机构能规范隔离开关操作流程，有完善防护，可避免人为失误，从而保证操作安全可靠。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "隔离开关与负荷开关",
      "trap_tags": [],
      "highlight_terms": [
        "隔离开关"
      ]
    },
    {
      "id": 559,
      "sourceId": "243031",
      "type": "single",
      "stem": "隔离开关的主要作用之一是（）。",
      "images": [],
      "options": [
        "倒闸操作",
        "隔离电流",
        "拉合负荷电流"
      ],
      "answer": 0,
      "explanation": "隔离开关可在电气设备检修等时改变运行方式，实现倒闸操作，不能隔离电流、拉合负荷电流。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "隔离开关与负荷开关",
      "trap_tags": [],
      "highlight_terms": [
        "隔离开关"
      ]
    },
    {
      "id": 1395,
      "sourceId": "288725",
      "type": "single",
      "stem": "负荷开关与熔断器配合使用时，由熔断器起（）作用。",
      "images": [],
      "options": [
        "切断正常负荷电流",
        "短路保护",
        "倒闸操作"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "隔离开关与负荷开关",
      "trap_tags": [],
      "highlight_terms": [
        "负荷开关",
        "熔断器"
      ]
    },
    {
      "id": 527,
      "sourceId": "242999",
      "type": "judge",
      "stem": "高压成套装置\"五防\"联锁中，防误入带电间隔的闭锁功能一般可在柜门上加挂挂锁来实现。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "防误入带电间隔不能仅靠柜门挂挂锁实现，挂锁易人为开启，需可靠电气或机械联锁装置保障安全。",
      "orig_cat": "其他",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "五防联锁",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "五防",
        "闭锁",
        "一般"
      ]
    },
    {
      "id": 528,
      "sourceId": "243000",
      "type": "judge",
      "stem": "高压成套装置的\"五防\"联锁功能常采用断路器、熔断器、隔离开关、接地开关与柜门之间的强制性机械闭锁方式或电磁闭锁方式实现。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "“五防”联锁功能一般是断路器、隔离开关、接地开关、柜门间实现，不涉及熔断器，所以说法错误。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "五防联锁",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "隔离开关",
        "断路器",
        "熔断器",
        "五防",
        "闭锁"
      ]
    },
    {
      "id": 558,
      "sourceId": "243030",
      "type": "judge",
      "stem": "隔离开关处于分闸状态时，巡视检查可不检查闭锁机构。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "即便隔离开关分闸，闭锁机构也可能故障影响后续操作及安全，巡视检查仍需检查闭锁机构。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "五防联锁",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "隔离开关",
        "闭锁"
      ]
    },
    {
      "id": 56,
      "sourceId": "242528",
      "type": "single",
      "stem": "SF6断路器一般都设有（）闭锁装置。",
      "images": [],
      "options": [
        "低气压",
        "高温",
        "高电压"
      ],
      "answer": 0,
      "explanation": "SF6断路器靠SF6气体绝缘灭弧，低气压时气体性能下降，会影响其正常工作，故设有低气压闭锁装置。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "五防联锁",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "断路器",
        "闭锁",
        "SF6",
        "一般"
      ]
    },
    {
      "id": 556,
      "sourceId": "243028",
      "type": "single",
      "stem": "隔离开关采用操作机构进行操作，便于在隔离开关与（）安装防误操作闭锁机构。",
      "images": [],
      "options": [
        "断路器之间",
        "与测量仪表之间",
        "母线之间"
      ],
      "answer": 0,
      "explanation": "隔离开关与断路器配合操作有严格顺序，用操作机构操作时，在二者间装防误操作闭锁机构可防误动作。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "五防联锁",
      "trap_tags": [],
      "highlight_terms": [
        "隔离开关",
        "闭锁"
      ]
    },
    {
      "id": 926,
      "sourceId": "243398",
      "type": "single",
      "stem": "下列安全用具是在电气操作中使用的基本安全用具的是（）。",
      "images": [],
      "options": [
        "绝缘鞋、绝缘站台",
        "验电器、绝缘夹钳",
        "绝缘手套、验电器"
      ],
      "answer": 1,
      "explanation": "基本安全用具能直接操作带电设备，验电器可验电，绝缘夹钳能夹取带电体，A、C项多为辅助安全用具。",
      "orig_cat": "其他",
      "b1_chapter": "安全用具与防护",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "安全用具",
      "trap_tags": [],
      "highlight_terms": [
        "下列安全用具",
        "是在电气操作"
      ]
    },
    {
      "id": 930,
      "sourceId": "243402",
      "type": "single",
      "stem": "下列属于辅助安全用具的是（）。",
      "images": [],
      "options": [
        "绝缘手套、绝缘靴",
        "绝缘棒、绝缘夹钳",
        "携带型接地线、临时遮栏"
      ],
      "answer": 0,
      "explanation": "辅助安全用具能加强基本安全用具作用，绝缘手套、绝缘靴可辅助防触电，而B是基本安全用具，C非辅助类。",
      "orig_cat": "其他",
      "b1_chapter": "安全用具与防护",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "安全用具",
      "trap_tags": [],
      "highlight_terms": [
        "下列属于辅助",
        "安全用具的是"
      ]
    },
    {
      "id": 748,
      "sourceId": "243220",
      "type": "judge",
      "stem": "配电室电气设备运行操作是将电气设备运行状态固定的工作。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "配电室电气设备运行操作目的并非固定运行状态，而是根据需求改变设备状态，如启停、切换等，以保障供电安全稳定。",
      "orig_cat": "其他",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "停送电操作",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "配电室电气设",
        "备运行操作是"
      ]
    },
    {
      "id": 130,
      "sourceId": "242602",
      "type": "judge",
      "stem": "变压器定时限过电流保护装设在变压器电源侧，反应变压器保护范围外部(区外)故障引起的变压器过电流，并作为电流速断保护的后备保护。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "定时限过电流保护装于变压器电源侧，能反应区外故障致过流，可作电流速断后备保护，保障变压器在区外故障时稳定运行。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [],
      "highlight_terms": [
        "电流速断",
        "过电流保护",
        "变压器",
        "后"
      ]
    },
    {
      "id": 284,
      "sourceId": "242756",
      "type": "single",
      "stem": "当验明设备确已无电压后，应立即将检修设备三相短路并（）。",
      "images": [],
      "options": [
        "放电",
        "测量接地电阻",
        "接地"
      ],
      "answer": 2,
      "explanation": "验明无电压后三相短路并接地，可防止突然来电及感应电，保障检修人员安全。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "接地电阻",
      "trap_tags": [],
      "highlight_terms": [
        "短路",
        "后"
      ]
    },
    {
      "id": 831,
      "sourceId": "243303",
      "type": "judge",
      "stem": "剩余电流保护器负荷侧的工作零线可以接地。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "剩余电流保护器负荷侧工作零线接地会使电流异常，破坏其正常工作原理，导致误动作或失去保护作用。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 425,
      "sourceId": "242897",
      "type": "judge",
      "stem": "电压互感器停用时应拉开一次侧隔离开关，再将二次侧保险取下。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "应先取下二次侧保险，再拉开一次侧隔离开关，顺序错误，故答案为错。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "电压互感器",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "电压互感器",
        "隔离开关"
      ]
    },
    {
      "id": 971,
      "sourceId": "243443",
      "type": "single",
      "stem": "新装电容器组投运前，应检查电容器组的接线是否正确，电容器的（）与电网电压是否相符。",
      "images": [],
      "options": [
        "试验电压",
        "额定电压",
        "最大允许电压"
      ],
      "answer": 1,
      "explanation": "新装电容器组投运前，要保证其正常工作，需检查接线，且电容器额定电压应与电网电压相符。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "电容器与无功",
      "trap_tags": [],
      "highlight_terms": [
        "正确"
      ]
    },
    {
      "id": 698,
      "sourceId": "243170",
      "type": "judge",
      "stem": "雷电时，应禁止在屋外高空检修、试验、线路维修和屋内验电等作业。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "雷电时屋外高空检修等作业易引雷致人员伤亡，屋内验电也有危险，所以应禁止这些作业。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全技术措施",
      "zone": "traps",
      "subgroup": "倒闸操作与验电接地",
      "cluster_key": "试验与巡视周期",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "验电",
        "禁止"
      ]
    },
    {
      "id": 85,
      "sourceId": "242557",
      "type": "judge",
      "stem": "按照通过人体电流的大小，人体反应状态的不同，可将电流划分为感知电流、摆脱电流和室颤电流。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "依据人体对不同大小电流的反应状态差异，确实可把电流划分为感知、摆脱和室颤电流，此说法符合定义。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "触电与急救",
      "trap_tags": [],
      "highlight_terms": [
        "不同"
      ]
    },
    {
      "id": 271,
      "sourceId": "242743",
      "type": "judge",
      "stem": "当人员需要接触漏电设备时，为防止接触电压触电，应戴上绝缘手套，穿上绝缘鞋。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "绝缘手套和绝缘鞋可有效阻隔电流，人员接触漏电设备时穿戴，能防止接触电压通过人体，保障安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "触电与急救",
      "trap_tags": [],
      "highlight_terms": [
        "接触电压",
        "绝缘手套"
      ]
    },
    {
      "id": 323,
      "sourceId": "242795",
      "type": "judge",
      "stem": "电击对人体的伤害通常要比电伤小。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电击是电流通过人体内部，破坏心脏等器官功能，危害大；电伤多为体表损伤，电击伤害通常比电伤大。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "触电与急救",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "电击对人体的",
        "伤害通常要比"
      ]
    },
    {
      "id": 500,
      "sourceId": "242972",
      "type": "judge",
      "stem": "发现人员触电时，应立即用手拉开触电者，使之尽快脱离电源。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "用手直接拉触电者，施救者会因导电而触电，应先切断电源或用绝缘物挑开电线救人。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "触电与急救",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "触电"
      ]
    },
    {
      "id": 712,
      "sourceId": "243184",
      "type": "judge",
      "stem": "两相触电危险性比单相触电小。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "两相触电时人体承受线电压，电流大，伤害重；单相触电承受相电压，两相触电危险性更大。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "触电与急救",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "触电"
      ]
    },
    {
      "id": 769,
      "sourceId": "243241",
      "type": "judge",
      "stem": "人体触电后能够自主摆脱的电流称为感知电流。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "人体触电后能自主摆脱的电流是摆脱电流，感知电流是引起人有感觉的最小电流，概念混淆所以该说法错。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "触电与急救",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "触电",
        "后"
      ]
    },
    {
      "id": 773,
      "sourceId": "243245",
      "type": "judge",
      "stem": "人体能够感觉，但不遭受伤害的电流称为摆脱电流。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "摆脱电流是人体触电后能自主摆脱带电体的最大电流，并非仅强调能感觉且不遭受伤害，定义表述有误。",
      "orig_cat": "电工基础",
      "b1_chapter": "综合考点",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "触电与急救",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "人体能够感觉",
        "但不遭受伤害"
      ]
    },
    {
      "id": 789,
      "sourceId": "243261",
      "type": "judge",
      "stem": "如果人体同时接触电气设备两相带电导体，则电流将从一相导体通过人体流入另一相导体，这种触电现象称为两相触电。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "两相触电定义就是人体同时接触电气设备两相带电导体，电流从一相经人体流入另一相，该描述符合定义。",
      "orig_cat": "电工基础",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "触电与急救",
      "trap_tags": [],
      "highlight_terms": [
        "触电",
        "同时"
      ]
    },
    {
      "id": 884,
      "sourceId": "243356",
      "type": "judge",
      "stem": "脱离电源后，触电者神志清醒，应让触电者来回走动，加强血液循环。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "触电者神志清醒时，应使其就地安静休息，来回走动会增加心脏负担，不利恢复，所以该说法错。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "触电与急救",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "触电",
        "后"
      ]
    },
    {
      "id": 996,
      "sourceId": "243468",
      "type": "judge",
      "stem": "一般情况下，接地电网的单相触电比不接地的电网的危险性小。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "接地电网单相触电时电流经人体入地形成回路，不接地电网存在电容电流，前者危险性通常更大。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "触电与急救",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "触电",
        "一般"
      ]
    },
    {
      "id": 273,
      "sourceId": "242745",
      "type": "single",
      "stem": "当伤者牙关紧闭，无法进行口对口人工呼吸时，应（）。",
      "images": [],
      "options": [
        "用工具把嘴撬开",
        "加大压力口对口吹气",
        "口对鼻吹气"
      ],
      "answer": 2,
      "explanation": "伤者牙关紧闭时，嘴难打开，口对口吹气受阻，而口对鼻吹气可使气体进入呼吸道，维持呼吸。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "触电与急救",
      "trap_tags": [],
      "highlight_terms": [
        "当伤者牙关紧",
        "无法进行口对"
      ]
    },
    {
      "id": 1071,
      "sourceId": "243543",
      "type": "single",
      "stem": "以下不属于防止直接接触电击方法的是（）。",
      "images": [],
      "options": [
        "保护接地",
        "采用特低电压",
        "绝缘防护"
      ],
      "answer": 0,
      "explanation": "保护接地是防止间接接触电击措施，通过接地降低故障设备对地电压。而B特低电压、C绝缘防护可防直接接触电击。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "触电与急救",
      "trap_tags": [],
      "highlight_terms": [
        "触电"
      ]
    },
    {
      "id": 1401,
      "sourceId": "288731",
      "type": "single",
      "stem": "进行心肺复苏应将伤员（）在硬木地板或硬质地面上。",
      "images": [],
      "options": [
        "俯卧",
        "侧卧",
        "仰卧"
      ],
      "answer": 2,
      "explanation": "",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "触电与急救",
      "trap_tags": [],
      "highlight_terms": [
        "心肺复苏"
      ]
    },
    {
      "id": 612,
      "sourceId": "243084",
      "type": "judge",
      "stem": "基本安全用具是指绝缘安全用具中，绝缘强度能长时间承受电气设备的工作电压，能直接用来操作电气设备的用具。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "基本安全用具绝缘强度可长时间承受设备工作电压，具备直接操作电气设备的能力，所以描述正确。",
      "orig_cat": "电工基础",
      "b1_chapter": "安全用具与防护",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "安全用具",
      "trap_tags": [],
      "highlight_terms": [
        "基本安全用具",
        "是指绝缘安全"
      ]
    },
    {
      "id": 677,
      "sourceId": "243149",
      "type": "judge",
      "stem": "绝缘手套应存放在通风、阴凉的专用柜子里。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "通风、阴凉环境可防止绝缘手套受潮、老化，专用柜子能避免其受污染损坏，利于保持性能，所以应如此存放。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "安全用具与防护",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "安全用具",
      "trap_tags": [],
      "highlight_terms": [
        "绝缘手套"
      ]
    },
    {
      "id": 702,
      "sourceId": "243174",
      "type": "judge",
      "stem": "雷雨天气，需要巡视室外高压设备时，应穿绝缘靴，并不得靠近避雷器和避雷针。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "雷雨时室外高压设备有危险，穿绝缘靴可防触电，避雷器和避雷针易引雷，靠近会增加危险。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "安全用具",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "避雷针",
        "避雷器",
        "绝缘靴",
        "不得"
      ]
    },
    {
      "id": 840,
      "sourceId": "243312",
      "type": "judge",
      "stem": "使用脚扣进行登杆作业时，上、下杆的每一步必须使脚扣环完全套入并可靠地扣住电杆，才能移动身体，否则会造成事故。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "脚扣登杆时，脚扣环完全套入并扣住电杆能保障稳定，若不如此移动身体易失去平衡，引发事故。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "安全用具与防护",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "安全用具",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "必须"
      ]
    },
    {
      "id": 842,
      "sourceId": "243314",
      "type": "judge",
      "stem": "使用绝缘棒，可以不用戴绝缘手套、穿绝缘靴。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "使用绝缘棒时，为保障安全，防止触电，需戴绝缘手套、穿绝缘靴，仅靠绝缘棒不能完全防护，所以该说法错误。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "安全用具与防护",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "安全用具",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "绝缘手套",
        "绝缘靴",
        "可以"
      ]
    },
    {
      "id": 1188,
      "sourceId": "243660",
      "type": "judge",
      "stem": "在高压带电设备上，辅助安全工具可作为基本安全用具使用。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "辅助安全工具绝缘强度低，只能加强基本安全用具作用，不能替代其在高压带电设备上作基本安全用具用。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "安全用具与防护",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "安全用具",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "在高压带电设",
        "辅助安全工具"
      ]
    },
    {
      "id": 301,
      "sourceId": "242773",
      "type": "single",
      "stem": "登杆前，应对脚扣进行（）。",
      "images": [],
      "options": [
        "人体静载荷试验",
        "人体载荷冲击试验",
        "人体载荷拉伸试验"
      ],
      "answer": 1,
      "explanation": "登杆时脚扣需承受人体冲击，进行人体载荷冲击试验可检验其在冲击下安全性，保障登杆操作安全。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "安全用具与防护",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "安全用具",
      "trap_tags": [],
      "highlight_terms": [
        "应对脚扣进行",
        "登杆前"
      ]
    },
    {
      "id": 611,
      "sourceId": "243083",
      "type": "single",
      "stem": "基本安全用具必须满足的条件有（）。",
      "images": [],
      "options": [
        "能在工作电压内产生过电压时保证工作人员的人身安全",
        "绝缘强度能长期承受设备最高电压",
        "绝缘强度能长期承受相电压"
      ],
      "answer": 0,
      "explanation": "基本安全用具要保障人员安全，工作电压内产生过电压时仍能担此重任，而B、C表述不准确。",
      "orig_cat": "其他",
      "b1_chapter": "接地防雷与过电压",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "安全用具",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "必须"
      ]
    },
    {
      "id": 676,
      "sourceId": "243148",
      "type": "single",
      "stem": "绝缘手套属于（）安全用具。",
      "images": [],
      "options": [
        "直接",
        "辅助",
        "基本"
      ],
      "answer": 1,
      "explanation": "绝缘手套不具备直接操作电气设备功能，仅用于加强基本安全用具作用，故属辅助安全用具。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "安全用具与防护",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "安全用具",
      "trap_tags": [],
      "highlight_terms": [
        "绝缘手套"
      ]
    },
    {
      "id": 442,
      "sourceId": "242914",
      "type": "judge",
      "stem": "断电灭火紧急切断低压导线时应三相同时剪断。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "三相同时剪断会造成短路等危险，应分相剪断且操作时避免导线相碰，所以不能三相同时剪。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "电气灭火",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "同时"
      ]
    },
    {
      "id": 977,
      "sourceId": "243449",
      "type": "judge",
      "stem": "旋转电器设备着火时不宜用干粉灭火器灭火。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "旋转电器设备着火用干粉灭火器，残留粉末难清理，还可能损伤设备精密部件，所以不宜用。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "电气灭火",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "干粉灭火器",
        "不宜"
      ]
    },
    {
      "id": 1153,
      "sourceId": "243625",
      "type": "judge",
      "stem": "在带电灭火时，如果用喷雾水枪应将水枪喷嘴接地，并穿上绝缘靴和戴上绝缘手套，才可进行灭火操作。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "喷雾水枪带电灭火时，将喷嘴接地，操作人员穿绝缘靴、戴绝缘手套，能有效防触电，保障灭火安全。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "安全用具与防护",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "电气灭火",
      "trap_tags": [],
      "highlight_terms": [
        "绝缘手套",
        "绝缘靴",
        "带电灭火"
      ]
    },
    {
      "id": 1189,
      "sourceId": "243661",
      "type": "judge",
      "stem": "在高压线路发生火灾时，应采用有相应绝缘等级的绝缘工具，迅速拉开隔离开关切断电源，选择二氧化碳或者干粉灭火器进行灭火。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "高压线路火灾时，不能直接拉隔离开关，可能产生电弧危及安全，应先操作断路器，故题干说法错误。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "电气灭火",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "隔离开关",
        "二氧化碳",
        "干粉灭火器"
      ]
    },
    {
      "id": 213,
      "sourceId": "242685",
      "type": "single",
      "stem": "带电灭火不宜采用（）。",
      "images": [],
      "options": [
        "\"1211\"灭火器",
        "二氧化碳灭火器",
        "水"
      ],
      "answer": 2,
      "explanation": "水是导体，带电灭火时用水易导致电流传导，引发触电危险，而“1211”和二氧化碳灭火器不导电。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "电气灭火",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "带电灭火",
        "不宜"
      ]
    },
    {
      "id": 214,
      "sourceId": "242686",
      "type": "single",
      "stem": "带电灭火很重要的一条就是正确选择（）。",
      "images": [],
      "options": [
        "灭火器材",
        "灭火位置",
        "绝缘工具"
      ],
      "answer": 0,
      "explanation": "不同电气火灾适用不同灭火器材，选对可有效灭火且防触电等危险，带电灭火关键在正确选灭火器材。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "电气灭火",
      "trap_tags": [],
      "highlight_terms": [
        "带电灭火",
        "正确"
      ]
    },
    {
      "id": 234,
      "sourceId": "242706",
      "type": "single",
      "stem": "当10kV高压控制系统发生电气火灾时，如果电源无法切断，必须带电灭火则可选用的灭火器是（）。",
      "images": [],
      "options": [
        "干粉灭火器",
        "二氧化碳灭火器",
        "雾化水枪"
      ],
      "answer": 0,
      "explanation": "干粉灭火器可用于带电灭火，绝缘性好；二氧化碳灭10kV火有安全距离要求；雾化水枪带电使用危险，所以选A。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "电气灭火",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "10kV",
        "带电灭火",
        "必须"
      ]
    },
    {
      "id": 250,
      "sourceId": "242722",
      "type": "single",
      "stem": "当电气火灾发生时，应首先切断电源再灭火，但当电源无法切断时，只能带电灭火，500V低压配电柜灭火不可选用的灭火器是（）。",
      "images": [],
      "options": [
        "干粉灭火器",
        "泡沫灭火器",
        "二氧化碳灭火器"
      ],
      "answer": 1,
      "explanation": "泡沫灭火器喷出的泡沫含水导电，用于500V低压配电柜带电灭火会导致触电危险，干粉、二氧化碳灭火器不导电可使用。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "电气灭火",
      "trap_tags": [
        "🔢背数字",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "500V",
        "带电灭火",
        "只能",
        "首先",
        "不可"
      ]
    },
    {
      "id": 401,
      "sourceId": "242873",
      "type": "single",
      "stem": "电气火灾发生时，应先切断电源再扑救，但不知或不清楚开关在何处时，应剪断电线，剪切时要（）。",
      "images": [],
      "options": [
        "几根线迅速同时剪断",
        "不同相线在不同位置剪断",
        "在同一位置一根一根剪断"
      ],
      "answer": 1,
      "explanation": "若在同一位置同时或逐根剪几根线，易造成短路。不同相线在不同位置剪断，可避免短路引发更严重事故。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "电气灭火",
      "trap_tags": [],
      "highlight_terms": [
        "先"
      ]
    },
    {
      "id": 244,
      "sourceId": "242716",
      "type": "judge",
      "stem": "当带电体有接地故障时，离故障点越远，跨步电压触电的危险性越大。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "当带电体有接地故障时，离故障点越远，电位差越小，跨步电压也越小，触电危险性越低，所以该说法错。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "跨步电压",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "跨步电压",
        "触电"
      ]
    },
    {
      "id": 899,
      "sourceId": "243371",
      "type": "judge",
      "stem": "为防止跨步电压触电，进入故障点区域人员应穿绝缘鞋。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "绝缘鞋可阻断电流通过人体与大地形成回路，进入故障点区域穿它能防止跨步电压经人体传导，避免触电。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "跨步电压",
      "trap_tags": [],
      "highlight_terms": [
        "跨步电压",
        "触电"
      ]
    },
    {
      "id": 900,
      "sourceId": "243372",
      "type": "judge",
      "stem": "为防止跨步电压触电，进入故障点区域人员应穿绝缘靴。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "故障点周围存在跨步电压，绝缘靴可阻断电流通过人体，穿它能有效防止跨步电压触电。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "跨步电压",
      "trap_tags": [],
      "highlight_terms": [
        "跨步电压",
        "绝缘靴",
        "触电"
      ]
    },
    {
      "id": 468,
      "sourceId": "242940",
      "type": "judge",
      "stem": "对停电的注油设备应使用干燥的沙子或泡沫灭火器等灭火。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "注油设备停电后，干燥沙子可隔绝空气，泡沫灭火器能覆盖表面灭火，用它们灭火合理可行。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "倒闸操作",
      "trap_tags": [],
      "highlight_terms": [
        "泡沫灭火器"
      ]
    },
    {
      "id": 1061,
      "sourceId": "243533",
      "type": "judge",
      "stem": "移动式电气设备应有独立接地体。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "移动式电气设备可利用插头接地脚、插座接地插孔等与接地系统相连，不一定要有独立接地体。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "接地电阻",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "移动式电气设",
        "备应有独立接"
      ]
    },
    {
      "id": 1267,
      "sourceId": "243739",
      "type": "single",
      "stem": "遮栏主要用来防护工作人员意外碰触或过分接近带电部分而造成人身事故的一种（）。",
      "images": [],
      "options": [
        "绝缘安全用具",
        "一般防护安全用具",
        "基本安全用具"
      ],
      "answer": 1,
      "explanation": "遮栏不具备绝缘等基本安全用具特性，仅起防护作用，属一般防护安全用具，可防人员意外触带电部分。",
      "orig_cat": "安全用具与工具",
      "b1_chapter": "安全用具与防护",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "标示牌与遮栏",
      "trap_tags": [],
      "highlight_terms": [
        "遮栏主要用来",
        "防护工作人员"
      ]
    },
    {
      "id": 791,
      "sourceId": "243263",
      "type": "single",
      "stem": "如果遇湿易燃物品起火发生火灾，禁止用（）灭火。",
      "images": [],
      "options": [
        "沙土",
        "水、泡沫灭火器",
        "干粉灭火器"
      ],
      "answer": 1,
      "explanation": "遇湿易燃物品遇水会发生剧烈反应甚至爆炸，泡沫灭火器含水，所以禁止用水和泡沫灭火器灭火。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "禁止"
      ]
    },
    {
      "id": 75,
      "sourceId": "242547",
      "type": "judge",
      "stem": "安装漏电保护器的设备和没有安装漏电保护器的设备可以共用一套接地装置。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "安装与未安装漏电保护器的设备共用接地装置，可能使未装的设备漏电影响已装的，干扰其正常工作，存在安全隐患。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "可以",
        "没有"
      ]
    },
    {
      "id": 626,
      "sourceId": "243098",
      "type": "judge",
      "stem": "架空电力线路的巡视可分为定期巡视、特殊巡视、故障巡视、夜间巡视、登杆塔巡视、监察巡视。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "架空电力线路巡视类型包含定期、特殊、故障、夜间、登杆塔、监察巡视，此表述符合实际情况。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "traps",
      "subgroup": "安全用具与触电灭火规程",
      "cluster_key": "电缆与线路",
      "trap_tags": [],
      "highlight_terms": [
        "架空电力线路",
        "的巡视可分为"
      ]
    },
    {
      "id": 69,
      "sourceId": "242541",
      "type": "judge",
      "stem": "安全生产设施或者安全生产条件不符合国家规定，因而发生重大伤亡事故或者造成其他严重后果的，对直接负责的主管人员和其他直接责任人员，处三年以下有期徒刑或者拘役;情节特别恶劣的，处三年以上七年以下有期徒刑。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "此表述与《刑法》中关于重大劳动安全事故罪的规定相符，明确了相关量刑标准，所以说法正确。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "刑事责任",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "三年",
        "七年",
        "有期徒刑",
        "后"
      ]
    },
    {
      "id": 703,
      "sourceId": "243175",
      "type": "judge",
      "stem": "李某为提高生产效率、增加工资收入，违反有关安全管理的规定，关闭了安全防护装置，这种行为会带来发生重大伤亡事故的现实危险，所幸的是没有发生生产安全事故，所以李某不会被追究刑事责任。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "《刑法》规定，关闭安全防护装置有发生重大伤亡事故现实危险，即便未发生事故，李某也会被追究刑责。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "刑事责任",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "没有"
      ]
    },
    {
      "id": 761,
      "sourceId": "243233",
      "type": "judge",
      "stem": "强令他人违章冒险作业，或者明知存在重大事故隐患而不排除，仍冒险组织作业，因而发生重大伤亡事故或者造成其他严重后果的，处五年以下有期徒刑或者拘役;情节特别恶劣的，处五年以上有期徒刑。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《刑法》规定，强令冒险作业等致严重后果，处五年以下徒刑或拘役，情节恶劣处五年以上，表述与法条相符。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "刑事责任",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "五年",
        "有期徒刑",
        "事故隐患",
        "重大事故隐患",
        "后"
      ]
    },
    {
      "id": 897,
      "sourceId": "243369",
      "type": "judge",
      "stem": "违反消防管理法规，经消防监督机构通知采取改正措施而拒绝执行，造成严重后果的，对直接责任人员，处三年以下有期徒刑或者拘役。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《刑法》规定，违反消防法规，经通知拒改致严重后果，对直接责任人处三年以下有期徒刑或拘役，该表述正确。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "刑事责任",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "三年",
        "有期徒刑",
        "后"
      ]
    },
    {
      "id": 1053,
      "sourceId": "243525",
      "type": "judge",
      "stem": "依据《最高人民法院、最高人民检察院关于办理危害生产安全刑事案件适用法律若干问题的解释》规定，构成《刑法》规定的安全生产的犯罪行为，只要在安全事故发生后积极组织、参与事故抢救，或者积极配合调查、主动赔偿损失，就可以酌情从轻处罚。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "除积极组织抢救、配合调查等行为外，还需符合不具有“故意阻挠开展事故抢救等”情形，才酌情从轻处罚，题干表述不完整。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "刑事责任",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "刑法",
        "后",
        "只",
        "可以"
      ]
    },
    {
      "id": 1068,
      "sourceId": "243540",
      "type": "judge",
      "stem": "以暴力、威胁或者限制人身自由的方法强迫他人劳动的行为，违反《刑法》有关规定。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《刑法》明确规定，以暴力、威胁或限制人身自由方法强迫他人劳动属犯罪行为，此行为违反该规定。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "刑事责任",
      "trap_tags": [],
      "highlight_terms": [
        "刑法"
      ]
    },
    {
      "id": 1112,
      "sourceId": "243584",
      "type": "judge",
      "stem": "由于泄愤报复或者其他个人目的，毁坏机器设备、残害耕畜或者以其他方法破坏生产经营的行为，违反《刑法》有关规定。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "《刑法》规定，为泄愤报复等个人目的破坏生产经营行为属违法，毁坏设备、残害耕畜等包含其中。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "刑事责任",
      "trap_tags": [],
      "highlight_terms": [
        "刑法"
      ]
    },
    {
      "id": 1212,
      "sourceId": "243684",
      "type": "judge",
      "stem": "在生产、作业中违反有关安全管理的规定，关闭、破坏直接关系生产安全的监控、报警、防护、救生设备、设施，虽然具有发生重大伤亡事故或者其他严重后果的危险，但实际上却侥幸尚未发生事故，则不会被追究刑事责任。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "此类行为虽未实际发生事故，但有重大伤亡或严重后果危险，依据刑法，已构成危险作业罪，会被追究刑事责任。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "刑事责任",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "后"
      ]
    },
    {
      "id": 1213,
      "sourceId": "243685",
      "type": "judge",
      "stem": "在生产、作业中违反有关安全管理的规定，因存在重大事故隐患被依法责令停产停业、停止施工、停止使用有关设备、设施、场所或者立即采取排除危险的整改措施，而拒不执行的，具有发生重大伤亡事故或者其他严重后果的现实危险的，处一年以下有期徒刑、拘役或者管制。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "此描述符合《刑法》第一百三十四条之一规定，该行为构成犯罪，依法处一年以下有期徒刑等，故表述正确。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "刑事责任",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "一年",
        "有期徒刑",
        "事故隐患",
        "重大事故隐患",
        "后"
      ]
    },
    {
      "id": 1214,
      "sourceId": "243686",
      "type": "judge",
      "stem": "在生产、作业中违反有关安全管理的规定，因而发生重大伤亡事故或者造成其他严重后果，情节特别恶劣的，处三年以下有期徒刑或者拘役。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "此说法错误，依据法律，该情形情节特别恶劣应处三年以上七年以下有期徒刑，非三年以下。",
      "orig_cat": "其他",
      "b1_chapter": "法规与管理",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "刑事责任",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "三年",
        "有期徒刑",
        "后"
      ]
    },
    {
      "id": 1215,
      "sourceId": "243687",
      "type": "judge",
      "stem": "在生产、作业中违反有关安全管理的规定，因而发生重大伤亡事故或者造成其他严重后果的，处三年以下有期徒刑或者拘役;情节特别恶劣的，处三年以上七年以下有期徒刑。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "此表述与《刑法》中重大责任事故罪的量刑规定相符，所以“在生产等违规致严重后果”对应刑罚说法正确。",
      "orig_cat": "其他",
      "b1_chapter": "法规与管理",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "刑事责任",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "三年",
        "七年",
        "有期徒刑",
        "后"
      ]
    },
    {
      "id": 1216,
      "sourceId": "243688",
      "type": "judge",
      "stem": "在生产、作业中违反有关安全管理的规定，因而发生重大伤亡事故或者造成其他严重后果的，对负有组织、指挥或者管理职责的负责人、管理人员追究刑事责任，但基层员工可以不必担责。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "在该类事故中，基层员工若违反安全管理规定致严重后果，同样要担责，并非只有负责人等担责。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "刑事责任",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不必",
        "后",
        "可以"
      ]
    },
    {
      "id": 1217,
      "sourceId": "243689",
      "type": "judge",
      "stem": "在生产安全事故发生后，事故现场人员李某立即打电话报告企业负责人，可电话一直打不通，于是李某就自行离开了事故现场。结果，事故抢救时机被贻误，造成了严重后果。根据刑法等有关规定，李某履行了报告职责，只是联系不上企业负责人，因此不用被追究刑事责任。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "李某虽尝试报告但自行离开现场致抢救时机贻误、后果严重，未妥善履行后续义务，应被追究刑事责任。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "刑事责任",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "刑法",
        "后",
        "只"
      ]
    },
    {
      "id": 1262,
      "sourceId": "243734",
      "type": "judge",
      "stem": "张某在生产、作业过程中违反安全生产管理制度，导致发生机械伤害事故，虽然造成3人重伤，但无人死亡;依据刑法及有关规定，张某不会被追究刑事责任。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "重大责任事故罪一般死亡1人或重伤3人以上且负事故主要责任才追刑责，此情况未明确张某责任程度，故可能不追刑责。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "刑事责任",
      "trap_tags": [],
      "highlight_terms": [
        "刑法"
      ]
    },
    {
      "id": 1265,
      "sourceId": "243737",
      "type": "judge",
      "stem": "赵某作为企业的一名主管，明知施工现场存在重大事故隐患而不排除，要求继续实施相关作业，结果发生火灾导致11人死亡。赵某的行为已触犯《刑法》。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 0,
      "explanation": "赵某明知有重大事故隐患仍要求作业致11人死亡，属强令、组织他人违章冒险作业，触犯《刑法》相关条款。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "刑事责任",
      "trap_tags": [],
      "highlight_terms": [
        "刑法",
        "事故隐患",
        "重大事故隐患"
      ]
    },
    {
      "id": 1046,
      "sourceId": "243518",
      "type": "single",
      "stem": "依据《中华人民共和国刑法》，在生产、作业中违反有关安全管理的规定，有下列（）情形，具有发生重大伤亡事故或者其他严重后果的现实危险的，处一年以下有期徒刑、拘役或者管制。",
      "images": [],
      "options": [
        "对重大危险源未登记建档的",
        "关闭、破坏直接关系生产安全的监控、报警、防护、救生设备、设施的",
        "对安全设备未进行经常性维护、保养的"
      ],
      "answer": 1,
      "explanation": "《刑法》规定该情形入罪的是关闭、破坏直接关系生产安全设备设施，有发生严重后果现实危险，AC未明确此。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "刑事责任",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "一年",
        "刑法",
        "有期徒刑",
        "后"
      ]
    },
    {
      "id": 1047,
      "sourceId": "243519",
      "type": "single",
      "stem": "依据《中华人民共和国刑法》规定，（）是指在生产、作业中违反有关安全管理的规定，因而发生重大伤亡事故或者造成其他严重后果的。",
      "images": [],
      "options": [
        "危险物品肇事罪",
        "重大责任事故罪",
        "重大劳动安全事故罪"
      ],
      "answer": 1,
      "explanation": "重大责任事故罪定义为生产作业中违反安全管理规定，致重大伤亡或其他严重后果，A、C定义不符。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "刑事责任",
      "trap_tags": [],
      "highlight_terms": [
        "刑法",
        "后"
      ]
    },
    {
      "id": 1048,
      "sourceId": "243520",
      "type": "single",
      "stem": "依据《中华人民共和国刑法》规定，强令他人违章冒险作业，或者明知存在（）而不排除，仍冒险组织作业，因而发生重大伤亡事故或者造成其他严重后果的，处五年以下有期徒刑或者拘役。",
      "images": [],
      "options": [
        "一般事故隐患",
        "重大事故隐患",
        "较大事故隐患"
      ],
      "answer": 1,
      "explanation": "《刑法》规定该情形针对重大事故隐患，因其危害大易致严重后果，所以对应法条适用此隐患类型。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "刑事责任",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "五年",
        "刑法",
        "有期徒刑",
        "后"
      ]
    },
    {
      "id": 1049,
      "sourceId": "243521",
      "type": "single",
      "stem": "依据《中华人民共和国刑法》规定，在安全事故发生后，负有（）职责的人员不报或者谎报事故情况，贻误事故抢救，情节严重的，处三年以下有期徒刑或者拘役。",
      "images": [],
      "options": [
        "监督",
        "管理",
        "报告"
      ],
      "answer": 2,
      "explanation": "《刑法》针对安全事故，明确负有报告职责人员不报或谎报致贻误抢救、情节严重的要追责，选报告合理。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "刑事责任",
      "trap_tags": [
        "🔢背数字"
      ],
      "highlight_terms": [
        "三年",
        "刑法",
        "有期徒刑",
        "后"
      ]
    },
    {
      "id": 1052,
      "sourceId": "243524",
      "type": "single",
      "stem": "依据《最高人民法院、最高人民检察院关于办理危害生产安全刑事案件适用法律若干问题的解释》规定，构成《刑法》规定的安全生产的犯罪行为，在安全事故发生后积极组织、参与事故抢救，或者积极配合调查、主动赔偿损失的，（）。",
      "images": [],
      "options": [
        "不可以从轻处罚",
        "可以免予处罚",
        "可以酌情从轻处罚"
      ],
      "answer": 2,
      "explanation": "该解释考虑到积极抢救、配合调查及赔偿损失体现悔意，故此类情形可酌情对犯罪行为从轻处罚。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "刑事责任",
      "trap_tags": [],
      "highlight_terms": [
        "刑法",
        "后"
      ]
    },
    {
      "id": 70,
      "sourceId": "242542",
      "type": "judge",
      "stem": "安全生产是管理者的责任，生产经营单位的普通从业人员，不必要对本单位的安全生产工作提出意见或建议。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "安全生产人人有责，普通从业人员有权利也有义务对本单位安全生产提意见建议，能助力安全管理。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不必"
      ]
    },
    {
      "id": 202,
      "sourceId": "242674",
      "type": "judge",
      "stem": "从业人员不落实岗位安全责任，违反安全生产规章制度或者操作规程的，由应急管理部门给予批评教育并给予处分。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "给予批评教育和处分的主体通常是生产经营单位，而非应急管理部门，所以该说法错误。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "从业人员不落",
        "实岗位安全责"
      ]
    },
    {
      "id": 204,
      "sourceId": "242676",
      "type": "judge",
      "stem": "从业人员发现直接危及人身安全的紧急情况时，必须经管理人员同意才能停止作业，不得擅自采取可能的应急措施后撤离作业场所。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "依据相关法规，从业人员遇直接危及人身安全紧急情况，有权停止作业或撤离，无需经管理人员同意。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不得",
        "必须",
        "后"
      ]
    },
    {
      "id": 205,
      "sourceId": "242677",
      "type": "judge",
      "stem": "从业人员在作业过程中，应当正确佩戴和使用劳动防护用品，因未佩戴和使用劳动防护用品导致伤害的，不可以认定为工伤。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "是否认定工伤主要看是否符合工伤认定条件，未佩戴使用劳防用品不影响认定，只要属工作原因等情形就能认定。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "安全用具与防护",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "可以",
        "不可",
        "正确"
      ]
    },
    {
      "id": 726,
      "sourceId": "243198",
      "type": "judge",
      "stem": "某作业人员在上岗作业期间，故意从高空坠落而自残，此时用人单位本着以人为本的理念，视同该员工为工伤。该用人单位的做法是正确的。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "根据规定，自残或自杀不得认定为工伤。该员工故意高空坠落自残，用人单位视同工伤做法错误。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "正确"
      ]
    },
    {
      "id": 814,
      "sourceId": "243286",
      "type": "judge",
      "stem": "生产经营单位的普通从业人员，无权了解其作业场所和工作岗位存在的危险因素、防范措施及事故应急措施，也不必要对本单位的安全生产工作提出建议。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "生产经营单位普通从业人员有权了解危险因素等信息，也有权利对安全生产工作提建议，题干说法错误。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "不必"
      ]
    },
    {
      "id": 824,
      "sourceId": "243296",
      "type": "judge",
      "stem": "生产经营单位应当建立健全并落实生产安全事故隐患排查治理制度，如实记录事故隐患排查治理情况。但有时为避免不必要的恐慌，重大事故隐患排查治理情况可不向从业人员通报。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "生产经营单位应如实记录并向从业人员通报事故隐患排查治理情况，重大隐患也不例外，否则违反制度要求。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "事故隐患",
        "重大事故隐患",
        "不必"
      ]
    },
    {
      "id": 1075,
      "sourceId": "243547",
      "type": "judge",
      "stem": "因工外出期间，由于工作原因受到伤害或者发生事故下落不明的，应当及时治疗及查找，但不能认定为工伤。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "根据工伤认定规定，因工外出期间因工作原因受伤害或事故下落不明，符合认定工伤条件，所以该说法错误。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "不能"
      ]
    },
    {
      "id": 1077,
      "sourceId": "243549",
      "type": "judge",
      "stem": "因生产安全事故受到损害的从业人员，依法享有工伤保险后，不得再提出赔偿要求。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "依法享有工伤保险后，若工伤保险赔偿不足弥补损失，从业人员仍可依民事法律提出赔偿要求，并非不得再提。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "工伤保险",
        "不得",
        "后"
      ]
    },
    {
      "id": 1093,
      "sourceId": "243565",
      "type": "judge",
      "stem": "用人单位应当按时缴纳工伤保险费，由单位和职工个人按照一定比例分摊。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "根据规定，用人单位应按时缴纳工伤保险费，职工个人无需缴纳，并非单位和职工分摊。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "工伤保险"
      ]
    },
    {
      "id": 1289,
      "sourceId": "243761",
      "type": "judge",
      "stem": "只有用人单位才有权对违反《中华人民共和国职业病防治法》的行为进行检举和控告，有关部门收到相关的检举和控告后，应当及时处理。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "任何单位和个人都有权对违反《中华人民共和国职业病防治法》行为检举控告，并非只有用人单位。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "综合考点",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "安全生产法与法规",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "职业病",
        "后",
        "只"
      ]
    },
    {
      "id": 93,
      "sourceId": "242565",
      "type": "judge",
      "stem": "备用电源自动投入装置属于自动调节装置。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "备用电源自动投入装置是当工作电源失电时投入备用电源，不是调节参数，不属于自动调节装置。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "概念与法规陷阱",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "备用电源自动",
        "投入装置属于"
      ]
    },
    {
      "id": 172,
      "sourceId": "242644",
      "type": "judge",
      "stem": "测量交流电路的有功电能时，电压线圈、电流线圈的两个端子可任意接在线路上。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "测量交流电路有功电能时，电压、电流线圈端子有正确接法，接错会使测量结果错误或电表无法正常工作。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "概念与法规陷阱",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "任意"
      ]
    },
    {
      "id": 340,
      "sourceId": "242812",
      "type": "judge",
      "stem": "电力系统的运行具有灵活性，各地区可以通过电力网互相支持，为保证电力系统安全运行所必需的备用机组必须大大地增加。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电力系统各地区互支持可提升灵活性，使备用机组合理调配，并非大大增加，能减少备用容量需求。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "概念与法规陷阱",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "必须",
        "可以"
      ]
    },
    {
      "id": 394,
      "sourceId": "242866",
      "type": "judge",
      "stem": "电能的生产、输送、分配以及转换为其他形态能量的过程，是分时进行的。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电能生产、输送、分配及转换为其他能量是同时进行的，并非分时，因电的传播速度极快，瞬间完成各环节。",
      "orig_cat": "其他",
      "b1_chapter": "综合考点",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "概念与法规陷阱",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "分配以及转换",
        "为其他形态能"
      ]
    },
    {
      "id": 575,
      "sourceId": "243047",
      "type": "judge",
      "stem": "工作接地是指为了保证人身安全和设备安全，将电气设备在正常运行中不带电的金属部分可靠接地。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "工作接地是为保证系统正常运行，将电力系统中某点接地，而电气设备正常不带电金属部分可靠接地是保护接地。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "概念与法规陷阱",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "工作接地是指",
        "为了保证人身"
      ]
    },
    {
      "id": 1016,
      "sourceId": "243488",
      "type": "judge",
      "stem": "依据《生产安全事故报告和调查处理条例》，事故发生后，事故现场有关人员应当立即向应急管理部门报告。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "依据该条例，事故发生后现场有关人员应立即向本单位负责人报告，而非应急管理部门，所以此说法错误。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "概念与法规陷阱",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "后"
      ]
    },
    {
      "id": 1080,
      "sourceId": "243552",
      "type": "judge",
      "stem": "引出中性线或零线的三相制系统称为三相三线制系统。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "引出中性线或零线的三相制系统是三相四线制，三相三线制无中性线或零线，所以“引出中性线或零线是三相三线制”说法错误。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "电工基础",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "概念与法规陷阱",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "引出中性线或",
        "零线的三相制"
      ]
    },
    {
      "id": 1140,
      "sourceId": "243612",
      "type": "judge",
      "stem": "在安全事故发生后，负有报告职责的人员不报或者谎报事故情况，贻误事故抢救，情节严重的，将被处以罚款或拘留。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "该情况构成不报、谎报安全事故罪，应追究刑事责任，非仅罚款或拘留，故答案为错。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "法规与管理",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "概念与法规陷阱",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "后"
      ]
    },
    {
      "id": 1169,
      "sourceId": "243641",
      "type": "judge",
      "stem": "在电气施工中，必须遵守国家有关安全的规章制度，安装电气线路时应根据实际情况以方便使用者的原则来安装。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电气施工安装线路除遵守安全规章，还需依据电气规范和标准，不能仅以方便使用者原则，否则易留安全隐患。",
      "orig_cat": "其他",
      "b1_chapter": "线路与电缆",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "概念与法规陷阱",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "必须"
      ]
    },
    {
      "id": 225,
      "sourceId": "242697",
      "type": "judge",
      "stem": "单相接地短路是高压电动机最严重的故障。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "高压电动机最严重故障通常是定子绕组相间短路，而非单相接地短路，单相接地短路危害相对小些。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "电机与照明",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "短路"
      ]
    },
    {
      "id": 280,
      "sourceId": "242752",
      "type": "judge",
      "stem": "当通过电阻R的电流I一定时，电阻R消耗的电功率P与电阻R的大小成反比。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "根据公式$P=I^{2}R$，当电流$I$一定时，$P$与$R$成正比，并非成反比，所以该说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "消耗的电功率",
        "的大小成反比"
      ]
    },
    {
      "id": 287,
      "sourceId": "242759",
      "type": "judge",
      "stem": "导体的电阻大小与温度变化无关，在不同温度时，同一导体的电阻相同。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "多数导体电阻随温度变化，温度升高电阻增大，少数如碳等相反，所以同一导体不同温度电阻常不同。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "同一",
        "不同"
      ]
    },
    {
      "id": 288,
      "sourceId": "242760",
      "type": "judge",
      "stem": "导体电阻的大小与导体的长度成反比，与横截面积成正比，并与材料的性质有关。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "导体电阻与长度成正比，与横截面积成反比，题干中“与长度成反比、与横截面积成正比”表述错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "导体电阻的大",
        "小与导体的长"
      ]
    },
    {
      "id": 533,
      "sourceId": "243005",
      "type": "judge",
      "stem": "高压电动机发生单相接地故障后，必须将其切除。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "高压电动机单相接地故障若电容电流小，可继续运行查找故障点，不一定要立即切除。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "电机与照明",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "必须",
        "后"
      ]
    },
    {
      "id": 613,
      "sourceId": "243085",
      "type": "judge",
      "stem": "几个不等值的电阻串联，每个电阻中通过的电流不相等。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "串联电路中各处电流相等，几个不等值电阻串联时，通过每个电阻的电流都相同，所以说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "几个不等值的",
        "每个电阻中通"
      ]
    },
    {
      "id": 1173,
      "sourceId": "243645",
      "type": "judge",
      "stem": "在电阻并联的电路中，电路的端电压U等于各并联电阻的端电压之和。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电阻并联时各电阻两端电压都与电路端电压相等，并非各并联电阻端电压之和等于电路端电压。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "在电阻并联的",
        "电路的端电压"
      ]
    },
    {
      "id": 1178,
      "sourceId": "243650",
      "type": "judge",
      "stem": "在电阻串联的电路中，流过电路的总电流等于各串联电阻上电流之和。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "串联电路中电流处处相等，流过各串联电阻的电流都相同，并非总电流等于各电阻电流之和。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "电动机与电工基础",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "在电阻串联的",
        "流过电路的总"
      ]
    },
    {
      "id": 132,
      "sourceId": "242604",
      "type": "judge",
      "stem": "变压器分单相和三相两种，一般均制成单相变压器以直接满足输配电的要求。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "输配电中三相电应用广泛，一般制成三相变压器满足需求，而非均制成单相变压器，故说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "变压器",
        "一般"
      ]
    },
    {
      "id": 140,
      "sourceId": "242612",
      "type": "judge",
      "stem": "变压器一、二次电流之比与一、二次绕组的匝数比成正比。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "变压器一、二次电流之比与一、二次绕组匝数比成反比，并非成正比，故该说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 141,
      "sourceId": "242613",
      "type": "judge",
      "stem": "变压器油本身绝缘强度比空气小，所以油箱内充满油后，可降低变压器的绝缘强度。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "变压器油绝缘强度比空气大，油箱充满油可增强绝缘性能、散热等，并非降低变压器绝缘强度。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "变压器",
        "后"
      ]
    },
    {
      "id": 241,
      "sourceId": "242713",
      "type": "judge",
      "stem": "当变压器吸湿器内的硅胶受潮到一定程度时，其颜色由白色变为粉红色。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "正常变压器吸湿器内硅胶是蓝色，受潮到一定程度由蓝色变为粉红色，并非白色变粉红。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 745,
      "sourceId": "243217",
      "type": "judge",
      "stem": "配电变压器套管在油箱上排列的顺序，一般从低压侧看，由左向右，三相变压器为高压U-V-W。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "配电变压器套管从低压侧看，由左向右，三相变压器高压排列顺序应为W-V-U，并非U-V-W，所以说法错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "变压器",
        "一般"
      ]
    },
    {
      "id": 763,
      "sourceId": "243235",
      "type": "judge",
      "stem": "全密封变压器一般设有储油柜。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "全密封变压器为实现密封，不与空气接触避免油氧化等问题，通常不设储油柜，所以说法错误。",
      "orig_cat": "电器与设备",
      "b1_chapter": "变压器与互感器",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "变压器运行与保护",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "变压器",
        "一般"
      ]
    },
    {
      "id": 63,
      "sourceId": "242535",
      "type": "judge",
      "stem": "XGN-10型高压开关柜不能用于3kV~10kV系统中作为接受和分配电能之用。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "XGN - 10型高压开关柜可用于3kV~10kV系统，具备接受和分配电能功能，题干说法与事实不符。",
      "orig_cat": "其他",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "3kV",
        "10kV",
        "XGN-10",
        "不能"
      ]
    },
    {
      "id": 64,
      "sourceId": "242536",
      "type": "judge",
      "stem": "XGN-10型开关柜采用的旋转式隔离开关在分闸后旋转刀片不应接地。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "XGN - 10型开关柜旋转式隔离开关分闸后，旋转刀片应可靠接地，以保障检修安全，所以“不应接地”说法错误。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "隔离开关",
        "XGN-10",
        "不应",
        "后"
      ]
    },
    {
      "id": 66,
      "sourceId": "242538",
      "type": "judge",
      "stem": "XGN-10型开关柜的进出线方式只有电缆进出线方式。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "XGN - 10型开关柜进出线方式不只有电缆进出线，还有架空进出线等，所以“只有电缆进出线方式”说法错误。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "XGN-10",
        "只"
      ]
    },
    {
      "id": 565,
      "sourceId": "243037",
      "type": "judge",
      "stem": "隔离开关手动操动机构在操作时，操作质量不受操作人员技术水平的影响。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "隔离开关手动操动机构操作需一定技巧，如合闸力度、速度等，操作人员技术水平会影响操作质量。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "隔离开关"
      ]
    },
    {
      "id": 716,
      "sourceId": "243188",
      "type": "judge",
      "stem": "六氟化硫(SF6)负荷开关一般可使用通用补气设备进行六氟化硫(SF6)气体的补气工作。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "六氟化硫负荷开关补气需用专用补气设备，通用补气设备不能满足其精度、纯度等要求，故该说法错误。",
      "orig_cat": "其他",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "负荷开关",
        "SF6",
        "一般"
      ]
    },
    {
      "id": 1108,
      "sourceId": "243580",
      "type": "judge",
      "stem": "由于检修工作需要，可将六氟化硫(SF6)断路器打开后，将六氟化硫(SF6)气体排入大气中。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "SF6是温室气体，排入大气会加剧温室效应，危害环境，检修时应妥善处理，不能随意排入大气。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "断路器与开关柜",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "断路器",
        "SF6",
        "后"
      ]
    },
    {
      "id": 329,
      "sourceId": "242801",
      "type": "judge",
      "stem": "电力电缆导体屏蔽层的作用是保护电缆免受外界杂质和水分的侵入，以防止外力直接损坏电缆。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "导体屏蔽层作用是均匀导体表面电场，而非保护电缆免受杂质水分侵入及防外力直接损坏，故表述错误。",
      "orig_cat": "电工基础",
      "b1_chapter": "线路与电缆",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "电力电缆导体",
        "屏蔽层的作用"
      ]
    },
    {
      "id": 679,
      "sourceId": "243151",
      "type": "judge",
      "stem": "卡盘的作用是承受电杆的横向力，增加电杆的抗倾覆力，防止电杆下沉。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "卡盘主要作用是增加电杆抗倾覆能力，承受横向力是拉线作用，防止电杆下沉表述也不准确。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "卡盘的作用是",
        "承受电杆的横"
      ]
    },
    {
      "id": 995,
      "sourceId": "243467",
      "type": "judge",
      "stem": "一般情况下，分支终端杆的单横担应装在受电侧。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "一般情况下，分支终端杆单横担应装在拉线侧，而非受电侧，所以“装在受电侧”说法错误。",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 1398,
      "sourceId": "288728",
      "type": "judge",
      "stem": "减少供配电线路的导线截面，是减小电压损耗的有效方法。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "",
      "orig_cat": "线路与敷设",
      "b1_chapter": "线路与电缆",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "电缆与线路",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "减少供配电线",
        "路的导线截面"
      ]
    },
    {
      "id": 115,
      "sourceId": "242587",
      "type": "judge",
      "stem": "变压器并列运行，接线组别相同时，会在变压器相连的低压侧之间产生电压差，形成环流，严重时导致烧坏变压器。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "接线组别相同，变压器高低压侧对应线电压相位相同，不会产生电压差和环流，更不会因此烧坏变压器。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "变压器调压与并列",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "变压器",
        "同时"
      ]
    },
    {
      "id": 127,
      "sourceId": "242599",
      "type": "judge",
      "stem": "变压器电压调整是在变压器低压绕组上抽出适当的分接进行调压。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "变压器电压调整通常是在高压绕组上抽出适当分接调压，因高压绕组电流小，便于操作和设计，而非低压绕组。",
      "orig_cat": "电工基础",
      "b1_chapter": "变压器与互感器",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "变压器调压与并列",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "变压器"
      ]
    },
    {
      "id": 89,
      "sourceId": "242561",
      "type": "judge",
      "stem": "保护接地是指为了保证电气设备在系统正常运行或发生事故情况下能正常工作而进行的接地。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "保护接地是为保障人身安全，防止触电事故，并非保证电气设备正常工作，所以该说法错误。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "接地与接零系统",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "保护接地"
      ]
    },
    {
      "id": 351,
      "sourceId": "242823",
      "type": "judge",
      "stem": "电力系统中性点接地是属于保护接地，它是保证电力系统安全可靠运行的重要条件。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电力系统中性点接地分工作接地和保护接地，并非单纯保护接地，故“属于保护接地”表述错误。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "接地与接零系统",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "中性点",
        "保护接地"
      ]
    },
    {
      "id": 695,
      "sourceId": "243167",
      "type": "judge",
      "stem": "雷电过电压与气象条件无关。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "雷电过电压由雷电产生，雷电形成依赖特定气象条件，如强对流等，所以它与气象条件有关。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "雷电过电压与",
        "气象条件无关"
      ]
    },
    {
      "id": 729,
      "sourceId": "243201",
      "type": "judge",
      "stem": "内部过电压可以分为雷电过电压和大气过电压。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "雷电过电压和大气过电压属外部过电压，内部过电压是系统内部能量变化产生，所以此说法错误。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "防雷与避雷器",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "可以"
      ]
    },
    {
      "id": 486,
      "sourceId": "242958",
      "type": "judge",
      "stem": "对直流回路编号，正极性回路一般编为偶数，负极性回路一般编为奇数。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "直流回路编号规则是正极性回路编奇数，负极性回路编偶数，题干表述与规则不符。",
      "orig_cat": "其他",
      "b1_chapter": "电工基础",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "二次回路与图纸",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 347,
      "sourceId": "242819",
      "type": "judge",
      "stem": "电力系统中互感器仅起到高压隔离的作用。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电力系统中互感器不仅有高压隔离作用，还能将高电压、大电流变换为低电压、小电流，用于测量和保护。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "变压器与互感器",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "互感器",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "仅"
      ]
    },
    {
      "id": 653,
      "sourceId": "243125",
      "type": "judge",
      "stem": "接地电阻测试仪只能测量线路的绝缘电阻。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "接地电阻测试仪主要用于测量接地装置的接地电阻，并非测量线路绝缘电阻，线路绝缘电阻有专门绝缘电阻测试仪测量。",
      "orig_cat": "电工基础",
      "b1_chapter": "接地防雷与过电压",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "接地电阻",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "接地电阻",
        "绝缘电阻",
        "只能"
      ]
    },
    {
      "id": 806,
      "sourceId": "243278",
      "type": "judge",
      "stem": "擅自进入生产、储存易燃易爆危险品场所，因违反了消防安全规定，最高将被处以五百元以下罚款，但不会被拘留。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "擅自进入该场所违反消防规定，依《消防法》，情节严重的不仅可处五百元以下罚款，还可处五日以下拘留。",
      "orig_cat": "安全法规与制度",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "火灾逃生与警示",
      "trap_tags": [
        "🔢背数字",
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "擅自进入生产",
        "储存易燃易爆"
      ]
    },
    {
      "id": 861,
      "sourceId": "243333",
      "type": "judge",
      "stem": "属于I类的移动式电气设备及手持式电动工具，可不安装剩余电流保护装置。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "I类移动式电气设备及手持式电动工具存在触电风险，为保障安全，必须安装剩余电流保护装置，所以该说法错。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "继电保护与二次回路",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "电动工具与手工具",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "类的移动式电",
        "气设备及手持"
      ]
    },
    {
      "id": 555,
      "sourceId": "243027",
      "type": "judge",
      "stem": "隔离开关不允许拉、合电压互感器和避雷器回路。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "隔离开关允许拉、合电压互感器和避雷器回路，因其无电流或电流极小，拉合操作不会产生危险。",
      "orig_cat": "安全防护与急救",
      "b1_chapter": "接地防雷与过电压",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "电压互感器",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "电压互感器",
        "隔离开关",
        "避雷器",
        "不允许"
      ]
    },
    {
      "id": 543,
      "sourceId": "243015",
      "type": "judge",
      "stem": "高压电容器一般不设有出线套管。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "高压电容器通常设有出线套管，它能保证导体与外壳绝缘，让电流安全引出，所以说一般不设是错的。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "电容器与无功",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "一般"
      ]
    },
    {
      "id": 892,
      "sourceId": "243364",
      "type": "judge",
      "stem": "万用表使用后，转换开关可置于任意位置。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "万用表使用后，转换开关不应置于任意位置，需放合适档，如交流电压最高档，避免损坏。",
      "orig_cat": "电器与设备",
      "b1_chapter": "仪表与测量",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "电工仪表",
      "trap_tags": [
        "⚠️反选陷阱",
        "🔍关键词眼"
      ],
      "highlight_terms": [
        "任意",
        "后"
      ]
    },
    {
      "id": 374,
      "sourceId": "242846",
      "type": "judge",
      "stem": "电流互感器一次侧带电时，允许二次线圈开路，在二次回路中允许装设熔断器或隔离开关。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "电流互感器一次侧带电时，二次线圈开路会产生高压，很危险，且二次回路不许装熔断器和隔离开关。",
      "orig_cat": "电器与设备",
      "b1_chapter": "高压开关设备",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "电流互感器",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "电流互感器",
        "隔离开关",
        "熔断器"
      ]
    },
    {
      "id": 506,
      "sourceId": "242978",
      "type": "judge",
      "stem": "反时限过电流保护其动作时间随电流的大小而变化，电流越大动作时间越长，电流越小动作时间越短。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "反时限过电流保护中，电流越大动作时间越短，电流越小动作时间越长，题干描述与实际情况相反。",
      "orig_cat": "电工基础",
      "b1_chapter": "继电保护与二次回路",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "继电保护",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "过电流保护"
      ]
    },
    {
      "id": 770,
      "sourceId": "243242",
      "type": "judge",
      "stem": "人体触电时，人体电阻越小，流过人体的电流就越小，也就越安全。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "根据欧姆定律，电压一定时，人体电阻越小，流过人体电流越大，电流大对人体伤害大，并非越安全。",
      "orig_cat": "电工基础",
      "b1_chapter": "触电急救与电气火灾",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "触电与急救",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "触电"
      ]
    },
    {
      "id": 255,
      "sourceId": "242727",
      "type": "judge",
      "stem": "当电容器内部设有放电电阻时，电容器组可不设放电装置。",
      "images": [],
      "options": [
        "正确",
        "错误"
      ],
      "answer": 1,
      "explanation": "即便电容器内部有放电电阻，其放电能力有限，为保障安全，电容器组仍需专门放电装置。",
      "orig_cat": "电工基础",
      "b1_chapter": "电工基础",
      "zone": "traps",
      "subgroup": "硬核法规刑责与文字陷阱",
      "cluster_key": "验电与接地线",
      "trap_tags": [
        "⚠️反选陷阱"
      ],
      "highlight_terms": [
        "当电容器内部",
        "设有放电电阻"
      ]
    }
  ]
};
