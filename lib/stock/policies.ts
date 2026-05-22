import { PolicyTheme } from './types'

export const POLICY_THEMES: PolicyTheme[] = [
  {
    id: 'ai-semiconductor',
    title: 'AI・半導体',
    subtitle: '次世代産業の基盤',
    description: '生成AI活用・半導体国内製造強化・TSMC誘致・AI人材育成による経済成長',
    keywords: ['AI', '人工知能', '半導体', 'TSMC', 'ラピダス', '量子コンピュータ'],
    color: 'blue',
    icon: '🤖',
    representativeStocks: [
      { ticker: '6857.T', name: 'アドバンテスト', reason: '半導体テスト装置の世界大手。AI向けHBMテスト需要急増' },
      { ticker: '8035.T', name: '東京エレクトロン', reason: '半導体製造装置の国内最大手。国策支援を受けて国内投資拡大' },
      { ticker: '6920.T', name: 'レーザーテック', reason: 'EUV対応検査装置で世界シェア独占。次世代半導体製造に不可欠' },
      { ticker: '4063.T', name: '信越化学工業', reason: '半導体シリコンウェーハで世界首位。供給安定化の恩恵大' },
    ]
  },
  {
    id: 'gx',
    title: 'グリーン・トランスフォーメーション（GX）',
    subtitle: '脱炭素・エネルギー転換',
    description: '2050年カーボンニュートラル実現。再生可能エネルギー・水素・EV・蓄電池への大規模投資',
    keywords: ['脱炭素', 'GX', '再生エネルギー', '水素', 'EV', '蓄電池', 'カーボンニュートラル'],
    color: 'green',
    icon: '🌿',
    representativeStocks: [
      { ticker: '6501.T', name: '日立製作所', reason: 'エネルギーマネジメント・再エネ関連インフラで国内最大手' },
      { ticker: '6702.T', name: '富士通', reason: 'GXデジタルソリューション・脱炭素支援サービスを展開' },
      { ticker: '5401.T', name: '日本製鉄', reason: '水素還元製鉄など革新的脱炭素技術の開発をリード' },
      { ticker: '7203.T', name: 'トヨタ自動車', reason: 'EV・水素FCV両軸で次世代モビリティをリード' },
    ]
  },
  {
    id: 'defense',
    title: '防衛・安全保障',
    subtitle: '防衛力の抜本的強化',
    description: '防衛費の対GDP2%目標。装備品の国産化・サイバー防衛・宇宙安全保障の強化',
    keywords: ['防衛', '安全保障', '自衛隊', 'サイバー防衛', '装備品', '国産化'],
    color: 'red',
    icon: '🛡️',
    representativeStocks: [
      { ticker: '7011.T', name: '三菱重工業', reason: '防衛装備品の主要メーカー。戦闘機・艦艇を手掛ける' },
      { ticker: '6632.T', name: 'JVCケンウッド', reason: '通信機器・防衛電子機器で防衛省向け安定受注' },
      { ticker: '6814.T', name: '古野電気', reason: '自衛隊向け電子機器・レーダーシステムの実績あり' },
      { ticker: '7012.T', name: '川崎重工業', reason: '潜水艦・ヘリコプターなど幅広い防衛装備を製造' },
    ]
  },
  {
    id: 'digital-gov',
    title: 'デジタル・行政DX',
    subtitle: '行政・社会のデジタル化',
    description: 'デジタル庁主導の行政DX。マイナンバー活用・電子政府・スマートシティ推進',
    keywords: ['DX', 'デジタル化', 'マイナンバー', 'スマートシティ', '行政DX', 'クラウド'],
    color: 'purple',
    icon: '💻',
    representativeStocks: [
      { ticker: '4307.T', name: '野村総合研究所', reason: '官公庁向けITシステム構築・行政DX支援で圧倒的実績' },
      { ticker: '3626.T', name: 'TIS', reason: 'デジタル政府・自治体DX支援を積極展開' },
      { ticker: '9432.T', name: 'NTT', reason: '政府DXインフラ・ネットワーク整備の中核を担う' },
      { ticker: '9433.T', name: 'KDDI', reason: '5G展開・自治体DX支援・スマートシティ事業を推進' },
    ]
  },
  {
    id: 'healthcare',
    title: '医療・介護・ヘルスケア',
    subtitle: '社会保障の持続可能性',
    description: '高齢化対応・医療DX・創薬支援・介護ロボット・予防医療への重点投資',
    keywords: ['医療', '介護', 'ヘルスケア', '創薬', '医療DX', '高齢化', '予防医療'],
    color: 'cyan',
    icon: '🏥',
    representativeStocks: [
      { ticker: '4502.T', name: '武田薬品工業', reason: 'グローバル製薬大手。政府の創薬支援政策の中心的受益者' },
      { ticker: '6869.T', name: 'シスメックス', reason: '体外診断機器の世界大手。医療DX・検査自動化でリード' },
      { ticker: '7741.T', name: 'HOYA', reason: '内視鏡・医療機器分野で国際競争力を持つ' },
      { ticker: '4519.T', name: '中外製薬', reason: 'AI創薬・バイオ医薬品で革新的新薬を開発' },
    ]
  },
  {
    id: 'childcare',
    title: '少子化対策・子育て支援',
    subtitle: '人口減少への対応',
    description: '異次元の少子化対策。育児支援・保育充実・教育費無償化・不妊治療支援への大規模予算配分',
    keywords: ['少子化', '子育て', '保育', '教育', '育児', '人口減少'],
    color: 'pink',
    icon: '👶',
    representativeStocks: [
      { ticker: '2181.T', name: 'テンプホールディングス', reason: '保育・教育施設運営・人材派遣で少子化対策関連需要を取り込む' },
      { ticker: '4751.T', name: 'サイバーエージェント', reason: 'アベマTV等の子ども向けコンテンツ・EdTech分野を強化' },
      { ticker: '9468.T', name: 'KADOKAWA', reason: '教育コンテンツ・学習教材事業で成長' },
      { ticker: '3697.T', name: 'SHIFT', reason: 'IT人材育成・研修事業で人的資本投資の恩恵を受ける' },
    ]
  },
  {
    id: 'tourism',
    title: '観光・インバウンド',
    subtitle: '訪日客2000万人超時代',
    description: '観光立国推進。インバウンド消費拡大・地方観光資源活用・MICE誘致・宿泊施設整備',
    keywords: ['観光', 'インバウンド', '訪日', 'MICE', '地方創生', 'ホテル'],
    color: 'orange',
    icon: '✈️',
    representativeStocks: [
      { ticker: '9603.T', name: 'エイチ・アイ・エス', reason: 'インバウンド・アウトバウンド旅行の大手。訪日客回復で業績急伸' },
      { ticker: '9706.T', name: '日本空港ビルデング', reason: '羽田空港の免税・商業施設運営。インバウンド拡大の直接受益者' },
      { ticker: '9104.T', name: '商船三井', reason: 'クルーズ船事業でインバウンド観光需要を取り込む' },
      { ticker: '6098.T', name: 'リクルートHD', reason: 'じゃらん・ホットペッパーで国内観光・飲食消費を支援' },
    ]
  },
  {
    id: 'economic-security',
    title: '経済安全保障',
    subtitle: 'サプライチェーン強靱化',
    description: '重要物資の国内生産・備蓄強化。重要インフラ防護・先端技術の流出防止',
    keywords: ['経済安保', 'サプライチェーン', '重要物資', 'レアメタル', '食料安全保障'],
    color: 'yellow',
    icon: '🔒',
    representativeStocks: [
      { ticker: '5713.T', name: '住友金属鉱山', reason: 'レアメタル・非鉄金属の国内最大手。資源安保強化の恩恵大' },
      { ticker: '2002.T', name: '日清製粉グループ本社', reason: '食料安全保障政策で国内製粉・食品の安定供給を担う' },
      { ticker: '4004.T', name: '昭和電工マテリアルズ', reason: '半導体材料・化学品の国産化強化に貢献' },
      { ticker: '6479.T', name: 'ミネベアミツミ', reason: '精密部品の国内生産強化。航空機・防衛向けにも展開' },
    ]
  },
  {
    id: 'quantum-fusion',
    title: '量子・核融合',
    subtitle: '次世代エネルギー・情報革命',
    description: '量子コンピュータ・量子通信の社会実装と、核融合発電の早期実用化。国家安全保障・産業競争力の根幹技術として重点投資',
    keywords: ['量子コンピュータ', '量子通信', '核融合', '量子暗号', 'フュージョンエネルギー'],
    color: 'indigo',
    icon: '⚛️',
    representativeStocks: [
      { ticker: '6702.T', name: '富士通', reason: '国産量子コンピュータを開発・商用化。政府・研究機関向け量子クラウドを提供' },
      { ticker: '6701.T', name: 'NEC', reason: '量子暗号通信・量子センシング技術で国内トップ。政府セキュリティ網整備の中核' },
      { ticker: '7013.T', name: 'IHI', reason: '核融合炉の超伝導コイル・ブランケット製造。国際熱核融合実験炉（ITER）に参画' },
      { ticker: '7011.T', name: '三菱重工業', reason: '核融合タービン・発電設備の設計製造。国内核融合産業のリーダー' },
    ]
  },
  {
    id: 'aerospace',
    title: '航空・宇宙',
    subtitle: '宇宙立国・次世代航空',
    description: '宇宙戦略基金1兆円。H3ロケット・月探査・宇宙ビジネス育成・次世代航空機開発で宇宙先進国を目指す',
    keywords: ['宇宙', '人工衛星', 'ロケット', '航空', 'H3', '月探査', 'JAXA'],
    color: 'violet',
    icon: '🚀',
    representativeStocks: [
      { ticker: '7011.T', name: '三菱重工業', reason: 'H3ロケット開発・製造の中核。宇宙防衛・人工衛星打ち上げ事業を展開' },
      { ticker: '7013.T', name: 'IHI', reason: 'ロケットエンジン開発の国内最大手。航空エンジン・宇宙推進システムを製造' },
      { ticker: '7012.T', name: '川崎重工業', reason: '航空機部品・防衛ヘリコプター・宇宙機器を製造。JAXAとの連携深い' },
      { ticker: '6701.T', name: 'NEC', reason: '人工衛星システム・地球観測・宇宙通信インフラを手掛ける' },
    ]
  },
  {
    id: 'content',
    title: 'コンテンツ・クリエイター産業',
    subtitle: '日本文化の経済力化',
    description: 'マンガ・アニメ・ゲームの海外展開加速。2033年コンテンツ海外売上20兆円目標。IP戦略・デジタル配信プラットフォーム整備',
    keywords: ['アニメ', 'マンガ', 'ゲーム', 'IP', 'コンテンツ', 'エンタメ', 'クールジャパン'],
    color: 'sky',
    icon: '🎮',
    representativeStocks: [
      { ticker: '7974.T', name: '任天堂', reason: '世界的ゲームIP（マリオ・ゼルダ等）保有。テーマパーク・映画化でIP収益最大化' },
      { ticker: '7832.T', name: 'バンダイナムコHD', reason: 'ガンダム等の強力IP×ゲーム×玩具でグローバル展開。インバウンド消費も取り込む' },
      { ticker: '9684.T', name: 'スクウェア・エニックスHD', reason: 'FF・ドラクエ等の世界的RPGブランドを保有。次世代ゲーム・メタバース展開' },
      { ticker: '9697.T', name: 'カプコン', reason: 'バイオハザード・モンハン等のIPで世界展開。海外売上比率80%超の純輸出型企業' },
    ]
  },
  {
    id: 'shipbuilding',
    title: '造船・海洋・強靱化',
    subtitle: '海洋国家の産業復権',
    description: '造船能力2035年に1,800万総トンへ倍増（官民1兆円投資）。防災・国土強靱化への集中投資。海洋資源開発の推進',
    keywords: ['造船', '海洋', '防災', '国土強靱化', '洋上風力', '資源開発'],
    color: 'teal',
    icon: '🚢',
    representativeStocks: [
      { ticker: '7011.T', name: '三菱重工業', reason: '大型LNG船・軍艦建造の実績。造船復活戦略の中核企業として国家支援を受ける' },
      { ticker: '7012.T', name: '川崎重工業', reason: 'LNG船・潜水艦・液化水素運搬船を手掛ける。海洋エネルギー輸送にも強み' },
      { ticker: '9101.T', name: '日本郵船', reason: '世界最大級の海運会社。洋上風力設置船・LNG輸送船で脱炭素海洋インフラをリード' },
      { ticker: '9104.T', name: '商船三井', reason: 'LNG・石炭・鉄鉱石の海上輸送大手。クルーズ船・洋上風力事業でも存在感' },
    ]
  },
]
