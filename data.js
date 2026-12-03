/**
 * 仙台・銀山溫泉 雙人旅誌 v3.0 — 靜態旅遊資料庫
 * Zero-Build Native Architecture
 */
window.HANDBOOK_DATA = {
  tripMeta: {
    title: '仙台・銀山溫泉',
    subtitle: '5天4夜 雙人行',
    eyebrow: 'SENDAI · MATSUSHIMA · GINZAN ONSEN · 2027',
    startDate: '2027-03-27',
    endDate: '2027-03-31',
    timezone: 'Asia/Tokyo',
    defaultBudgetTwd: 60000,
    defaultFxRate: 0.215,
    citiesLine: '仙台機場 · 仙台車站 · 松島海岸 · 銀山溫泉 · 青葉城',
    members: ['老公', '老婆'],
    hotels: [
      {
        id: 'hotel-east',
        nightsLabel: 'Day 1–2 · 連住 2 晚',
        badge: '仙台站東口直通',
        priceNote: 'NT$ 7,800',
        shortName: '仙台東大都會大飯店',
        name: '仙台東大都會大飯店 (Hotel Metropolitan Sendai East)',
        jpName: 'ホテルメトロポリタン仙台イースト',
        address: '〒980-8487 宮城県仙台市青葉区中央1丁目1-1',
        accessNote: 'JR 仙台站東口 3F 直結，出站即達免淋雨',
        driverPhrase: 'JR仙台駅東口直結の「ホテルメトロポリタン仙台イースト」までお願いします。',
        q: 'ホテルメトロポリタン仙台イースト Hotel Metropolitan Sendai East'
      },
      {
        id: 'hotel-yanadaya',
        nightsLabel: 'Day 3 · 一泊二食',
        badge: '銀山溫泉核心河畔',
        priceNote: 'NT$ 15,000',
        shortName: '銀山溫泉 御宿やなだ屋',
        name: '銀山溫泉 御宿やなだ屋 (Oyado Yanadaya)',
        jpName: '銀山温泉 御宿 やなだ屋',
        address: '〒999-4333 山形県尾花沢市銀山新畑416',
        accessNote: 'JR 大石田站轉乘旅館免費迎送車或銀山花笠號（約 35–40 分）',
        driverPhrase: '尾花沢市の銀山温泉「御宿 やなだ屋」までお願いします。銀山温泉入口の乗降場までお願いします。',
        q: '銀山温泉 御宿 やなだ屋 Yamagata Obanazawa Ginzan Onsen'
      },
      {
        id: 'hotel-roynet',
        nightsLabel: 'Day 4 · 住宿 1 晚',
        badge: '仙台西口步行 4 分',
        priceNote: 'NT$ 2,800',
        shortName: '大和ROYNET飯店 仙台西口 PREMIER',
        name: '大和ROYNET飯店 仙台西口 PREMIER',
        jpName: 'ダイワロイネットホテル仙台西口 PREMIER',
        address: '〒980-0021 宮城県仙台市青葉区中央3丁目7-25',
        accessNote: 'JR 仙台站西口步行 4 分鐘（地下鐵仙台站南 1 出口 1 分鐘）',
        driverPhrase: '仙台駅西口・青葉通沿いの「ダイワロイネットホテル仙台西口 PREMIER」までお願いします。',
        q: 'ダイワロイネットホテル仙台西口 PREMIER Daiwa Roynet Hotel Sendai Nishiguchi Premier'
      }
    ]
  },

  weatherForecast: [
    {
      day: 'Day 1',
      date: '3/27 (六)',
      icon: 'sun-cloud',
      cond: '晴時多雲',
      loc: '仙台機場 SDJ · 仙台車站東口',
      temp: '3° ~ 12°C',
      pop: '降雨 20%'
    },
    {
      day: 'Day 2',
      date: '3/28 (日)',
      icon: 'sun',
      cond: '晴朗微涼',
      loc: '日本三景・松島海岸 · 一番町',
      temp: '4° ~ 13°C',
      pop: '降雨 20%'
    },
    {
      day: 'Day 3',
      date: '3/29 (一)',
      icon: 'snow',
      cond: '多雲偶微雪',
      loc: '山形尾花澤・銀山溫泉（山區寒冷）',
      temp: '-1° ~ 6°C',
      pop: '降雪 40%'
    },
    {
      day: 'Day 4',
      date: '3/30 (二)',
      icon: 'sun-cloud',
      cond: '晴時多雲',
      loc: '銀山溫泉 ➔ 仙台西口・青葉城',
      temp: '3° ~ 13°C',
      pop: '降雨 20%'
    },
    {
      day: 'Day 5',
      date: '3/31 (三)',
      icon: 'sun',
      cond: '晴朗舒適',
      loc: '仙台朝市 · S-PAL · 仙台機場 SDJ',
      temp: '4° ~ 14°C',
      pop: '降雨 15%'
    }
  ],

  transitPlans: {
    outbound: [
      {
        id: 'd3-plan-early',
        code: '方案 ①',
        label: '早班悠閒・大石田吃蕎麥麵',
        recommended: false,
        totalDuration: '約 3h 20m（含午餐）',
        legs: [
          { time: '09:13', place: '仙台站', line: 'JR 仙山線', arrive: '10:29 山形' },
          { time: '10:53', place: '山形站', line: '山形新幹線 つばさ129', arrive: '11:24 大石田' },
          { time: '12:35 / 13:40', place: '大石田站', line: '銀山巴士 或 旅館接駁', arrive: '銀山溫泉' }
        ],
        tip: '大石田站前可悠閒享用尾花澤手打蕎麥麵，再搭 12:35 路線巴士或 13:40「御宿やなだ屋」免費迎送車。',
        applyUpdates: {
          dayIndex: 2,
          trainTime: '09:13–11:24',
          trainTitle: 'JR 仙山線 ➔ 山形新幹線つばさ129 抵達「大石田站」',
          trainNote: '早班方案：09:13 仙台 (仙山線) ➔ 10:29 山形轉乘 10:53 新幹線つばさ129 ➔ 11:24 抵大石田站，可先於站前享用尾花澤手打蕎麥麵。',
          shuttleTime: '13:40–14:20',
          shuttleTitle: '大石田站搭乘「御宿やなだ屋」13:40 迎送車（或 12:35 銀山巴士）',
          shuttleNote: '大石田站出發約 35–40 分鐘抵達銀山溫泉入口，換乘前請再次核對旅館預約班次。'
        }
      },
      {
        id: 'd3-plan-prime',
        code: '方案 ②',
        label: '午班首選・無縫接駁旅館車',
        recommended: true,
        totalDuration: '約 4h 15m（直銜 13:40 接駁）',
        legs: [
          { time: '10:02', place: '仙台站', line: 'JR 仙山線快速', arrive: '11:12 山形' },
          { time: '12:47', place: '山形站', line: 'JR 奧羽本線（或 13:02 新幹線）', arrive: '13:34 大石田' },
          { time: '13:40', place: '大石田站', line: '御宿やなだ屋 免費迎送車', arrive: '14:20 銀山溫泉' }
        ],
        tip: '節奏最剛好！上午不用趕退房，山形站有空檔買點心，出大石田站無縫搭上 13:40 旅館免費迎送車。',
        applyUpdates: {
          dayIndex: 2,
          trainTime: '10:02–13:34',
          trainTitle: 'JR 仙山線快速 ➔ 奧羽本線（或新幹線）至「大石田站」',
          trainNote: '午班首選：10:02 仙台 (仙山線快速) ➔ 11:12 山形，轉 12:47 奧羽本線 ➔ 13:34 抵大石田（亦可搭 13:02 新幹線 13:32 抵）。',
          shuttleTime: '13:40–14:20',
          shuttleTitle: '大石田站搭乘「御宿やなだ屋」13:40 免費迎送巴士',
          shuttleNote: '出大石田站即無縫銜接 13:40 旅館免費迎送車（車程約 35–40 分鐘），抵達後正好辦理 Check-in。'
        }
      },
      {
        id: 'd3-plan-afternoon',
        code: '方案 ③',
        label: '午後慢旅・銜接第二班接駁',
        recommended: false,
        totalDuration: '約 4h 10m（直銜 15:45 接駁）',
        legs: [
          { time: '12:13', place: '仙台站', line: 'JR 仙山線（或山交高速巴士）', arrive: '13:27 山形' },
          { time: '14:49', place: '山形站', line: '山形新幹線 つばさ139', arrive: '15:19 大石田' },
          { time: '15:45', place: '大石田站', line: '御宿やなだ屋 第二班迎送車', arrive: '16:25 銀山溫泉' }
        ],
        tip: '上午可先在仙台站從容吃早午餐與寄行李，午後抵銀山溫泉剛好趕上 16:30 藍調時刻點燈！',
        applyUpdates: {
          dayIndex: 2,
          trainTime: '12:13–15:19',
          trainTitle: 'JR 仙山線 ➔ 山形新幹線つばさ139 至「大石田站」',
          trainNote: '午後班次：12:13 仙台 (仙山線) ➔ 13:27 山形（仙台⇄山形亦可搭山交高速巴士約 65 分），轉 14:49 新幹線 ➔ 15:19 抵大石田。',
          shuttleTime: '15:45–16:25',
          shuttleTitle: '大石田站搭乘「御宿やなだ屋」15:45 第二班迎送車',
          shuttleNote: '約 16:25 抵達銀山溫泉，入住換浴衣後正好迎接 16:30–17:30 夢幻藍調點燈！'
        }
      }
    ],
    returnPlans: [
      {
        id: 'd4-plan-prime',
        code: '回程 ①',
        label: '退房直送・中午順返仙台',
        recommended: true,
        totalDuration: '約 2h 30m（銜接 10:00 退房車）',
        legs: [
          { time: '10:00', place: '銀山溫泉', line: '御宿やなだ屋 退房送迎車', arrive: '10:30 大石田' },
          { time: '10:37', place: '大石田站', line: '山形新幹線 つばさ136', arrive: '11:08 山形' },
          { time: '11:20', place: '山形站', line: 'JR 仙山線快速', arrive: '12:31 仙台' }
        ],
        tip: '轉乘最順暢！中午 12:31 就能回到仙台站放行李、吃午餐，下午逛瑞鳳殿與仙台城跡時間充裕。',
        applyUpdates: {
          dayIndex: 3,
          trainTime: '10:00–12:31',
          trainTitle: '旅館送迎車 ➔ 山形新幹線つばさ136 ➔ 仙山線快速返抵仙台',
          trainNote: '回程首選：10:00 旅館退房送迎車抵大石田 ➔ 10:37 新幹線つばさ136 ➔ 11:08 山形轉 11:20 仙山線快速 ➔ 12:31 抵仙台站。'
        }
      },
      {
        id: 'd4-plan-chill',
        code: '回程 ②',
        label: '銀山多留一會・悠閒備案',
        recommended: false,
        totalDuration: '約 3h 00m（10:55 銀山巴士）',
        legs: [
          { time: '10:55', place: '銀山溫泉', line: '銀山花笠號巴士 (¥1,000)', arrive: '11:28 大石田' },
          { time: '11:32', place: '大石田站', line: 'JR 奧羽本線', arrive: '12:19 山形' },
          { time: '12:39', place: '山形站', line: 'JR 仙山線（或高速巴士）', arrive: '13:52 仙台' }
        ],
        tip: '想在銀山溫泉多喝杯咖啡或拍白雪街景可選此案；山形站東口高速巴士每 15–20 分一班也很彈性。',
        applyUpdates: {
          dayIndex: 3,
          trainTime: '10:55–13:52',
          trainTitle: '銀山花笠號巴士 ➔ JR 奧羽本線 ➔ 仙山線返抵仙台站',
          trainNote: '悠閒備案：10:55 銀山巴士下山 ➔ 11:32 大石田 (奧羽本線) ➔ 12:19 山形轉 12:39 仙山線 ➔ 13:52 抵仙台（山形東口亦可搭高速巴士）。'
        }
      }
    ]
  },

  days: [
    {
      dayIndex: 0,
      label: 'Day 1',
      shortLabel: 'D1',
      dateStr: '3/27',
      fullDate: '2027-03-27',
      weekday: '六',
      themeTitle: '抵達杜之都・炭火牛舌初見',
      routeSummary: '桃園 JX862 ➔ 仙台機場 SDJ ➔ Access 線 ➔ 仙台東大都會 ➔ 牛舌通・AER 展望台',
      items: [
        {
          id: 'd1-1',
          time: '11:50–16:00',
          title: '去程航班 星宇航空 JX862 抵達仙台機場 (SDJ)',
          note: '星宇航空 JX862（桃園 TPE 11:50 起飛 ➔ 仙台 SDJ 16:00 抵達，實際時刻依電子機票為準）。預留入境審查、領行李與前往 2F 連通鐵路車站時間。',
          q: '仙台空港 Sendai Airport',
          flight: true,
          tag: '航班'
        },
        {
          id: 'd1-2',
          time: '16:45–17:15',
          title: '搭乘仙台機場 Access 線前往 JR 仙台站',
          note: '由仙台機場站搭乘「仙台空港アクセス線」直達 JR 仙台站（快速約 17 分鐘、普通約 25 分鐘，單程 ¥660，可刷 Suica / ICOCA）。',
          q: '仙台駅 Sendai Station',
          tag: '通勤'
        },
        {
          id: 'd1-3',
          time: '17:15–17:45',
          title: '仙台東大都會大飯店 Check-in 辦理入住',
          note: '連住兩晚（Day 1–Day 2，NT$7,800）。飯店與 JR 仙台站東口 3 樓直接連通，出剪票口步行 1 分鐘即達，放妥行李後輕鬆出門。',
          q: 'ホテルメトロポリタン仙台イースト Hotel Metropolitan Sendai East',
          tag: '住宿'
        },
        {
          id: 'd1-4',
          time: '18:00–19:30',
          title: '晚餐：仙台站 3F 牛舌通（善治郎／伊達の牛たん／利久）',
          note: '於仙台站 3 樓「牛たん通り」享用炭火厚切牛舌定食＋毛豆奶昔（ずんだシェイク），可從探店清單替換心儀名店。',
          q: '仙台駅 牛たん通り Gyutan Street Sendai Station',
          tag: '美食'
        },
        {
          id: 'd1-5',
          time: '19:30–21:00',
          title: 'AER 31F 免費展望台夜景 ＆ S-PAL 仙台散步',
          note: '步行至仙台站旁 AER 大樓 31 樓展望台免費俯瞰仙台璀璨夜景，順道逛 S-PAL 東館買宵夜草莓回飯店。',
          q: 'AER 展望テラス Sendai AER Observation Terrace',
          tag: '景點'
        }
      ]
    },
    {
      dayIndex: 1,
      label: 'Day 2',
      shortLabel: 'D2',
      dateStr: '3/28',
      fullDate: '2027-03-28',
      weekday: '日',
      themeTitle: '日本三景・松島灣與海味巡禮',
      routeSummary: 'JR 仙石線 ➔ 松島灣遊覽船・五大堂 ➔ 炭烤牡蠣海鮮丼 ➔ 瑞巖寺 ➔ 一番町燒肉',
      items: [
        {
          id: 'd2-1',
          time: '09:00–09:45',
          title: '搭 JR 仙石線前往日本三景「松島海岸站」',
          note: '由 JR 仙台站搭乘仙石線至「松島海岸駅」（車程約 40 分鐘，單程 ¥420）。',
          q: '松島海岸駅 Matsushimakaigan Station',
          tag: '通勤'
        },
        {
          id: 'd2-2',
          time: '10:00–12:00',
          title: '松島灣仁王丸遊覽船 ＆ 五大堂・福浦橋漫步',
          note: '搭遊覽船飽覽松島灣 260 座大小島嶼奇景（約 50 分鐘），下船後散步紅橋造訪千年歷史的「五大堂」。',
          q: '松島 五大堂 Godaido Matsushima',
          tag: '景點'
        },
        {
          id: 'd2-3',
          time: '12:00–13:30',
          title: '午餐：松島魚市場海鮮丼 ＆ 炭烤松島牡蠣',
          note: '3 月底正值宮城松島牡蠣肥美季節，推薦品嚐現烤帶殼牡蠣、牡蠣漢堡與三色海鮮丼。',
          q: '松島さかな市場 Matsushima Fish Market',
          tag: '美食'
        },
        {
          id: 'd2-4',
          time: '13:30–15:30',
          title: '國寶瑞巖寺・圓通院庭園 ＆ 觀瀾亭抹茶看海',
          note: '漫步杉木參道造訪伊達政宗菩提寺「瑞巖寺」，並於松島灣畔茶室喝抹茶配毛豆麻糬。',
          q: '瑞巌寺 Zuiganji Temple Matsushima',
          tag: '景點'
        },
        {
          id: 'd2-5',
          time: '16:00–18:00',
          title: '返回仙台市區・一番町 ＆ クリスロード商店街採買',
          note: '搭仙石線返回仙台站，散步逛 Clis Road 與一番町拱廊街（藥妝、生活雜貨、服飾選物）。',
          q: 'ハピナ名掛丁 クリスロード Sendai Shopping Street',
          tag: '購物'
        },
        {
          id: 'd2-6',
          time: '18:30–20:30',
          title: '晚餐：仙台和牛燒肉（米澤牛／仙台牛）➔ 續住仙台東大都會',
          note: '享用 A5 仙台牛燒肉或仙台名物「芹菜火鍋（せり鍋）」，餐後回仙台東大都會大飯店休息（第 2 晚）。',
          q: '米沢牛焼肉 仔虎 仙台駅前店 Kotora Sendai',
          tag: '美食'
        }
      ]
    },
    {
      dayIndex: 2,
      label: 'Day 3',
      shortLabel: 'D3',
      dateStr: '3/29',
      fullDate: '2027-03-29',
      weekday: '一',
      themeTitle: '銀山溫泉・大正浪漫藍調點燈',
      routeSummary: '仙台站寄大行李 ➔ JR 仙山線/山形新幹線 ➔ 大石田站接駁 ➔ 御宿やなだ屋一泊二食',
      items: [
        {
          id: 'd3-1',
          time: '09:00–09:45',
          title: '仙台東大都會大飯店退房・大件行李寄放',
          note: '銀山溫泉街為石板路與木造台階，強烈建議先將大件行李寄放仙台站置物櫃或送去 Day 4 大和ROYNET寄放，只帶一晚過夜包輕裝上山！',
          q: 'ホテルメトロポリタン仙台イースト Hotel Metropolitan Sendai East',
          tag: '住宿'
        },
        {
          id: 'd3-2',
          time: '10:02–13:34',
          title: 'JR 仙山線快速 ➔ 奧羽本線（或新幹線）至「大石田站」',
          note: '午班首選：10:02 仙台 (仙山線快速) ➔ 11:12 山形，轉 12:47 奧羽本線 ➔ 13:34 抵大石田（亦可於「旅冊 ▸ 住行」一鍵切換其他班次方案）。',
          q: '大石田駅 Oishida Station Yamagata',
          tag: '通勤'
        },
        {
          id: 'd3-3',
          time: '13:40–14:20',
          title: '大石田站搭乘「御宿やなだ屋」13:40 免費迎送巴士',
          note: '請務必事先向「御宿やなだ屋」確認大石田站免費迎送巴士預約班次（車程約 35–40 分鐘）。',
          q: '銀山温泉 バス停 Ginzan Onsen Bus Stop',
          tag: '通勤'
        },
        {
          id: 'd3-4',
          time: '15:00–16:15',
          title: '入住銀山溫泉「御宿やなだ屋 (Oyado Yanadaya)」',
          note: '已預訂一晚（NT$15,000）。位於銀山川中心絕佳位置，僅有 4 間客房的溫馨老舖溫泉旅館，辦理入住後換上浴衣準備散步。',
          q: '銀山温泉 御宿 やなだ屋 Yamagata Obanazawa Ginzan Onsen',
          tag: '住宿'
        },
        {
          id: 'd3-5',
          time: '16:30–18:00',
          title: '銀山溫泉街漫步・和樂足湯・野川豆腐屋 ＆ 藍調時刻點燈',
          note: '傍晚 16:30–17:30 是銀山溫泉最夢幻的「藍調時刻（Blue Hour）」，3 月底殘雪與木造旅館瓦斯燈倒映銀山川，猶如神隱少女場景！',
          q: '銀山温泉 街並み Ginzan Onsen Town',
          tag: '景點'
        },
        {
          id: 'd3-6',
          time: '18:00–21:00',
          title: '御宿やなだ屋 享用尾花澤牛會席晚餐 ＆ 源泉掛流溫泉泡湯',
          note: '於館內享用女將精心準備的山形黑毛和牛「尾花澤牛」與在地山菜會席料理，餐後泡 100% 源泉掛流溫泉徹底療癒。',
          q: '銀山温泉 御宿 やなだ屋 Yamagata Obanazawa Ginzan Onsen',
          tag: '住宿'
        }
      ]
    },
    {
      dayIndex: 3,
      label: 'Day 4',
      shortLabel: 'D4',
      dateStr: '3/30',
      fullDate: '2027-03-30',
      weekday: '二',
      themeTitle: '銀山晨景・青葉山歷史散步',
      routeSummary: '銀山川無人晨景 ➔ 大石田返仙台 ➔ 大和ROYNET仙台西口 ➔ 瑞鳳殿・仙台城跡',
      items: [
        {
          id: 'd4-1',
          time: '08:00–09:50',
          title: '御宿やなだ屋 日式早餐・銀山川無人晨景散步・退房',
          note: '早晨沒有一日遊團客，最適合夫妻兩人在靜謐的銀山溫泉木橋拍合照，約 10:00 搭乘旅館送迎車回大石田站。',
          q: '銀山温泉 御宿 やなだ屋 Yamagata Obanazawa Ginzan Onsen',
          tag: '住宿'
        },
        {
          id: 'd4-2',
          time: '10:00–12:31',
          title: '旅館送迎車 ➔ 山形新幹線つばさ136 ➔ 仙山線快速返抵仙台',
          note: '回程首選：10:00 退房送迎車 ➔ 10:37 新幹線 ➔ 11:08 山形轉 11:20 仙山線快速 ➔ 12:31 抵仙台站（可於「旅冊 ▸ 住行」一鍵切換備案）。',
          q: '仙台駅 Sendai Station',
          tag: '通勤'
        },
        {
          id: 'd4-3',
          time: '13:00–14:00',
          title: '大和ROYNET飯店 仙台西口 PREMIER 寄放行李／辦理入住',
          note: '已預訂第 4 晚（NT$2,800）。位於 JR 仙台站西口步行 4 分鐘（青葉通旁），樓下即有 7-11 與星巴克，逛西口商圈與朝市極為方便！',
          q: 'ダイワロイネットホテル仙台西口 PREMIER Daiwa Roynet Hotel Sendai Nishiguchi Premier',
          tag: '住宿'
        },
        {
          id: 'd4-4',
          time: '14:30–17:30',
          title: '盧葡兒仙台觀光巴士：瑞鳳殿 ＆ 仙台城跡（伊達政宗騎馬像）',
          note: '搭乘復古「るーぷる仙台」巴士造訪桃山建築「瑞鳳殿」與青葉山「仙台城跡」，與伊達政宗騎馬像俯瞰仙台全景。',
          q: '仙台城跡 伊達政宗公騎馬像 Aoba Castle Sendai',
          tag: '景點'
        },
        {
          id: 'd4-5',
          time: '18:00–20:30',
          title: '最後一晚慶祝晚餐：仙台牛舌名店／居酒屋 ＆ 唐吉軻德採買',
          note: '在仙台西口周邊享用極厚牛舌或東北地酒居酒屋，並到驚安殿堂唐吉軻德仙台站西口本店補齊藥妝零食。',
          q: 'ドン・キホーテ 仙台駅西口本店 Don Quijote Sendai West Exit',
          tag: '美食'
        }
      ]
    },
    {
      dayIndex: 4,
      label: 'Day 5',
      shortLabel: 'D5',
      dateStr: '3/31',
      fullDate: '2027-03-31',
      weekday: '三',
      themeTitle: '仙台朝市・滿載伴手禮平安返台',
      routeSummary: '仙台朝市海鮮丼 ➔ S-PAL B1 伴手禮採買 ➔ Access 線 ➔ 星宇 JX863 返台',
      items: [
        {
          id: 'd5-1',
          time: '09:00–10:30',
          title: '仙台朝市巡禮：新鮮海膽生魚片丼・炸可樂餅・當季草莓',
          note: '從大和ROYNET仙台西口步行僅 4 分鐘即達「仙台の台所—仙台朝市」，必吃朝市丼、齊藤惣菜店熱騰騰可樂餅！',
          q: '仙台朝市 Sendai Morning Market',
          tag: '美食'
        },
        {
          id: 'd5-2',
          time: '10:30–11:00',
          title: '大和ROYNET飯店 仙台西口 PREMIER 辦理退房・寄放行李',
          note: '11:00 前完成退房手續，將行李寄放櫃檯後前往仙台車站大樓最後衝刺採買。',
          q: 'ダイワロイネットホテル仙台西口 PREMIER Daiwa Roynet Hotel Sendai Nishiguchi Premier',
          tag: '住宿'
        },
        {
          id: 'd5-3',
          time: '11:00–13:45',
          title: 'S-PAL 仙台百貨 B1 伴手禮大採買 ＆ 午餐',
          note: '一次買齊「菓匠三全 萩之月」、「喜久水庵 毛豆麻糬/喜久福」、「阿部蒲鉾店 烤魚板」（注意含肉製品入境規定）。',
          q: 'エスパル仙台 S-PAL Sendai',
          tag: '購物'
        },
        {
          id: 'd5-4',
          time: '14:00–14:40',
          title: '回飯店領取行李 ➔ 搭仙台機場 Access 線前往仙台機場 (SDJ)',
          note: '建議搭乘 14:15–14:35 左右的仙台空港 Access 線班次（車程 17–25 分鐘），於起飛前 2.5 小時抵達仙台機場辦理報到。',
          q: '仙台空港駅 Sendai Airport Station',
          tag: '通勤'
        },
        {
          id: 'd5-5',
          time: '17:15–20:35',
          title: '返程航班 星宇航空 JX863 起飛返回台灣 (SDJ ➔ TPE)',
          note: '星宇航空 JX863（仙台 SDJ 17:15 起飛 ➔ 桃園 TPE 20:35 抵達，實際時刻依電子機票為準）。逛機場免稅店買最後一波東北限定伴手禮，平安返家！',
          q: '仙台空港 Sendai Airport',
          flight: true,
          tag: '航班'
        }
      ]
    }
  ],

  defaultPlaces: [
    {
      id: 'pl-1',
      name: 'たんや善治郎 仙台站 牛舌通店',
      jpName: 'たんや善治郎 仙台駅 牛たん通り店',
      area: '仙台站',
      category: '牛舌',
      defaultDay: 0,
      defaultTime: '18:00–19:30',
      defaultTag: '美食',
      note: '仙台站 3F 牛舌通超人氣名店，手工鹽味熟成厚切「真中たん」爽脆多汁，附牛尾湯與麥飯。',
      q: 'たんや善治郎 仙台駅 牛たん通り店 Sendai Station'
    },
    {
      id: 'pl-2',
      name: '味太助 本店 (Aji Tasuke)',
      jpName: '旨味太助 本店',
      area: '仙台站',
      category: '牛舌',
      defaultDay: 3,
      defaultTime: '18:00–19:30',
      defaultTag: '美食',
      note: '仙台炭烤牛舌發源初代老舖，僅賣牛舌定食與牛尾湯，炭香濃郁道地（近勾當台公園／一番町）。',
      q: '旨味太助 仙台市青葉区一番町4-4-13'
    },
    {
      id: 'pl-3',
      name: '牛たん料理 閣（米其林必比登）',
      jpName: '牛たん料理 閣 ブランドーム本店',
      area: '仙台站',
      category: '牛舌',
      defaultDay: 3,
      defaultTime: '18:30–20:00',
      defaultTag: '美食',
      note: '米其林必比登推薦傳奇牛舌名店，外酥內粉嫩多汁，招牌「牛舌刺身／生牛舌」入口即化。',
      q: '牛たん料理 閣 ブランドーム本店 仙台市青葉区一番町3-8-14'
    },
    {
      id: 'pl-4',
      name: '米澤牛燒肉 仔虎 仙台站前店',
      jpName: '米沢牛焼肉 仔虎 仙台駅前店',
      area: '仙台站',
      category: '燒肉',
      defaultDay: 1,
      defaultTime: '18:30–20:30',
      defaultTag: '美食',
      note: '位於仙台站西口 HERB SENDAI 8F，一次品嚐米澤牛、仙台牛與山形牛，環境高雅適合夫妻約會（建議預約）。',
      q: '米沢牛焼肉 仔虎 仙台駅前店 仙台市青葉区中央1-6-1'
    },
    {
      id: 'pl-5',
      name: 'ずんだ茶寮 仙台站毛豆奶昔',
      jpName: 'ずんだ茶寮 仙台駅ずんだ小径店',
      area: '仙台站',
      category: '甜點',
      defaultDay: 0,
      defaultTime: '17:45–18:00',
      defaultTag: '美食',
      note: '仙台三大名物之一！香濃香草奶昔融合顆粒感毛豆泥，微甜不膩，出仙台站必喝一杯。',
      q: 'ずんだ茶寮 仙台駅ずんだ小径店 Sendai Station'
    },
    {
      id: 'pl-6',
      name: '松島さかな市場 ＆ 炭烤牡蠣小屋',
      jpName: '松島さかな市場',
      area: '松島',
      category: '海鮮',
      defaultDay: 1,
      defaultTime: '12:00–13:30',
      defaultTag: '美食',
      note: '超過 1,500 種海鮮料理，3 月底正值松島牡蠣肥美期，必吃現烤帶殼牡蠣、牡蠣漢堡與海鮮丼。',
      q: '松島さかな市場 宮城県宮城郡松島町松島普賢堂4-10'
    },
    {
      id: 'pl-7',
      name: '銀山溫泉 野川豆腐屋',
      jpName: '野川とうふや',
      area: '銀山溫泉',
      category: '甜點',
      defaultDay: 2,
      defaultTime: '16:30–17:00',
      defaultTag: '美食',
      note: '銀山川足湯旁百年手作豆腐老店，必吃現點現炸「生揚豆腐（立ち食い豆腐）」，泡著足湯享用超幸福。',
      q: '野川とうふや 山形県尾花沢市銀山新畑427'
    },
    {
      id: 'pl-8',
      name: '銀山溫泉 伊豆の華（古民家蕎麥麵）',
      jpName: '伊豆の華',
      area: '銀山溫泉',
      category: '麵食',
      defaultDay: 2,
      defaultTime: '15:30–16:30',
      defaultTag: '美食',
      note: '銀山溫泉街人氣古民家食堂，招牌「炸茄子蘿蔔泥尾花澤蕎麥麵」與手作溫泉布丁極受好評。',
      q: '伊豆の華 山形県尾花沢市銀山新畑440'
    },
    {
      id: 'pl-9',
      name: '仙台朝市（齊藤惣菜店可樂餅＆海鮮丼）',
      jpName: '仙台朝市 ころっけや',
      area: '仙台站',
      category: '海鮮',
      defaultDay: 4,
      defaultTime: '09:00–10:30',
      defaultTag: '美食',
      note: '距 Day 4 大和ROYNET飯店西口步行僅 4 分鐘！必吃現炸男爵馬鈴薯可樂餅與超澎湃朝市海鮮丼。',
      q: '仙台朝市 宮城県仙台市青葉区中央4-3-28'
    },
    {
      id: 'pl-10',
      name: '菓匠三全「萩の月」＆ 喜久水庵「喜久福」',
      jpName: 'エスパル仙台 本館 B1F おみやげ処',
      area: '仙台站',
      category: '伴手禮',
      defaultDay: 4,
      defaultTime: '11:30–13:00',
      defaultTag: '購物',
      note: 'S-PAL 仙台 B1 必買伴手禮雙冠王：濃郁卡士達蛋糕「萩之月」與冷凍生奶油毛豆大福「喜久福」。',
      q: 'エスパル仙台 本館 B1F 仙台おみやげ処'
    },
    {
      id: 'pl-11',
      name: '仙台東大都會大飯店',
      jpName: 'ホテルメトロポリタン仙台イースト',
      area: '仙台站',
      category: '住宿',
      defaultDay: 0,
      defaultTime: '17:15–17:45',
      defaultTag: '住宿',
      note: 'Day 1–Day 2 下榻飯店（已付 NT$7,800），JR 仙台站東口 3F 直結，房間寬敞且衛浴乾濕分離。',
      q: 'ホテルメトロポリタン仙台イースト Hotel Metropolitan Sendai East'
    },
    {
      id: 'pl-12',
      name: '銀山溫泉 御宿やなだ屋',
      jpName: '銀山温泉 御宿 やなだ屋',
      area: '銀山溫泉',
      category: '住宿',
      defaultDay: 2,
      defaultTime: '15:00–16:00',
      defaultTag: '住宿',
      note: 'Day 3 下榻老舖溫泉旅館（已付 NT$15,000），坐落銀山川核心河畔，一泊二食尾花澤牛會席與源泉掛流湯。',
      q: '銀山温泉 御宿 やなだ屋 Yamagata Obanazawa Ginzan Onsen'
    },
    {
      id: 'pl-13',
      name: '大和ROYNET飯店 仙台西口 PREMIER',
      jpName: 'ダイワロイネットホテル仙台西口 PREMIER',
      area: '仙台站',
      category: '住宿',
      defaultDay: 3,
      defaultTime: '13:00–14:00',
      defaultTag: '住宿',
      note: 'Day 4 下榻飯店（已付 NT$2,800），仙台站西口步行 4 分鐘，近仙台朝市與一番町商圈。',
      q: 'ダイワロイネットホテル仙台西口 PREMIER Daiwa Roynet Hotel Sendai Nishiguchi Premier'
    }
  ],

  expenseCategories: [
    { name: '美食', short: '美食', color: '#C2594A' },
    { name: '交通', short: '交通', color: '#8C7A6B' },
    { name: '購物/伴手禮', short: '購物', color: '#B56E7D' },
    { name: '住宿', short: '住宿', color: '#D49A4A' },
    { name: '機票', short: '機票', color: '#4E7399' },
    { name: '景點/活動', short: '景點', color: '#3E7B60' },
    { name: '網卡/雜支', short: '網卡', color: '#58827C' },
    { name: '其他', short: '其他', color: '#7A8390' }
  ],

  defaultExpenses: [
    {
      id: 'exp-flights',
      title: '星宇航空 台北⇄仙台來回機票（JX862／JX863）',
      amount: 16500,
      currency: 'TWD',
      category: '機票',
      dayTag: '行前',
      note: '星宇航空 2 人來回機票款 NT$ 16,500'
    },
    {
      id: 'exp-hotel-d1d2',
      title: 'Day 1–2 仙台東大都會大飯店（連住 2 晚）',
      amount: 7800,
      currency: 'TWD',
      category: '住宿',
      dayTag: 'D1',
      note: '出站即達免淋雨 NT$ 7,800'
    },
    {
      id: 'exp-hotel-d3',
      title: 'Day 3 銀山溫泉 御宿やなだ屋（住宿 1 晚）',
      amount: 15000,
      currency: 'TWD',
      category: '住宿',
      dayTag: 'D3',
      note: '一泊二食尾花澤牛會席 NT$ 15,000'
    },
    {
      id: 'exp-hotel-d4',
      title: 'Day 4 大和ROYNET飯店 仙台西口 PREMIER（1 晚）',
      amount: 2800,
      currency: 'TWD',
      category: '住宿',
      dayTag: 'D4',
      note: '近仙台朝市 NT$ 2,800'
    }
  ],

  defaultTickets: [
    {
      id: 'tkt-jx862',
      title: '星宇航空 · 去程登機證',
      code: 'STARLUX · JX 862',
      fromCity: '台北',
      fromTime: '11:50 TPE',
      toCity: '仙台',
      toTime: '16:00 SDJ',
      duration: '3h 10m 直達',
      footNote: '2027.03.27 週六 · 2人來回 NT$ 16,500 已購買 ✓'
    },
    {
      id: 'tkt-jx863',
      title: '星宇航空 · 回程登機證',
      code: 'STARLUX · JX 863',
      fromCity: '仙台',
      fromTime: '17:15 SDJ',
      toCity: '台北',
      toTime: '20:35 TPE',
      duration: '4h 20m 直達',
      footNote: '2027.03.31 週三 · 起飛前 2.5 小時至機場報到'
    }
  ],

  phraseCards: [
    {
      id: 'c-1',
      cat: '問候',
      jp: 'すみません、ちょっとお聞きしてもいいですか？',
      tts: 'すみません、ちょっとお聞きしてもいいですか？',
      zh: '不好意思，請問可以請教一下嗎？',
      pron: '斯咪媽線，秋偷 歐ki-ki 希貼摸 いい爹斯咖？'
    },
    {
      id: 'c-2',
      cat: '問候',
      jp: 'ありがとうございます。とても美味しかったです！',
      tts: 'ありがとうございます。とても美味しかったです！',
      zh: '非常謝謝您，真的非常好吃！',
      pron: '阿哩嘎偷 勾扎以媽斯。偷貼摸 歐以希卡塔 爹斯！'
    },
    {
      id: 'c-3',
      cat: '點餐',
      jp: '2名（にめい）です。予約（よやく）していません。',
      tts: '2名です。予約していません。',
      zh: '我們兩位，沒有預約。請問還有位子嗎？',
      pron: '尼妹 爹斯。優呀哭 希貼 以媽線。'
    },
    {
      id: 'c-4',
      cat: '點餐',
      jp: 'おすすめの厚切り牛たん定食（あつぎりぎゅうたんていしょく）はどれですか？',
      tts: 'おすすめの厚切り牛たん定食はどれですか？',
      zh: '請問推薦的「厚切牛舌定食」是哪一個？',
      pron: '歐斯斯妹 諾 阿茲gi哩 牛嘆 貼休哭 挖 兜咧爹斯咖？'
    },
    {
      id: 'c-5',
      cat: '點餐',
      jp: 'お水（みず）を2つお願いします。',
      tts: 'お水を2つお願いします。',
      zh: '麻煩給我們兩杯冰水，謝謝。',
      pron: '歐咪茲 歐 夫塔茲 歐內嘎以希媽斯。'
    },
    {
      id: 'c-6',
      cat: '點餐',
      jp: 'お会計（かいけい）をお願いします。カードで払えますか？',
      tts: 'お会計をお願いします。カードで払えますか？',
      zh: '麻煩結帳。請問可以刷信用卡嗎？',
      pron: '歐開K 歐 歐內嘎以希媽斯。卡兜 爹 哈拉欸媽斯咖？'
    },
    {
      id: 'c-7',
      cat: '購物',
      jp: '免税（めんぜい）手続きはここでできますか？',
      tts: '免税手続きはここでできますか？',
      zh: '請問可以在這邊辦理退稅（免稅）嗎？',
      pron: '免賊 貼茲茲ki 挖 摳摳爹 爹ki媽斯咖？'
    },
    {
      id: 'c-8',
      cat: '購物',
      jp: '常温（じょうおん）で持ち帰れるお土産はどれですか？',
      tts: '常温で持ち帰れるお土産はどれですか？',
      zh: '請問哪一個是可以「常溫帶回國」的伴手禮？',
      pron: '揪翁 爹 摸七卡欸咧嚕 歐咪呀給 挖 兜咧爹斯咖？'
    },
    {
      id: 'c-9',
      cat: '交通',
      jp: '仙台空港アクセス線の乗り場はどこですか？',
      tts: '仙台空港アクセス線の乗り場はどこですか？',
      zh: '請問「仙台機場 Access 線」的搭車月台在哪裡？',
      pron: '先代哭摳 Access 線 諾 諾哩巴 挖 兜摳爹斯咖？'
    },
    {
      id: 'c-10',
      cat: '交通',
      jp: '銀山温泉（ぎんざんおんせん）行きのバス／送迎車乗り場はここですか？',
      tts: '銀山温泉行きのバス、送迎車乗り場はここですか？',
      zh: '請問往「銀山溫泉」的巴士／接駁車是在這裡搭嗎？',
      pron: '銀山翁線 以ki 諾 巴斯／搜給蝦 諾哩巴 挖 摳摳爹斯咖？'
    },
    {
      id: 'c-11',
      cat: '住宿',
      jp: 'チェックイン前ですが、荷物を預かってもらえますか？',
      tts: 'チェックイン前ですが、荷物を預かってもらえますか？',
      zh: '還沒到入住時間，請問可以先寄放行李嗎？',
      pron: 'Check-in 媽欸 爹斯嘎，尼摸茲 歐 阿茲卡貼 摸拉欸媽斯咖？'
    },
    {
      id: 'c-12',
      cat: '住宿',
      jp: '明日の大石田駅（おおいしだえき）までの送迎バスを予約したいです。',
      tts: '明日の大石田駅までの送迎バスを予約したいです。',
      zh: '我們想預約明天前往「大石田站」的旅館送迎巴士。',
      pron: '阿希塔 諾 歐歐以希達欸ki 媽爹諾 搜給巴斯 歐 優呀哭 希泰爹斯。'
    },
    {
      id: 'c-13',
      cat: '身體不適',
      jp: '風邪薬（かぜぐすり）や胃薬（いぐすり）はどこにありますか？',
      tts: '風邪薬や胃薬はどこにありますか？',
      zh: '請問感冒藥或腸胃藥放在哪一區？',
      pron: '卡賊辜斯哩 呀 以辜斯哩 挖 兜摳尼 阿哩媽斯咖？'
    },
    {
      id: 'c-14',
      cat: '身體不適',
      jp: '少し気分が悪いです。ここで少し休んでもいいですか？',
      tts: '少し気分が悪いです。ここで少し休んでもいいですか？',
      zh: '我有一點不舒服，請問可以在這裡稍微休息一下嗎？',
      pron: '斯摳希 ki奔 嘎 哇嚕以爹斯。摳摳爹 斯摳希 呀孫爹摸 いい爹斯咖？'
    }
  ],

  defaultChecklist: [
    { id: 'chk-1', text: '中華民國護照（效期滿 6 個月以上）', done: false },
    { id: 'chk-2', text: 'Visit Japan Web 入境＆海關 QR Code 截圖', done: false },
    { id: 'chk-3', text: '星宇航空 去程 JX862 ／ 回程 JX863 電子機票（已買 NT$16,500）', done: false },
    { id: 'chk-4', text: 'Day 1–2 仙台東大都會大飯店 訂房確認單（已訂 NT$7,800）', done: false },
    { id: 'chk-5', text: 'Day 3 銀山溫泉「御宿やなだ屋」訂房單 ＆ 大石田站接駁預約確認', done: false },
    { id: 'chk-6', text: 'Day 4 大和ROYNET飯店 仙台西口 PREMIER 訂房確認單（已訂 NT$2,800）', done: false },
    { id: 'chk-7', text: '日本東北 eSIM 網卡開通綁定', done: false },
    { id: 'chk-8', text: 'JR 東日本車票／Suica 或 ICOCA 儲值準備', done: false },
    { id: 'chk-9', text: '日圓現金（銀山溫泉小店與巴士多收現金）＆ 海外高回饋信用卡', done: false },
    { id: 'chk-10', text: '行動電源（須隨身攜帶不可托運）＆ 充電線', done: false },
    { id: 'chk-11', text: '保暖防風外套、發熱衣、防滑好走的鞋（3 月底銀山溫泉夜間約 0°C）', done: false },
    { id: 'chk-12', text: '個人常備藥品（腸胃藥、止痛藥、暈車藥、護唇膏與保濕乳液）', done: false }
  ],

  officialLinks: [
    {
      title: 'JR 東日本官方時刻表',
      sub: '仙山線・山形新幹線・奧羽本線最新班次查詢',
      url: 'https://www.jreast-timetable.jp/'
    },
    {
      title: '仙台機場 Access 線時刻表',
      sub: '仙台機場 SDJ ⇄ JR 仙台站最快 17 分鐘直達（單程 ¥660）',
      url: 'https://www.senat.co.jp/timetable'
    },
    {
      title: '銀山溫泉「御宿やなだ屋」官方網站',
      sub: '確認一泊二食須知與大石田站旅館接駁車預約',
      url: 'https://www.yanadaya.com/'
    },
    {
      title: '銀山はながさ号（大石田 ⇄ 銀山溫泉巴士）',
      sub: '尾花澤市營巴士即時時刻與票價（單程 ¥1,000）',
      url: 'https://www.hanagasa-bus-taisho.com/ontime/'
    },
    {
      title: '盧葡兒仙台 (Loople Sendai) 觀光巴士',
      sub: '串聯瑞鳳殿、仙台城跡、大崎八幡宮、定禪寺通（一日券 ¥630）',
      url: 'https://loople-sendai.jp/tw/'
    }
  ],

  emergencyContacts: [
    { name: '日本報警（警察局）', tel: '110', label: '110', urgent: true, note: '緊急事故、防盜與遺失物報案' },
    { name: '救護車 / 消防局', tel: '119', label: '119', urgent: true, note: '突發急病、火警受傷救援' },
    { name: '台北駐日經濟文化代表處', tel: '+81332807811', label: '代表處', urgent: false, note: '東京本處急難救助（轄東北）' },
    { name: '外交部旅外國人急難救助', tel: '00180008850885', label: '急難熱線', urgent: false, note: '日本撥打免付費：001-800-0885-0885' },
    { name: 'JNTO 24 小時醫療熱線', tel: '05038162787', label: '醫療指引', urgent: false, note: '提供中文電話口譯與東北就醫指引' }
  ]
};
