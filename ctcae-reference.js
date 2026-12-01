/* NCI CTCAE v6.0 (2025-07-22), independent adult-oriented Japanese summaries. See original page for full criteria; not JCOG translation. */
(function(root){'use strict';const AE={
  "version": "6.0",
  "source": "https://dctd.cancer.gov/research/ctep-trials/for-sites/adverse-events/ctcae-v6.pdf",
  "checked": "2026-12-01",
  "terms": {
    "skin": [
      "放射線皮膚炎",
      "Dermatitis radiation",
      135,
      [
        "淡い紅斑または乾性落屑",
        "中等度～強い紅斑、主に皮膚の皺・折れ目に限局する斑状湿性落屑、または中等度浮腫",
        "皺・折れ目以外の湿性落屑、または軽微な外傷・擦過による出血",
        "生命危機、皮膚壊死・真皮全層の潰瘍、病変部からの自然出血、または植皮が必要",
        "当該有害事象による死亡"
      ]
    ],
    "lung": [
      "肺臓炎",
      "Pneumonitis",
      282,
      [
        "無症状、診察・検査所見のみ、介入不要",
        "症状あり、医学的介入が必要、または手段的ADL制限",
        "重症、酸素投与が必要、またはセルフケアADL制限",
        "生命を脅かす呼吸障害、または緊急介入（挿管・気管切開等）が必要",
        "当該有害事象による死亡"
      ]
    ],
    "esoph": [
      "食道炎",
      "Esophagitis",
      58,
      [
        "無症状、診察・検査所見のみ、介入不要",
        "症状あり、摂食・嚥下の変化、または経口栄養補助が必要",
        "摂食・嚥下の著明な障害、経管栄養・中心静脈栄養・入院のいずれかが必要",
        "生命危機、または緊急手術が必要",
        "当該有害事象による死亡"
      ]
    ],
    "swallow": [
      "嚥下障害",
      "Dysphagia",
      54,
      [
        "症状はあるが普通食を摂取可能",
        "症状があり摂食・嚥下に変化",
        "摂食・嚥下の著明な障害、経管栄養・中心静脈栄養・入院のいずれかが必要",
        "生命を脅かす状態、または緊急介入が必要",
        "当該有害事象による死亡"
      ]
    ],
    "oral": [
      "口腔粘膜炎",
      "Mucositis oral",
      69,
      [
        "無症状または軽症、介入不要",
        "経口摂取を妨げない中等度疼痛・潰瘍、または食形態変更が必要",
        "強い疼痛、または経口摂取を妨げる",
        "生命を脅かす状態、または緊急介入が必要",
        "当該有害事象による死亡"
      ]
    ],
    "dry": [
      "口腔乾燥",
      "Dry mouth",
      52,
      [
        "乾燥・粘稠唾液などの症状があるが食事の大きな変更なし、または安静時唾液流量 >0.2 mL/min",
        "中等度症状、飲水・軟食等の摂取方法変更、または安静時唾液流量 0.1–0.2 mL/min",
        "十分な経口栄養摂取ができない、経管・中心静脈栄養が必要、または安静時唾液流量 <0.1 mL/min",
        null,
        null
      ]
    ],
    "diarrhea": [
      "下痢",
      "Diarrhea",
      51,
      [
        "便の性状または頻度の変化",
        "治療前より4～6回/日増加、中等度ストーマ排液増加、または手段的ADL制限（便性状・頻度変化とADL制限の組合せも含む）",
        "治療前より7回/日以上増加、入院が必要、ストーマ排液の著増、静脈内介入が必要、またはセルフケアADL制限",
        "生命を脅かす状態、または緊急介入が必要",
        "当該有害事象による死亡"
      ]
    ],
    "proct": [
      "直腸炎",
      "Proctitis",
      73,
      [
        "直腸不快感、介入不要",
        "直腸不快感・血液や粘液排出等、便意切迫・便失禁、医学的介入が必要、または手段的ADL制限",
        "重症、またはセルフケアADL制限",
        "生命を脅かす状態、または緊急介入が必要",
        "当該有害事象による死亡"
      ]
    ],
    "cyst": [
      "非感染性膀胱炎",
      "Cystitis noninfective",
      242,
      [
        "顕微鏡的血尿、頻尿・尿意切迫・排尿痛・夜間尿のわずかな増加、または新たな尿失禁",
        "中等度血尿、頻尿・尿意切迫・排尿痛・夜間尿・尿失禁の中等度増悪、導尿・膀胱洗浄が必要、または手段的ADL制限",
        "肉眼的血尿、輸血・静注薬・入院が必要、または待機的侵襲的介入が必要",
        "生命危機、または緊急侵襲的介入が必要",
        "当該有害事象による死亡"
      ]
    ],
    "freq": [
      "頻尿",
      "Urinary frequency",
      248,
      [
        "症状あり",
        "医学的管理が必要、または手段的ADL制限",
        null,
        null,
        null
      ]
    ],
    "hema": [
      "血尿",
      "Hematuria",
      244,
      [
        "無症状、診察・検査所見のみ、介入不要",
        "症状あり、導尿・膀胱洗浄が必要、または手段的ADL制限",
        "肉眼的血尿、輸血・静注薬・入院が必要、待機的侵襲的介入が必要、またはセルフケアADL制限",
        "生命危機、または緊急侵襲的介入が必要",
        "当該有害事象による死亡"
      ]
    ],
    "retention": [
      "尿閉",
      "Urinary retention",
      249,
      [
        "残尿を伴うが排尿可能、尿道・恥骨上・間欠導尿不要",
        "尿道・恥骨上・間欠導尿が必要、または薬物療法が必要",
        "待機的侵襲的介入が必要、または患側腎の機能・実質の著しい喪失",
        "生命危機、臓器不全、または緊急手術が必要",
        "当該有害事象による死亡"
      ]
    ],
    "obstruction": [
      "尿路閉塞",
      "Urinary tract obstruction",
      249,
      [
        "無症状、診察・検査所見のみ、介入不要",
        "症状あり、水腎症・敗血症・腎機能障害なし、または尿道拡張・尿道/恥骨上カテーテルが必要",
        "水腎症・腎機能障害等の臓器機能異常、または侵襲的介入が必要",
        "生命を脅かす状態、または緊急介入が必要",
        "当該有害事象による死亡"
      ]
    ],
    "lymph": [
      "リンパ浮腫",
      "Lymphedema",
      309,
      [
        "わずかな皮膚肥厚または淡い変色",
        "著明な変色、皮膚の革様変化、乳頭状形成、または手段的ADL制限",
        "重症、またはセルフケアADL制限",
        null,
        null
      ]
    ],
    "plex": [
      "腕神経叢障害",
      "Brachial plexopathy",
      208,
      [
        "軽症、診察・検査所見のみ、または介入不要",
        "中等度症状、または手段的ADL制限",
        "重症、またはセルフケアADL制限",
        null,
        null
      ]
    ],
    "fatigue": [
      "疲労",
      "Fatigue",
      84,
      [
        "休息で軽快",
        "休息で軽快しない、または手段的ADL制限",
        "休息で軽快せずセルフケアADLを制限",
        null,
        null
      ]
    ],
    "nausea": [
      "悪心",
      "Nausea",
      69,
      [
        "食欲低下はあるが食習慣に変化なし",
        "有意な体重減少・脱水・低栄養を伴わない経口摂取低下、または静脈内介入が必要",
        "経口カロリー・水分摂取不足、経管・中心静脈栄養・入院のいずれかが必要",
        null,
        null
      ]
    ],
    "edema": [
      "脳浮腫",
      "Edema cerebral",
      212,
      [
        "画像所見のみ、医学的管理開始なし",
        null,
        "新規発症、ベースラインから悪化、またはステロイド治療開始",
        "生命を脅かす状態、または緊急介入が必要",
        "当該有害事象による死亡"
      ]
    ],
    "necrosis": [
      "中枢神経系壊死",
      "Central nervous system necrosis",
      208,
      [
        "無症状、診察・検査所見のみ、介入不要",
        "中等度症状、または副腎皮質ステロイドが必要",
        "重症、または医学的介入が必要",
        "生命を脅かす状態、または緊急介入が必要",
        "当該有害事象による死亡"
      ]
    ],
    "cog": [
      "認知機能障害",
      "Cognitive disturbance",
      209,
      [
        "軽度認知障害、仕事・学校・生活に支障なし、または専門的教育支援・機器不要",
        "中等度認知障害、仕事・学校・生活に支障があるが自立生活可能、または部分的な専門支援が必要",
        "重度認知障害、または仕事・学校・生活に著しい支障",
        null,
        null
      ]
    ],
    "hair": [
      "脱毛",
      "Alopecia",
      290,
      [
        "通常の毛髪量から50%未満の脱毛、近くでのみ目立つ、髪型変更が必要な場合あり、かつら不要",
        "50%以上の脱毛、他者から明瞭、完全に隠すにはかつら等が必要、心理社会的影響あり",
        null,
        null,
        null
      ]
    ],
    "anc": [
      "好中球数減少",
      "Neutrophil count decreased",
      170,
      [
        "1,000以上 1,500未満 /µL",
        "500以上 1,000未満 /µL",
        "100以上 500未満 /µL",
        "100未満 /µL",
        null
      ]
    ],
    "platelets": [
      "血小板減少",
      "Thrombocytopenia",
      8,
      [
        "75,000以上～基準下限未満 /µL",
        "50,000以上 75,000未満 /µL",
        "10,000以上 50,000未満 /µL、または輸血が必要",
        "10,000未満 /µL、生命危機、または緊急介入が必要",
        "当該有害事象による死亡"
      ]
    ],
    "anemia": [
      "貧血",
      "Anemia",
      4,
      [
        "Hb 10.0以上～基準下限未満 g/dL",
        "Hb 8.0以上 10.0未満 g/dL",
        "Hb 8.0未満 g/dL、または輸血が必要",
        "生命を脅かす状態、または緊急介入が必要",
        "当該有害事象による死亡"
      ]
    ],
    "fn": [
      "発熱性好中球減少症",
      "Febrile neutropenia",
      6,
      [
        null,
        null,
        "ANC 1,000/µL未満、かつ単回体温 >38.3℃ または38℃以上が1時間超持続",
        "生命を脅かす状態、または緊急介入が必要",
        "当該有害事象による死亡"
      ]
    ],
    "ascites": [
      "腹水",
      "Ascites",
      47,
      [
        "無症状、診察・検査所見のみ、介入不要",
        "症状あり、医学的介入または腹水穿刺が必要",
        "重症、またはカテーテル留置が必要",
        "生命危機、または緊急手術が必要",
        "当該有害事象による死亡"
      ]
    ],
    "liver": [
      "肝不全",
      "Hepatic failure",
      95,
      [
        null,
        null,
        "羽ばたき振戦、軽度脳症、薬物性肝障害（Hy's Law）、またはセルフケアADL制限",
        "生命危機、中等度～重度脳症、または昏睡",
        "当該有害事象による死亡"
      ]
    ],
    "bili": [
      "血中ビリルビン増加",
      "Blood bilirubin increased",
      164,
      [
        "正常以下のベースライン：ULN超～1.5倍ULN／高値ベースライン：1.0～1.5倍ベースライン",
        "正常以下：1.5倍超～3倍ULN／高値：1.5倍超～2.5倍ベースライン",
        "正常以下：3倍超～10倍ULN／高値：2.5倍超～10倍ベースライン",
        "正常以下：10倍ULN超／高値：10倍ベースライン超",
        null
      ]
    ],
    "duodenal": [
      "十二指腸潰瘍",
      "Duodenal ulcer",
      54,
      [
        "無症状、診察・検査所見のみ、介入不要",
        "症状あり、医学的介入が必要、または手段的ADL制限",
        "消化管機能の著明な障害、中心静脈栄養、待機的侵襲的介入が必要、またはセルフケアADL制限",
        "生命危機、または緊急手術が必要",
        "当該有害事象による死亡"
      ]
    ],
    "ugi": [
      "上部消化管出血",
      "Upper gastrointestinal hemorrhage",
      81,
      [
        "軽症、介入不要",
        "中等度症状、または介入が必要",
        "入院",
        "生命を脅かす状態、または緊急介入が必要",
        "当該有害事象による死亡"
      ]
    ],
    "hfs": [
      "手足症候群",
      "Palmar-plantar erythrodysesthesia syndrome",
      297,
      [
        "疼痛のない軽微な皮膚変化・皮膚炎（紅斑・浮腫・角化等）",
        "疼痛を伴う皮膚変化（落屑、水疱、出血、亀裂、浮腫、角化等）、または手段的ADL制限",
        "疼痛を伴う高度皮膚変化（同上）、またはセルフケアADL制限",
        null,
        null
      ]
    ],
    "bonepain": [
      "骨痛",
      "Bone pain",
      185,
      [
        "軽度疼痛",
        "中等度疼痛、または手段的ADL制限",
        "強い疼痛、またはセルフケアADL制限",
        null,
        null
      ]
    ],
    "sensory": [
      "末梢性感覚神経障害",
      "Peripheral sensory neuropathy",
      223,
      [
        "軽症",
        "中等度症状、または手段的ADL制限",
        "重症、またはセルフケアADL制限",
        "生命を脅かす状態、または緊急介入が必要",
        null
      ]
    ],
    "fracture": [
      "骨折",
      "Fracture",
      137,
      [
        "無症状、診察・検査所見のみ、介入不要",
        "症状あり転位なし、または固定が必要",
        "重症、転位または骨露出を伴う開放創、手術が必要、またはセルフケアADL制限",
        "生命を脅かす状態、または緊急介入が必要",
        "当該有害事象による死亡"
      ]
    ],
    "hematochezia": [
      "血便（鮮血）",
      "Hematochezia",
      63,
      [
        "軽症、介入不要",
        "中等度症状、または介入が必要",
        "入院",
        "生命を脅かす状態、または緊急介入が必要",
        "当該有害事象による死亡"
      ]
    ],
    "fibrosis": [
      "肺線維化",
      "Pulmonary fibrosis",
      284,
      [
        "低酸素を伴う画像上の線維化が肺容積25%未満",
        "肺高血圧の所見、または低酸素を伴う画像上の線維化25～50%",
        "重度低酸素、右心不全所見、または画像上の線維化50%超～75%",
        "生命危機（循環・肺合併症等）、挿管・人工呼吸が必要、または画像上の線維化75%超かつ高度蜂巣肺",
        "当該有害事象による死亡"
      ]
    ],
    "erectile": [
      "勃起障害",
      "Erectile dysfunction",
      253,
      [
        "勃起頻度・硬度の低下、介入不要",
        "勃起機能低下、薬剤・器具等の介入が必要",
        "勃起機能低下、介入無効、または新規永久陰茎プロテーゼ留置が必要",
        null,
        null
      ]
    ],
    "thyroid": [
      "甲状腺機能低下症",
      "Hypothyroidism",
      31,
      [
        "無症状、診察・検査所見のみ、介入不要",
        "症状あり、甲状腺ホルモン補充開始・増量、または手段的ADL制限",
        "重症、入院が必要、またはセルフケアADL制限",
        "生命を脅かす状態、または緊急介入が必要",
        "当該有害事象による死亡"
      ]
    ],
    "pituitary": [
      "下垂体機能低下症",
      "Hypopituitarism",
      31,
      [
        "無症状または軽症、診察・検査所見のみ、介入不要",
        "中等度、最小限・局所・非侵襲的介入が必要、または手段的ADL制限",
        "重症または医学的に重要だが直ちに生命を脅かさない、入院・入院延長が必要、またはセルフケアADL制限",
        "生命を脅かす状態、または緊急介入が必要",
        "当該有害事象による死亡"
      ]
    ]
  },
  "groups": {
    "prostate": {
      "early": [
        "freq",
        "cyst",
        "retention",
        "diarrhea",
        "proct"
      ],
      "late": [
        "hema",
        "cyst",
        "obstruction",
        "retention",
        "proct",
        "hematochezia",
        "erectile"
      ],
      "common": [
        "fatigue"
      ],
      "note": "排尿痛単独は適切な原典用語で評価。血便は原因確定後に直腸炎などの診断用語を検討。感染、腫瘍、照射前症状との鑑別。"
    },
    "nsclc": {
      "early": [
        "esoph",
        "swallow",
        "lung",
        "skin"
      ],
      "late": [
        "lung",
        "plex",
        "fibrosis",
        "fracture"
      ],
      "common": [
        "fatigue",
        "anc",
        "platelets",
        "anemia",
        "fn"
      ],
      "note": "肺臓炎はRT・薬剤・感染・腫瘍の鑑別。骨折は胸壁近接SBRT等で評価。肺線維化と肺臓炎は別項目。"
    },
    "sclc": {
      "early": [
        "esoph",
        "swallow",
        "lung"
      ],
      "late": [
        "lung",
        "cog",
        "fibrosis"
      ],
      "common": [
        "anc",
        "platelets",
        "anemia",
        "fn",
        "fatigue",
        "nausea"
      ],
      "note": "認知機能はPCI等の脳照射を受ける場合。"
    },
    "breast": {
      "early": [
        "skin",
        "fatigue"
      ],
      "late": [
        "lymph",
        "plex",
        "lung",
        "fibrosis",
        "fracture"
      ],
      "common": [
        "anc",
        "platelets",
        "anemia",
        "fn"
      ],
      "note": "再建合併症・線維化は別項目。血液毒性は併用薬物療法等に応じて評価。"
    },
    "brainmets": {
      "early": [
        "edema",
        "nausea",
        "hair",
        "skin"
      ],
      "late": [
        "necrosis",
        "cog",
        "edema"
      ],
      "common": [
        "fatigue"
      ],
      "note": "腫瘍進行・浮腫・壊死の鑑別。脳浮腫はv6でGrade 2の定義なし。"
    },
    "gbm": {
      "early": [
        "edema",
        "nausea",
        "hair",
        "skin"
      ],
      "late": [
        "necrosis",
        "cog",
        "edema",
        "pituitary"
      ],
      "common": [
        "fatigue",
        "anc",
        "platelets",
        "anemia",
        "fn"
      ],
      "note": "TMZ等の薬物療法による血液毒性も評価。偽増悪と進行を区別。"
    },
    "meningioma": {
      "early": [
        "edema",
        "nausea",
        "hair"
      ],
      "late": [
        "necrosis",
        "cog",
        "edema",
        "pituitary"
      ],
      "common": [
        "fatigue"
      ],
      "note": "脳神経・視機能障害の詳細は原典参照。下垂体機能低下は照射部位に応じて評価。"
    },
    "hcc": {
      "early": [
        "nausea",
        "fatigue",
        "bili"
      ],
      "late": [
        "ascites",
        "liver",
        "bili",
        "duodenal",
        "ugi"
      ],
      "common": [
        "platelets",
        "anemia"
      ],
      "note": "RILDは単一のCTCAE Gradeではなく、治療前肝機能・Child–Pugh/ALBI変化や他の原因と別評価。"
    },
    "pancreas": {
      "early": [
        "nausea",
        "diarrhea",
        "fatigue"
      ],
      "late": [
        "duodenal",
        "ugi"
      ],
      "common": [
        "anc",
        "platelets",
        "anemia",
        "fn"
      ],
      "note": "消化管潰瘍・出血に注意。穿孔・閉塞等は原典の別項目。"
    },
    "esophagus": {
      "early": [
        "esoph",
        "swallow",
        "nausea",
        "skin"
      ],
      "late": [
        "swallow",
        "lung",
        "ugi",
        "fibrosis"
      ],
      "common": [
        "anc",
        "platelets",
        "anemia",
        "fn",
        "fatigue"
      ],
      "note": "食道狭窄、瘻孔、穿孔は個別の原典用語を確認。"
    },
    "rectal": {
      "early": [
        "diarrhea",
        "proct",
        "skin",
        "cyst"
      ],
      "late": [
        "proct",
        "cyst",
        "hema",
        "hematochezia"
      ],
      "common": [
        "hfs",
        "oral",
        "anc",
        "platelets",
        "anemia",
        "fn",
        "nausea"
      ],
      "note": "手足症候群はカペシタビンなどの薬物療法に関連。"
    },
    "headneck": {
      "early": [
        "oral",
        "skin",
        "swallow",
        "dry"
      ],
      "late": [
        "dry",
        "swallow",
        "plex",
        "thyroid"
      ],
      "common": [
        "fatigue",
        "nausea",
        "anc",
        "platelets",
        "anemia",
        "fn"
      ],
      "note": "顎骨壊死、聴力障害などは原典の別項目。"
    },
    "cervix": {
      "early": [
        "diarrhea",
        "proct",
        "cyst",
        "skin"
      ],
      "late": [
        "proct",
        "hema",
        "obstruction",
        "lymph",
        "hematochezia",
        "fracture"
      ],
      "common": [
        "anc",
        "platelets",
        "anemia",
        "fn",
        "nausea"
      ],
      "note": "腟狭窄・瘻孔は別項目。"
    },
    "bladder": {
      "early": [
        "freq",
        "cyst",
        "retention",
        "diarrhea"
      ],
      "late": [
        "hema",
        "obstruction",
        "retention",
        "cyst"
      ],
      "common": [
        "anc",
        "platelets",
        "anemia",
        "fn"
      ],
      "note": "原疾患による血尿と治療関連の血尿を区別。"
    },
    "lymphoma": {
      "early": [
        "skin",
        "oral",
        "esoph",
        "nausea"
      ],
      "late": [
        "lung",
        "dry",
        "plex",
        "thyroid"
      ],
      "common": [
        "anc",
        "platelets",
        "anemia",
        "fn",
        "fatigue",
        "sensory"
      ],
      "note": "照射部位・薬物療法に応じて選択。"
    },
    "bone": {
      "early": [
        "bonepain",
        "skin",
        "nausea",
        "diarrhea"
      ],
      "late": [
        "fracture",
        "necrosis"
      ],
      "common": [
        "fatigue",
        "anc",
        "platelets",
        "anemia"
      ],
      "note": "骨痛は疼痛フレアを含め原因を評価。病的骨折・脊髄圧迫は疾患関連緊急病態としても別評価。中枢神経系壊死は脊髄等の照射時。"
    }
  }
};
if(typeof module!=='undefined'&&module.exports)module.exports=AE;else root.RT_CTCAE=AE;})(typeof window==='undefined'?globalThis:window);
