// ポートフォリオ実績データ（案件ページ型）
// categories: LP / BANNER / ADS / INSTAGRAM / SITE / MOVIE / APP（複数可）
// thumbVideo：{ src, poster } 一覧のサムネイルを動画にする
// pairs：[{ title, single | left/right:{ src|video, tag, cap }, note }] 左右をラインでつなぐ図解
// shots：{ title, note, items:[{ src, cap }] } 対応パターンを並べる
// role / lp / reels / banners / youtube / results は、空なら案件ページに表示しない
// lp.embed：案件ページのSP/PC表示に読み込むLP（本番は works/<フォルダ>/ を指定）
// banners：{ src, w, h, label }  実寸の比率のまま並べて、サイズ展開を見せる
// shorts：{ note, items:[{ src, poster }] }  本編から切り出したリール（ショート版）を横に並べる
// stats：[{ label, value }] 成果の数値（大きく表示）／ process：[文] 制作のポイント
// editions：[{ year, lp, reels, banners, matrix }] 年ごとの版。案件ページで年を切り替えて見せる
// bannerSets：[{ title, note, items:[バナー…] }] バナーを用途ごとに分けて並べる
// matrix：{ cols:[訴求], rows:[{ label:デザイン, cells:[[バナー…], …] }] } デザイン×訴求のABテスト表
// site：{ points:[{ title, issue, action, media }], full:{ pc, sp }, more } サイト改修のビフォーアフター
//   media.type：compare（ドラッグで比較）／pair（改修前・後を並べる）／gallery／img／video
// youtube：{ id, title }  サムネイルを表示し、押したときだけ動画を読み込む
const WORKS = [
 {
  "id": "beaxis-even",
  "title": "BEAXIS × EVEN \"BALANCE CORE TURF\"",
  "client": "BEAXIS × EVEN",
  "year": "2026",
  "categories": [
   "LP",
   "MOVIE",
   "ADS"
  ],
  "img": "shared/thumbs/beaxis-even-balance-core-turf_thumb_sp.webp",
  "desc": "BEAXISとEVENの別注モデル「BALANCE CORE TURF」の発売に合わせて、特集LPとリール動画を制作。リール動画は広告としても配信。",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/beaxis-even-balance-core-turf/",
   "pages": [
    "shared/media/lp/lp01.webp",
    "shared/media/lp/lp02.webp",
    "shared/media/lp/lp03.webp",
    "shared/media/lp/lp04.webp",
    "shared/media/lp/lp05.webp",
    "shared/media/lp/lp06.webp",
    "shared/media/lp/lp07.webp",
    "shared/media/lp/lp08.webp",
    "shared/media/lp/lp09.webp"
   ],
   "embed": "works/beaxis-even-balance-core-turf/index.html"
  },
  "role": [
   "全体構成案",
   "台本",
   "ディレクション"
  ],
  "reels": [
   {
    "src": "shared/media/beaxis-even-reel.mp4",
    "poster": "shared/media/beaxis-even-reel-poster.jpg",
    "note": "広告としても配信"
   }
  ],
  "ads": [],
  "results": []
 },
 {
  "id": "styleeven-caddybag-cover",
  "title": "StyleEVEN キャディバッグカバー リール広告",
  "client": "StyleEVEN",
  "year": "2026",
  "categories": [
   "MOVIE",
   "ADS",
   "INSTAGRAM"
  ],
  "img": "shared/media/styleeven/styleeven-reel-b-poster.jpg",
  "desc": "キャディバッグカバーのリール動画3本を制作し、広告として配信・運用。",
  "role": [
   "構成案",
   "台本",
   "ディレクション",
   "広告運用"
  ],
  "reelsNote": "3本とも広告としても配信",
  "reels": [
   {
    "src": "shared/media/styleeven/styleeven-reel-a.mp4",
    "poster": "shared/media/styleeven/styleeven-reel-a-poster.jpg"
   },
   {
    "src": "shared/media/styleeven/styleeven-reel-b.mp4",
    "poster": "shared/media/styleeven/styleeven-reel-b-poster.jpg"
   },
   {
    "src": "shared/media/styleeven/styleeven-reel-c.mp4",
    "poster": "shared/media/styleeven/styleeven-reel-c-poster.jpg"
   }
  ],
  "stats": [
   {
    "label": "CV",
    "value": "217件"
   },
   {
    "label": "CPA",
    "value": "¥1,639"
   },
   {
    "label": "ROAS",
    "value": "691%"
   }
  ],
  "results": [
   "約5ヶ月間でCV217件・CPA¥1,639・ROAS691%を達成。"
  ]
 },
 {
  "id": "even-summer-jumbo-fukubox",
  "title": "EVEN 真夏のジャンボ福BOX",
  "client": "EVEN",
  "year": "2025–2026",
  "categories": [
   "LP",
   "BANNER",
   "MOVIE"
  ],
  "img": "shared/thumbs/even-summer-jumbo-fukubox-2026_26summer_fukubox_1080-1350.webp",
  "desc": "数量限定の夏の福袋キャンペーン。2025年・2026年と2年続けて担当。",
  "editions": [
   {
    "year": "2026",
    "lp": {
     "url": "https://yuri2205fu.github.io/yuri-portfolio/works/even-summer-jumbo-fukubox-2026/",
     "embed": "works/even-summer-jumbo-fukubox-2026/index.html"
    },
    "bannerSets": [
     {
      "title": "LP導線バナー",
      "note": "サイトからLPへ誘導するKV（スマホ・PC）",
      "items": [
       {
        "src": "works/even-summer-jumbo-fukubox-2026/assets/26summer_fukubox_1080-1350.webp",
        "w": 1080,
        "h": 1350,
        "label": "SP"
       },
       {
        "src": "works/even-summer-jumbo-fukubox-2026/assets/1920-720_960x.jpg",
        "w": 1920,
        "h": 720,
        "label": "PC"
       }
      ]
     }
    ],
    "bannerNote": "3パターンを制作し、それぞれ縦長（9:16）と正方形（1:1）を用意",
    "matrix": {
     "title": "広告バナー（パターン × サイズ）",
     "cols": [
      "縦長（1080×1920）",
      "正方形（1080×1080）"
     ],
     "rows": [
      {
       "label": "パターン1（ゴールド×キャディバッグ）",
       "cells": [
        [
         {
          "src": "shared/media/jumbo/2026_A2_941x1672.webp",
          "w": 1080,
          "h": 1920
         }
        ],
        [
         {
          "src": "shared/media/jumbo/2026_A2_1254x1254.webp",
          "w": 1080,
          "h": 1080
         }
        ]
       ]
      },
      {
       "label": "パターン2（ゴールドの文字組み）",
       "cells": [
        [
         {
          "src": "shared/media/jumbo/2026_B2_941x1672.webp",
          "w": 1080,
          "h": 1920
         }
        ],
        [
         {
          "src": "shared/media/jumbo/2026_A3_1254x1254.webp",
          "w": 1080,
          "h": 1080
         }
        ]
       ]
      },
      {
       "label": "パターン3（プールサイド×白箱）",
       "cells": [
        [
         {
          "src": "shared/media/jumbo/2026_beach_941x1672.webp",
          "w": 1080,
          "h": 1920
         }
        ],
        [
         {
          "src": "shared/media/jumbo/2026_beach_1254x1254.webp",
          "w": 1080,
          "h": 1080
         }
        ]
       ]
      }
     ]
    },
    "order": [
     "matrix",
     "bannerSets"
    ]
   },
   {
    "year": "2025",
    "bannerNote": "デザイン2パターン × 訴求2パターンで制作し、それぞれ縦長（9:16）と正方形（1:1）を用意",
    "matrix": {
     "cols": [
      "訴求① お得感（30万円で50万円相当）",
      "訴求② 選べるコース・ハズレなし"
     ],
     "rows": [
      {
       "label": "デザインA（ブルー）",
       "cells": [
        [
         {
          "src": "shared/media/jumbo/2025_A-blue_value_1080x1920.webp",
          "w": 1080,
          "h": 1920
         },
         {
          "src": "shared/media/jumbo/2025_A-blue_value_1080x1080.webp",
          "w": 1080,
          "h": 1080
         }
        ],
        [
         {
          "src": "shared/media/jumbo/2025_A-blue_course_1080x1920.webp",
          "w": 1080,
          "h": 1920
         },
         {
          "src": "shared/media/jumbo/2025_A-blue_course_1080x1080.webp",
          "w": 1080,
          "h": 1080
         }
        ]
       ]
      },
      {
       "label": "デザインB（ブラック×ゴールド）",
       "cells": [
        [
         {
          "src": "shared/media/jumbo/2025_B-black_value_1080x1920.webp",
          "w": 1080,
          "h": 1920
         },
         {
          "src": "shared/media/jumbo/2025_B-black_value_1080x1080.webp",
          "w": 1080,
          "h": 1080
         }
        ],
        [
         {
          "src": "shared/media/jumbo/2025_B-black_course_1080x1920.webp",
          "w": 1080,
          "h": 1920
         },
         {
          "src": "shared/media/jumbo/2025_B-black_course_1080x1080.webp",
          "w": 1080,
          "h": 1080
         }
        ]
       ]
      }
     ]
    },
    "reels": [
     {
      "src": "shared/media/jumbo/jumbo-2025-reel.mp4",
      "poster": "shared/media/jumbo/jumbo-2025-reel-poster.jpg",
      "note": "担当：構成案・台本・ディレクション"
     }
    ]
   }
  ],
  "role": [
   "ディレクション",
   "ワイヤーフレーム作成"
  ]
 },
 {
  "id": "funqten-ec-renewal",
  "title": "FUNQTEN ECサイト改修",
  "client": "FUNQ（EVEN／ランドネ／PEAKS／Bicycle Club）",
  "year": "2025–2026",
  "categories": [
   "SITE"
  ],
  "img": "shared/media/site/thumb_mockup.webp",
  "desc": "4つのIP（雑誌・WEBメディア）が運営するECサイトの改修。改修前はコンテンツが少なく、商品サムネイルが規則正しく並び続ける構成で、ユーザーの集中が途切れやすいと考えた。バナーやアイコンで視覚的な変化をつけ、思わずタップしたくなる・タップしやすい、動きのあるサイトを目指した。",
  "role": [
   "要件定義",
   "画面遷移図",
   "ワイヤーフレーム",
   "UI/UXデザイン",
   "制作会社とのやりとり",
   "スケジュール管理"
  ],
  "site": {
   "points": [
    {
     "title": "ファーストビューを、いま届けたい情報の場所に",
     "issue": "FVが雑誌の表紙で、商品を買いに来た人にキャンペーンや新商品を伝えられていなかった。",
     "action": "FVをバナーのスライダーに変え、サイト上の新しい情報を最初に届けられるようにした。",
     "media": {
      "type": "compare",
      "before": "shared/media/site/p1_before_pc.webp",
      "after": "shared/media/site/p1_after_pc.webp"
     }
    },
    {
     "title": "探し方を整理したナビゲーション",
     "issue": "「雑誌で探す」と「ブランドで探す」の中身も遷移先も同じで、カテゴリで横断して探す手段がなかった。",
     "action": "カテゴリを新設し、アイテムを横断で見られるようにした。ブランドは各メディアの取扱いブランドを一括表示。「雑誌」「ブランド」の表現は「メディア」に統一し、見たい雑誌の商品に絞ったメディアTOPへ遷移する形に。各IPが専門にしているアクティビティのメニューも新設した。",
     "media": {
      "type": "gallery",
      "items": [
       {
        "src": "shared/media/site/p2_after_menu_categories.webp",
        "cap": "CATEGORIES"
       },
       {
        "src": "shared/media/site/p2_after_menu_media.webp",
        "cap": "MEDIA"
       },
       {
        "src": "shared/media/site/p2_after_menu_activity.webp",
        "cap": "ACTIVITY"
       }
      ]
     }
    },
    {
     "title": "タップしたくなるカテゴリアイコン",
     "issue": "商品サムネイルが続くだけで、目的のアイテムへの入口がなかった。",
     "action": "商品カテゴリを写真のアイコンで並べ、タップしたくなる・タップしやすい入口をトップページに新設した。",
     "media": {
      "type": "img",
      "src": "shared/media/site/p2_after_category_icons.webp"
     }
    },
    {
     "title": "「読む・知る・買う」をつなぐ",
     "issue": "趣味雑誌とWEBメディアが運営するECなのに、WEB記事とのストーリーが見えなかった。",
     "action": "ShopifyにWEB記事の情報を紐づけて表示。編集者が書いた紹介記事と商品、WEBメディアとECサイトのつながりを見せ、「読む」「知る」「買う」のサイクルを目指した。",
     "media": {
      "type": "pair",
      "before": "shared/media/site/p3_before_pc.webp",
      "after": "shared/media/site/p3_after_pc.webp"
     }
    },
    {
     "title": "動画バナーのセクションを新設",
     "action": "トップページの中ほどに、動画バナーを表示するセクションを新設した。",
     "media": {
      "type": "video",
      "src": "shared/media/site/p4_video_banner.mp4",
      "poster": "shared/media/site/p4_video_banner-poster.jpg"
     }
    },
    {
     "title": "SPメニューの見直し",
     "action": "メニューを開いてすぐ、検索・ログイン・会員登録・お気に入りに届くようにし、項目は新しいナビゲーションの構成に合わせた。",
     "media": {
      "type": "pair",
      "narrow": true,
      "before": "shared/media/site/p5_before_sp_menu.webp",
      "after": "shared/media/site/p5_after_sp_menu.webp"
     }
    }
   ],
   "full": {
    "pc": {
     "before": "shared/media/site/full_before_pc.webp",
     "after": "shared/media/site/full_after_pc.webp"
    },
    "sp": {
     "before": "shared/media/site/full_before_sp.webp",
     "after": "shared/media/site/full_after_sp.webp"
    }
   },
   "more": "",
   "extra": [
    {
     "label": "メディアTOP（EVEN／ランドネ／PEAKS／Bicycle Club）",
     "points": [
      {
       "title": "商品が並ぶだけのページを、買い物が楽しくなるページに",
       "issue": "メディアによっては商品サムネイルが8点並ぶだけで、買い物のワクワク感を演出できていなかった。",
       "action": "メディアごとにFVを出し分けられるようにし、特集・ランキング・動画バナー・記事・Instagram連携などのセクションを追加してページを拡充した。",
       "media": {
        "type": "scrollpair",
        "before": "shared/media/site/m1_before_randonnee.webp",
        "after": "shared/media/site/m1_after_randonnee.webp",
        "cap": "ランドネのメディアTOP"
       }
      },
      {
       "title": "商品の並びを横スライダーに",
       "issue": "商品が規則正しく並ぶグリッドが続き、スクロールが長くなっていた。",
       "action": "横にスワイプして見るスライダーに変更。動きのある体験にしつつ、縦のスクロール量を短くした。",
       "media": {
        "type": "pair",
        "stack": true,
        "before": "shared/media/site/m2_before_newitems.webp",
        "after": "shared/media/site/m2_after_newarrival.webp"
       }
      }
     ]
    },
    {
     "label": "商品一覧のサムネイル",
     "points": [
      {
       "title": "SPファーストのサムネイルに",
       "action": "スマホでの見え方を基準にサムネイルを作り直した。",
       "bullets": [
        "縦横比を4:5に変更し、表示面積を25%拡大",
        "品番・ブランド名・商品名がひと続きになっていたタイトルを、ブランドと商品名に分けて表示。品番は商品ページへ移動"
       ],
       "media": {
        "type": "pair",
        "narrow": true,
        "before": "shared/media/site/t_before_thumb.webp",
        "after": "shared/media/site/t_after_thumb.webp"
       }
      },
      {
       "title": "カラーバリエーションを一覧で切り替え",
       "action": "サムネイルの下にカラーバリエーションを並べ、タップでメイン画像が切り替わるようにした。商品ページに移らなくても色を見比べられる、直感的な操作に。",
       "media": {
        "type": "video",
        "narrow": true,
        "src": "shared/media/site/t_color_switch.mp4",
        "poster": "shared/media/site/t_color_switch-poster.jpg"
       }
      }
     ]
    },
    {
     "label": "商品ページ",
     "points": [
      {
       "title": "回遊の入口を増やす",
       "action": "商品ページの構成を見直し、ほかの商品へ移りやすくした。",
       "bullets": [
        "商品名の上にブランドへのリンクを設置",
        "パンくずリストを設置",
        "レビュー機能を実装",
        "「最近見た商品」を追加"
       ],
       "media": {
        "type": "scrollpair",
        "before": "shared/media/site/pdp_before_sp.webp",
        "after": "shared/media/site/pdp_after_sp.webp",
        "cap": "商品ページ（SP）"
       }
      },
      {
       "title": "商品ページに動画を挿入",
       "action": "商品ごとに動画を挿入できるようにした。動画の有無でON/OFFを切り替えられる仕様。",
       "media": {
        "type": "video",
        "narrow": true,
        "src": "shared/media/site/pdp_video.mp4",
        "poster": "shared/media/site/pdp_video-poster.jpg"
       }
      },
      {
       "title": "商品情報をアコーディオンで整理",
       "issue": "説明・サイズ・素材などが縦に長く続き、見たい情報を探しにくく、スクロール量も多かった。",
       "action": "情報を5つのアコーディオンに分け、見たい情報の見つけやすさを上げつつ、スクロール量を減らした。",
       "media": {
        "type": "tabs",
        "items": [
         {
          "label": "Description",
          "kind": "video",
          "src": "shared/media/site/acc_description.mp4",
          "poster": "shared/media/site/acc_description-poster.jpg",
          "note": "アコーディオン内に表示枠を設け、長い文章を書いても枠内に収まる仕様。"
         },
         {
          "label": "Size",
          "kind": "video",
          "src": "shared/media/site/acc_size.mp4",
          "poster": "shared/media/site/acc_size-poster.jpg",
          "note": "サイズ表の幅をサイトに合わせたうえで絵型を表示し、直感的にサイズを把握できるように。下部のサイズボタンを押すと、絵型の数値がそのサイズに連動して切り替わる。"
         },
         {
          "label": "Detail",
          "kind": "img",
          "src": "shared/media/site/acc_detail.webp",
          "note": "品番・モデル情報・素材などをまとめて、商品情報を整理。"
         },
         {
          "label": "Gallery",
          "kind": "video",
          "src": "shared/media/site/acc_gallery.mp4",
          "poster": "shared/media/site/acc_gallery-poster.jpg",
          "note": "SPではサブ画像の後ろにある画像を見るまでの操作が長かったため、同じ画像をGalleryにまとめた。タップでモーダル表示し、拡大して確認できる。"
         },
         {
          "label": "Shipping",
          "kind": "img",
          "src": "shared/media/site/acc_shipping.webp",
          "note": "送料無料になる金額と、出荷までの目安を記載。"
         }
        ]
       }
      }
     ]
    }
   ]
  },
  "tools": [
   "Figma"
  ],
  "stats": [
   {
    "label": "CVR（改修前比）",
    "value": "1.3倍"
   },
   {
    "label": "エンゲージメント率",
    "value": "+15pt"
   }
  ]
 },
 {
  "id": "description-studio",
  "title": "Description Studio",
  "client": "社内業務ツール",
  "year": "2026",
  "categories": [
   "APP"
  ],
  "img": "shared/media/apps/ds_thumb.webp",
  "desc": "フォームに商品情報を入力するだけで、デザインされたShopify商品ページ用のHTMLを生成できる業務改善アプリ。AIを用いて開発。",
  "role": [
   "企画",
   "設計",
   "開発（AI活用）"
  ],
  "process": [
   "動画の挿入に対応。リールやYouTube用に制作した動画を、そのまま商品ページに入れられる",
   "アイコンの変更など、商品ごとに柔軟に調整できるよう設計",
   "コードを直接触らずに作れるため、ヒューマンエラーを削減",
   "画面右側はプレビュー。フォームの入力がリアルタイムで反映され、仕上がりを確認しながら作業できる"
  ],
  "pairs": [
   {
    "title": "入力フォームと商品ページの対応",
    "single": "shared/media/apps/ds_link.webp",
    "note": "左のフォームの各項目（2〜6）が、右の商品ページのどこに出るかを番号でつないでいます。入力した内容が、そのままデザインされた説明欄になります。"
   },
   {
    "title": "サイズ表・サイズ画像",
    "afterSite": true,
    "left": {
     "src": "shared/media/apps/ds_form_size.webp",
     "tag": "入力フォーム",
     "cap": "③ Size（サイズ表・サイズ画像）"
    },
    "right": {
     "video": "shared/media/site/acc_size.mp4",
     "poster": "shared/media/site/acc_size-poster.jpg",
     "tag": "商品ページ",
     "cap": "反映後のSize"
    },
    "note": "採寸値を入れるとサイズ表を自動で生成。サイズ画像の絵型は、下のサイズボタンと連動して切り替わります。"
   },
   {
    "title": "Gallery（画像一覧）",
    "afterSite": true,
    "left": {
     "src": "shared/media/apps/ds_form_gallery.webp",
     "tag": "入力フォーム",
     "cap": "⑤ Gallery（画像一覧）"
    },
    "right": {
     "video": "shared/media/site/acc_gallery.mp4",
     "poster": "shared/media/site/acc_gallery-poster.jpg",
     "tag": "商品ページ",
     "cap": "反映後のGallery"
    },
    "note": "バリエーション画像をアコーディオンに格納。タップするとモーダルで表示され、拡大して確認できます。"
   }
  ],
  "site": {
   "fullLabel": "商品ページのビフォーアフター",
   "tags": [
    "導入前",
    "導入後"
   ],
   "full": {
    "pc": {
     "before": "shared/media/apps/ds_before_pc.webp",
     "after": "shared/media/apps/ds_after_pc.webp"
    },
    "sp": {
     "before": "shared/media/apps/ds_before_sp.webp",
     "after": "shared/media/apps/ds_after_sp.webp"
    }
   }
  }
 },
 {
  "id": "size-visualizer",
  "title": "SIZE VISUALIZER",
  "client": "社内業務ツール",
  "year": "2026",
  "categories": [
   "APP"
  ],
  "img": "shared/media/apps/sv_thumb.webp",
  "desc": "採寸をわかりやすく伝える、視覚的でインタラクティブなサイズチャート作成アプリ。フォームに採寸データを入力すると、商品カテゴリに合わせた絵型に採寸値が反映され、画像としてダウンロードできる。AIを用いて開発。",
  "role": [
   "企画",
   "設計",
   "開発（AI活用）"
  ],
  "process": [
   "絵型の変更に加え、あらかじめ登録した商品カテゴリのプリセットに、任意のカテゴリを追加・変更できる",
   "書き出した画像のURLを Description Studio のサイズ画像に入れると、商品ページのサイズ表にそのまま適用できる"
  ],
  "shots": {
   "title": "様々な商品カテゴリーに対応",
   "note": "カテゴリごとの絵型に、入力した採寸値が入ります。",
   "items": [
    {
     "src": "shared/media/apps/sv_hoodie.webp",
     "cap": "フーディー"
    },
    {
     "src": "shared/media/apps/sv_jacket.webp",
     "cap": "ジャケット"
    },
    {
     "src": "shared/media/apps/sv_pants.webp",
     "cap": "パンツ"
    },
    {
     "src": "shared/media/apps/sv_tee.webp",
     "cap": "半袖Tシャツ"
    }
   ]
  },
  "pairs": [
   {
    "title": "Description Studio との連携",
    "left": {
     "src": "shared/media/apps/ds_form_size.webp",
     "tag": "Description Studio",
     "cap": "サイズ画像の欄に、書き出した画像のURLを入れる"
    },
    "right": {
     "src": "shared/media/apps/sv_jacket.webp",
     "tag": "商品ページ",
     "cap": "サイズボタンで絵型が切り替わる"
    },
    "note": "SIZE VISUALIZER で作った画像を、Description Studio に入れるだけで商品ページのサイズ表に反映されます。"
   }
  ]
 },
 {
  "id": "even-japan-open-collection",
  "title": "日本オープン記念 Hurley / muta MARINE 別注",
  "client": "EVEN × Hurley / muta MARINE",
  "year": "2026",
  "categories": [
   "LP",
   "BANNER",
   "MOVIE"
  ],
  "img": "shared/thumbs/even-japan-open-collection_sp_pattern5_v6_1080x1350_7d1ad825-5417-412f-a98c-1dd2712e40a9.webp",
  "desc": "日本オープンゴルフ選手権を記念した、Hurley・muta MARINEとの別注コレクションの特集ページ、バナー、リール動画を制作。",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/even-japan-open-collection/"
  },
  "role": [
   "デザイン",
   "構成",
   "AIディレクション",
   "編集"
  ],
  "process": [
   "キャディバッグは商品画像をもとに3D化し、回転する映像を生成",
   "ゴルフコースのドローン俯瞰、ゴルファーのスイング、ドライバーのインパクトの超接写は、AI生成で素材を作成",
   "編集はCapCutで手作業"
  ],
  "reels": [
   {
    "src": "shared/media/japan-open/japan-open-reel.mp4",
    "poster": "shared/media/japan-open/japan-open-reel-poster.jpg"
   }
  ],
  "banners": [
   {
    "src": "shared/media/japan-open/sp_1080x1350.webp",
    "w": 1080,
    "h": 1350,
    "label": "SP（4:5）"
   },
   {
    "src": "shared/media/japan-open/kv_1200x800.webp",
    "w": 1200,
    "h": 800,
    "label": "KV"
   },
   {
    "src": "shared/media/japan-open/pc_1920x720.webp",
    "w": 1920,
    "h": 720,
    "label": "PC"
   }
  ]
 },
 {
  "id": "even-aw-new-2items-10off",
  "title": "秋冬の新作 2点で10%OFF",
  "client": "EVEN",
  "year": "2026",
  "categories": [
   "LP",
   "MOVIE",
   "BANNER"
  ],
  "img": "shared/thumbs/even-aw-new-2items-10off_even_2buy_fv.webp",
  "desc": "秋冬の新作を2点購入で10%OFFにするキャンペーンの告知LPと、Instagram用のリール動画を制作。リール動画は構成の企画から制作まで一貫して担当。",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/even-aw-new-2items-10off/",
   "embed": "works/even-aw-new-2items-10off/index.html"
  },
  "reels": [
   {
    "src": "shared/media/even-2buy10-reel.mp4",
    "poster": "shared/media/even-2buy10-reel-poster.jpg"
   }
  ],
  "banners": [
   {
    "src": "works/even-aw-new-2items-10off/assets/even_2buy_fv.jpg",
    "w": 1122,
    "h": 1402,
    "label": "縦長（4:5）"
   },
   {
    "src": "works/even-aw-new-2items-10off/assets/EVEN_2BUY_banner_1920x720_f8dea7d0-7488-479b-9d54-fa3fec55d13f.png",
    "w": 1920,
    "h": 720,
    "label": "横長"
   }
  ],
  "role": [
   "構成企画",
   "リール制作"
  ]
 },
 {
  "id": "kolepa-26aw-lookbook-vol2",
  "title": "SALVAGE PUBLIC Kolepa 26A/W LOOKBOOK Vol.2",
  "client": "SALVAGE PUBLIC Kolepa",
  "year": "2026",
  "categories": [
   "LP",
   "MOVIE"
  ],
  "img": "shared/thumbs/kolepa-26aw-lookbook-vol2_thumb_sp.webp",
  "desc": "秋冬コレクションのLOOKBOOKページと、Instagram用のリール動画を制作。",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/kolepa-26aw-lookbook-vol2/",
   "embed": "works/kolepa-26aw-lookbook-vol2/index.html"
  },
  "role": [
   "デザイン案の作成",
   "AIディレクション"
  ],
  "reels": [
   {
    "src": "shared/media/kolepa/kolepa-26aw-vol2-reel.mp4",
    "poster": "shared/media/kolepa/kolepa-26aw-vol2-reel-poster.jpg"
   }
  ]
 },
 {
  "id": "hurley-phantom-hat-ai",
  "title": "Hurley PHANTOM バケットハット AIビジュアル",
  "client": "EVEN",
  "year": "2026",
  "categories": [
   "MOVIE"
  ],
  "img": "shared/media/hat-ai/hat-ai-detail.webp",
  "desc": "白背景の商品画像1枚から、撥水機能が伝わるディテールカットをAIで生成し、さらに動画へ展開。",
  "role": [
   "AIディレクション"
  ],
  "process": [
   "商品画像をもとに、水滴が弾く様子で撥水性能をひと目で伝えるディテールカットを生成",
   "生成したカットを起点に、水滴が転がり落ちる動画へ展開"
  ],
  "steps": {
   "title": "制作の流れ",
   "items": [
    {
     "tag": "元の商品画像",
     "src": "shared/media/hat-ai/hat-product.webp",
     "cap": "白背景の商品画像（撮影素材）"
    },
    {
     "tag": "AI生成",
     "src": "shared/media/hat-ai/hat-ai-detail.webp",
     "cap": "撥水機能が伝わるディテールカット"
    },
    {
     "tag": "AI生成",
     "video": "shared/media/hat-ai/hat-ai-video.mp4",
     "poster": "shared/media/hat-ai/hat-ai-video-poster.jpg",
     "cap": "ディテールカットから展開した動画"
    }
   ]
  },
  "thumbVideo": {
   "src": "shared/media/hat-ai/hat-ai-video.mp4",
   "poster": "shared/media/hat-ai/hat-ai-video-poster.jpg"
  }
 },
 {
  "id": "mizuno-even-glove-driver-cover",
  "title": "MIZUNO × EVEN GLOVE DRIVER COVER",
  "client": "MIZUNO × EVEN",
  "year": "2026",
  "categories": [
   "LP",
   "MOVIE"
  ],
  "img": "shared/thumbs/mizuno-even-glove-driver-cover_thumb_sp.webp",
  "desc": "別注コラボ商品の特集ページ",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/mizuno-even-glove-driver-cover/"
  },
  "youtube": [
   {
    "id": "YpiOmGC3_80",
    "title": "【EVEN別注】ミズノのグラブ革で作ったドライバーヘッドカバーが完成！"
   }
  ]
 },
 {
  "id": "kappa-even-game-polo",
  "title": "Kappa × EVEN 別注 GAME POLO",
  "client": "Kappa × EVEN",
  "year": "2026",
  "categories": [
   "MOVIE",
   "INSTAGRAM"
  ],
  "img": "shared/media/kappa/kappa-short-a-poster.jpg",
  "desc": "Kappaとの別注ウェアを紹介するYouTube動画。本編をもとに、Instagramのリール用に3本のショート版へ再編集して投稿。",
  "youtube": [
   {
    "id": "2rB7hbn2MyM",
    "title": "【ロベルトバッジョ世代必見】Kappa別注ウェアをサッカー好き編集部が本気解説"
   }
  ],
  "role": [
   "構成",
   "ディレクション"
  ],
  "shorts": {
   "note": "YouTube本編をリール用に3本へ分割",
   "items": [
    {
     "src": "shared/media/kappa/kappa-short-a.mp4",
     "poster": "shared/media/kappa/kappa-short-a-poster.jpg"
    },
    {
     "src": "shared/media/kappa/kappa-short-b.mp4",
     "poster": "shared/media/kappa/kappa-short-b-poster.jpg"
    },
    {
     "src": "shared/media/kappa/kappa-short-c.mp4",
     "poster": "shared/media/kappa/kappa-short-c-poster.jpg"
    }
   ]
  }
 },
 {
  "id": "even-fukubox-2026",
  "title": "EVEN 冬の福BOX 2026 LP",
  "client": "",
  "year": "2026",
  "categories": [
   "LP"
  ],
  "img": "shared/thumbs/even-fukubox-2026_pc.jpg",
  "desc": "福袋キャンペーンLPのデザイン・実装（オープニング演出・福引き・Shopify埋め込み対応）",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/even-fukubox-2026/",
   "embed": "works/even-fukubox-2026/index.html"
  },
  "role": [
   "ワイヤーフレーム",
   "ページデザイン"
  ]
 },
 {
  "id": "even-fukubox-2026-c",
  "title": "EVEN 冬の福BOX 2026 LP（C案）",
  "client": "",
  "year": "2026",
  "categories": [
   "LP"
  ],
  "img": "shared/thumbs/images_work-even-c.webp",
  "desc": "同じ福袋キャンペーンの別デザイン案「夜明けの重箱」（スクロールで夜が明ける演出・福引き）",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/even-fukubox-2026-c/",
   "embed": "works/even-fukubox-2026-c/index.html"
  },
  "role": [
   "ワイヤーフレーム",
   "ページデザイン"
  ]
 },
 {
  "id": "naturock-even-bracelet",
  "title": "Natu Rock × EVEN 別注ブレスレット",
  "client": "",
  "year": "2026",
  "categories": [
   "LP",
   "BANNER"
  ],
  "img": "shared/thumbs/naturock-even-bracelet_naturock_exclusive_fv_sp_v2.webp",
  "desc": "別注コラボ商品の発売告知特集ページ",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/naturock-even-bracelet/",
   "embed": "works/naturock-even-bracelet/index.html"
  },
  "role": [
   "ワイヤーフレーム",
   "ページデザイン",
   "バナー制作"
  ],
  "process": [
   "白背景の商品画像から各素材をAIで生成。"
  ]
 },
 {
  "id": "even-payment-methods-info",
  "title": "決済方法追加のお知らせ",
  "client": "",
  "year": "2026",
  "categories": [
   "LP",
   "BANNER"
  ],
  "img": "shared/thumbs/even-payment-methods-info_ceckout_banner_1080x1350_nocta.webp",
  "desc": "新しい決済方法の告知ページ",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/even-payment-methods-info/"
  }
 },
 {
  "id": "even-exclusive-items",
  "title": "EVEN別注アイテムまとめ",
  "client": "",
  "year": "2026",
  "categories": [
   "LP",
   "BANNER"
  ],
  "img": "shared/thumbs/even-exclusive-items_even_ecclusive_kvsp.webp",
  "desc": "別注アイテムを一覧で紹介する特集ページ",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/even-exclusive-items/",
   "embed": "works/even-exclusive-items/index.html"
  },
  "role": [
   "ワイヤーフレーム",
   "ページデザイン",
   "バナー制作"
  ]
 },
 {
  "id": "bogey-lounge-26aw-lookbook",
  "title": "BOGEY LOUNGE 26A/W LOOKBOOK",
  "client": "",
  "year": "2026",
  "categories": [
   "LP"
  ],
  "img": "shared/thumbs/bogey-lounge-26aw-lookbook_thumb_sp.webp",
  "desc": "秋冬コレクションのLOOKBOOKページ",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/bogey-lounge-26aw-lookbook/"
  }
 },
 {
  "id": "kolepa-26aw-lookbook",
  "title": "SALVAGE PUBLIC Kolepa 26A/W LOOKBOOK",
  "client": "",
  "year": "2026",
  "categories": [
   "LP"
  ],
  "img": "shared/thumbs/kolepa-26aw-lookbook_thumb_sp.webp",
  "desc": "秋冬コレクションのLOOKBOOKページ",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/kolepa-26aw-lookbook/"
  }
 },
 {
  "id": "kolepa-sunglasses-collection",
  "title": "SALVAGE PUBLIC Kolepa Sunglasses Collection",
  "client": "",
  "year": "2026",
  "categories": [
   "LP",
   "BANNER"
  ],
  "img": "shared/thumbs/kolepa-sunglasses-collection_sunglasses_Collection_1080_1350.webp",
  "desc": "サングラスコレクションの特集ページ",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/kolepa-sunglasses-collection/",
   "embed": "works/kolepa-sunglasses-collection/index.html"
  },
  "role": [
   "ワイヤーフレーム",
   "ページデザイン",
   "バナー制作"
  ],
  "process": [
   "変更レンズを使ったアイテムの変化を直観的に理解してもらうためにビフォーアフタースライダーを実装。"
  ]
 },
 {
  "id": "even-summer-functional-wear",
  "title": "夏を乗り切る！機能性アイテム特集",
  "client": "",
  "year": "2026",
  "categories": [
   "LP",
   "BANNER"
  ],
  "img": "shared/thumbs/even-summer-functional-wear_kinousei_1080_1350.webp",
  "desc": "機能性ウェアを紹介する季節特集ページ",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/even-summer-functional-wear/",
   "embed": "works/even-summer-functional-wear/index.html"
  },
  "role": [
   "ワイヤーフレーム",
   "ページデザイン",
   "バナー制作",
   "機能性アイコン制作"
  ],
  "process": [
   "機能性を表現したアイコンを制作、機能理解と視認性を意識して制作。"
  ]
 },
 {
  "id": "mizuno-even-glove-vol2",
  "title": "MIZUNO × EVEN GLOVE DRIVER COVER Vol.2",
  "client": "",
  "year": "2026",
  "categories": [
   "LP"
  ],
  "img": "shared/thumbs/mizuno-even-glove-vol2_glove_vol2_kv__1080_1350.webp",
  "desc": "別注コラボの制作秘話を動画とともに伝える特集ページ",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/mizuno-even-glove-vol2/"
  }
 },
 {
  "id": "kolepa-26ss-lookbook",
  "title": "SALVAGE PUBLIC Kolepa 26S/S LOOKBOOK",
  "client": "",
  "year": "2026",
  "categories": [
   "LP"
  ],
  "img": "shared/thumbs/kolepa-26ss-lookbook_thumb_sp.webp",
  "desc": "春夏コレクションのLOOKBOOKページ",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/kolepa-26ss-lookbook/"
  }
 },
 {
  "id": "even-golfwear-for-town",
  "title": "街でも使えるゴルフウェア",
  "client": "",
  "year": "2026",
  "categories": [
   "LP"
  ],
  "img": "shared/thumbs/even-golfwear-for-town_keen_styling_1080_1350.webp",
  "desc": "ゴルフウェアのスタイリング提案特集ページ",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/even-golfwear-for-town/",
   "embed": "works/even-golfwear-for-town/index.html"
  },
  "role": [
   "ワイヤーフレーム",
   "ページデザイン"
  ]
 },
 {
  "id": "kolepa-2026ss-visual",
  "title": "SALVAGE PUBLIC Kolepa 2026 S/S VISUAL",
  "client": "",
  "year": "2026",
  "categories": [
   "LP"
  ],
  "img": "shared/thumbs/kolepa-2026ss-visual_thumb_sp.webp",
  "desc": "春夏シーズンのビジュアルページ",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/kolepa-2026ss-visual/",
   "embed": "works/kolepa-2026ss-visual/index.html"
  },
  "role": [
   "ワイヤーフレーム",
   "ページデザイン"
  ]
 },
 {
  "id": "kawarime-yamagoya-items",
  "title": "山小屋泊を楽しむ山旅アイテム特集",
  "client": "",
  "year": "2026",
  "categories": [
   "LP"
  ],
  "img": "shared/thumbs/kawarime-yamagoya-items_thumb_sp.webp",
  "desc": "山旅向けアイテムの特集ページ",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/kawarime-yamagoya-items/"
  }
 },
 {
  "id": "flog-golf-club-caddy-bag",
  "title": "FLOG GOLF CLUB Reimagines the Caddy Bag",
  "client": "",
  "year": "2026",
  "categories": [
   "LP"
  ],
  "img": "shared/thumbs/flog-golf-club-caddy-bag_thumb_sp.webp",
  "desc": "キャディバッグの特集ページ",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/flog-golf-club-caddy-bag/"
  }
 },
 {
  "id": "kolepa-nameplate-campaign",
  "title": "Kolepa 特注ネームプレート プレゼントキャンペーン",
  "client": "",
  "year": "2026",
  "categories": [
   "LP"
  ],
  "img": "shared/thumbs/kolepa-nameplate-campaign_thumb_sp.webp",
  "desc": "購入特典キャンペーンの告知ページ",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/kolepa-nameplate-campaign/"
  }
 },
 {
  "id": "kawarime-wool-summer",
  "title": "ウールを組み合わせて、快適な夏に",
  "client": "",
  "year": "2026",
  "categories": [
   "LP"
  ],
  "img": "shared/thumbs/kawarime-wool-summer_thumb_sp.webp",
  "desc": "夏のウールアイテム特集ページ",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/kawarime-wool-summer/",
   "embed": "works/kawarime-wool-summer/index.html"
  },
  "role": [
   "ワイヤーフレーム",
   "ページデザイン"
  ]
 },
 {
  "id": "kawarime-little-mountain-setup",
  "title": "リトルマウンテンシリーズ セットアップ特集",
  "client": "",
  "year": "2026",
  "categories": [
   "LP"
  ],
  "img": "shared/thumbs/kawarime-little-mountain-setup_thumb_sp.webp",
  "desc": "セットアップの着こなし提案ページ",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/kawarime-little-mountain-setup/",
   "embed": "works/kawarime-little-mountain-setup/index.html"
  },
  "role": [
   "ワイヤーフレーム",
   "ページデザイン"
  ],
  "process": [
   "スクロール量と連動して商品カラーへと変色する動的要素やディテールカットの浮遊感のあるアニメーション等ブランディングや写真の雰囲気に合わせた柔らかい印象へまとめた。"
  ]
 },
 {
  "id": "kawarime-stylist-collab-vol2",
  "title": "スタイリスト白男川清美さんコラボ第2弾",
  "client": "",
  "year": "2026",
  "categories": [
   "LP"
  ],
  "img": "shared/thumbs/kawarime-stylist-collab-vol2_thumb_sp.webp",
  "desc": "スタイリストとのコラボ特集ページ",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/kawarime-stylist-collab-vol2/",
   "embed": "works/kawarime-stylist-collab-vol2/index.html"
  },
  "role": [
   "ワイヤーフレーム",
   "ページデザイン"
  ]
 },
 {
  "id": "kawarime-my-way-mountain",
  "title": "自分らしい山の楽しみ方",
  "client": "",
  "year": "2026",
  "categories": [
   "LP"
  ],
  "img": "shared/thumbs/kawarime-my-way-mountain_PC_B_1.webp",
  "desc": "山の楽しみ方を提案する特集ページ",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/kawarime-my-way-mountain/"
  }
 },
 {
  "id": "talking-with-our-japan-director",
  "title": "TALKING with Our Japan Director",
  "client": "",
  "year": "2025",
  "categories": [
   "LP"
  ],
  "img": "shared/thumbs/talking-with-our-japan-director_thumb_sp.webp",
  "desc": "ディレクターのインタビュー特集ページ",
  "lp": {
   "url": "https://yuri2205fu.github.io/yuri-portfolio/works/talking-with-our-japan-director/"
  }
 }
];
// hidden: true は一覧に出さない（実績シートで「載せない」「保留」）
const CATEGORIES = ["LP","MOVIE","ADS","BANNER","INSTAGRAM","SITE","APP"];
// 旧形式（category: "LP"）でも動くように揃える
WORKS.forEach(w=>{ if(!w.categories) w.categories=[w.category]; });
// 「載せない」「保留」（hidden: true）は一覧からも案件ページからも外す
{ const keep = WORKS.filter(w => !w.hidden); WORKS.length = 0; WORKS.push(...keep); }

// ===== v4 で足した項目（2026-12-04）。既存の値は変えない。v3 はこのブロックを使わない =====
// 出どころ：brief.md（主役 7 件・表示の上書き）、_design/facts-check.md（§1 クライアント・§6 foriio）。推測で埋めない
const V4 = (() => {
  const F = "shared/media/foriio/";
  const imgs = (n, k) => Array.from({ length: k }, (_, i) => F + n + "-" + (i + 1) + ".jpg");
  // 主役 7 件（brief の順）。en＝一覧の欧文の見出し、did＝やったこと
  const featured = [
    { id: "funqten-ec-renewal", en: "FUNQTEN EC Renewal", kind: "サイト改修", did: "4 つのメディアの EC サイトを、要件定義・画面設計から制作会社との進行まで担当して改修" },
    { id: "styleeven-caddybag-cover", en: "StyleEVEN Reel Ads", kind: "リール広告", did: "リール動画 3 本を、構成・台本から広告運用まで" },
    { id: "beaxis-even", en: "BEAXIS × EVEN", kind: "LP・リール・広告", did: "別注モデルの発売に合わせて、特集 LP とリール動画を制作。リールは広告としても配信" },
    { id: "even-summer-jumbo-fukubox", en: "Summer Jumbo Fukubox", kind: "LP・バナー・リール", did: "2 年続けて担当した福BOX。デザイン×訴求の組み合わせを配信して比べ、金背景の案を採用" },
    { id: "description-studio", en: "Description Studio", kind: "業務改善アプリ", pair: "size-visualizer", did: "商品ページの HTML をフォーム入力だけで作れる業務改善アプリを、AI を使って開発" },
    { id: "even-japan-open-collection", en: "Japan Open Collection", kind: "LP・バナー・リール", did: "日本オープンゴルフ選手権の記念別注。ドローン俯瞰やスイングの映像を AI で生成し、特集ページ・バナー・リールにまとめて制作" },
    { id: "hurley-phantom-hat-ai", en: "AI Product Detail Motion", kind: "AI動画", did: "白背景の商品画像 1 枚から、撥水が伝わるディテールカットを AI で生成し、動画へ展開" },
  ];
  // 確認シート §1：data.js の client が空の作品
  const clients = {
    "even-fukubox-2026": "EVEN", "even-fukubox-2026-c": "EVEN", "naturock-even-bracelet": "EVEN",
    "even-payment-methods-info": "FUNQTEN", "even-exclusive-items": "EVEN", "bogey-lounge-26aw-lookbook": "FUNQTEN",
    "kolepa-26aw-lookbook": "EVEN", "kolepa-sunglasses-collection": "EVEN", "even-summer-functional-wear": "EVEN",
    "mizuno-even-glove-vol2": "EVEN", "kolepa-26ss-lookbook": "EVEN", "even-golfwear-for-town": "EVEN",
    "kolepa-2026ss-visual": "EVEN", "kawarime-yamagoya-items": "ランドネ", "flog-golf-club-caddy-bag": "EVEN",
    "kolepa-nameplate-campaign": "EVEN", "kawarime-wool-summer": "ランドネ", "kawarime-little-mountain-setup": "ランドネ",
    "kawarime-stylist-collab-vol2": "ランドネ", "kawarime-my-way-mountain": "ランドネ", "talking-with-our-japan-director": "EVEN",
  };
  const clientOverride = { "funqten-ec-renewal": "FUNQTEN" };                       // ユーザー指定
  const titleOverride = { "even-aw-new-2items-10off": "2BUY10%OFF CAMPAIGN", "hurley-phantom-hat-ai": "商品ディテールAI動画化" };   // ユーザー指定 2026-12-04・確認シート §2
  // foriio の作品（確認シート §6。年は記載なしのため持たない）。tall＝縦に長い 1 枚画像（案件ページでは枠の中をスクロール）
  const ad = [["07", 3], ["08", 3], ["09", 3], ["11", 2], ["13", 3], ["14", 3], ["15", 3], ["16", 1], ["17", 1], ["18", 3], ["19", 3], ["20", 2]];
  const SZ = [[2184, 2184, "正方形"], [2184, 1143, "横長"], [2184, 3883, "縦長"]];
  const extra = [
    { id: "foriio-nba-fog", title: "NBA × FEAR OF GOD collaboration", client: "UNION", categories: ["BANNER", "INSTAGRAM"], img: F + "01-nba-fog-1.jpg", role: ["撮影", "レタッチ", "デザイン", "制作"], desc: "SNSフィード", gallery: imgs("01-nba-fog", 1) },
    { id: "foriio-nike-dunk-samba", title: "NIKE DUNK \"SAMBA\" release", client: "UNION", categories: ["BANNER", "INSTAGRAM"], img: F + "02-nike-dunk-samba-1.jpg", role: ["デザイン", "制作"], desc: "SNSフィード", gallery: imgs("02-nike-dunk-samba", 1) },
    { id: "foriio-union-ec", title: "EC改修デザイン（UNION TOKYO）", client: "UNION", categories: ["SITE"], img: F + "03-ec-redesign-1.jpg", role: ["ワイヤーフレーム", "UIUX", "進行管理"], tall: F + "03-ec-redesign-1.jpg" },
    { id: "foriio-moncheri-icon", title: "icon", client: "moncheri", categories: ["BANNER", "INSTAGRAM"], img: F + "04-icon-1.jpg", role: ["デザイン", "制作"], gallery: imgs("04-icon", 1) },
    { id: "foriio-moncheri-shop-card", title: "shop card", client: "moncheri", categories: ["BANNER"], img: F + "05-shop-card-1.jpg", role: ["デザイン", "制作"], gallery: imgs("05-shop-card", 2) },
    { id: "foriio-moncheri-rakuten-lp", title: "楽天商品LP", client: "moncheri", categories: ["LP"], img: F + "06-rakuten-lp-1.jpg", role: ["デザイン", "制作"], tall: F + "06-rakuten-lp-1.jpg" },
    { id: "foriio-line-richmenu", title: "LINE rich menu", client: "", categories: ["BANNER"], img: F + "10-line-richmenu-1.jpg", role: ["デザイン", "制作"], gallery: imgs("10-line-richmenu", 3) },
    { id: "foriio-moncheri-topic", title: "topic", client: "moncheri", categories: ["BANNER", "INSTAGRAM"], img: F + "12-topic-1.jpg", role: ["デザイン", "制作"], gallery: imgs("12-topic", 1) },
    { id: "foriio-ad-creative", title: "広告バナー集", client: "", categories: ["ADS", "BANNER"], img: F + "15-ad-1.jpg", role: ["制作", "コピーライティング"],
      desc: "広告バナー 12 件。1 件ごとに、正方形・横長・縦長のサイズ展開を並べています。",
      bannerSets: ad.map(([n, k], i) => ({ title: "広告バナー " + String(i + 1).padStart(2, "0"), items: SZ.slice(0, k).map(([w, h, label], j) => ({ src: F + n + "-ad-" + (j + 1) + ".jpg", w, h, label, noDims: true })) })) },
  ].map(w => ({ year: "", source: "foriio", ...w }));
  // 追加の作品（修正・追加点シート 2026-12-04 のユーザー記入）。空欄の項目は持たない（表示しない）
  const L = "shared/media/lcb/", K = "shared/media/klaviyo/";
  extra.push(
    { id: "lookbook-code-builder", title: "LOOKBOOK CODE BUILDER", client: "", year: "2026", categories: ["APP"],
      img: L + "thumb_yoko.jpg", lead: { pc: L + "thumb_yoko.jpg", sp: L + "thumb_tate.jpg" },
      desc: "定型化されたLPのコードを、フォーム入力するだけで生成するアプリ。",
      process: ["課題：テンプレ化されたページでも、コードの書き換えに手間がかかり、書き換えミスによる人的ミスも起きていた",
        "LP内のセクションごとにアプリ内の記入欄を設け、画像URLと商品情報を入れるだけのノーコード化にした。アニメーションにも対応",
        "ドラッグ&ドロップでの表示順の入れ替え、フォーム入力のリアルタイムプレビュー、実画面プレビュー（PC/SP のレスポンシブ確認）にも対応"],
      role: ["企画", "設計", "UI/UXデザイン", "開発（AI活用）"], tools: ["Claude Code"],
      lp: { url: "works/lookbook-code-builder-sample/index.html", embed: "works/lookbook-code-builder-sample/index.html", label: "作成されたコードの表示見本" },
      demos: { title: "アプリの操作", items: [
        { src: L + "demo1.mp4", poster: L + "demo1-poster.jpg", cap: "画像URLを貼るだけで、KV とスライダーの画像を入力" },
        { src: L + "demo2.mp4", poster: L + "demo2-poster.jpg", cap: "商品の行をドラッグ&ドロップで並べ替え" },
        { src: L + "demo3.mp4", poster: L + "demo3-poster.jpg", cap: "PC／スマホの実画面プレビュー" },
        { src: L + "demo4.mp4", poster: L + "demo4-poster.jpg", cap: "作成されたコードをコピーして、Shopify の記事に貼り付け" }] },
      shots: { title: "入力画面", items: [{ src: L + "screen_look.jpg", cap: "LOOK ごとの入力欄（画像URL・商品リンク／テキスト・価格）" }] } },
    { id: "klaviyo-popup", title: "Klaviyo初回購入促進ポップアップ導入", client: "FUNQTEN", year: "2026", categories: ["SITE"], role: ["デザイン", "実装"],
      img: K + "popup_pc.jpg", lead: { pc: K + "popup_pc.jpg", sp: K + "popup_sp.jpg" },
      desc: "新規会員登録で ¥1,000 OFF クーポンを案内するポップアップ。会員特典（先行販売・バースデークーポン・会員ステージ）をまとめて伝える。",
      gallery: [K + "popup_pc.jpg", K + "popup_sp.jpg"] });
  // foriio の追加分（2026-12-04 取得の 61 件のうち、ユーザーが仕分けで残した 58 件）。種類ごとにまとめる（brief Q16）。
  // クライアント・年は foriio に無いので持たない。担当はクレジット欄から。縦に長い 1 枚画像（LP・特集ページ）は tall で枠の中をスクロール
  const M = "shared/media/foriio-more/";
  extra.push(
    { id: "foriio-campaign", title: "キャンペーンバナー集", categories: ["BANNER"], img: M + "m30-1.jpg", role: ["制作"],
      // desc: "キャンペーン 13 件。",   件数の表示は外す（ユーザー指示 2026-12-04）
      bannerSets: [{ title: "キャンペーン 01", items: [{ src: M + "m30-1.jpg", w: 1080, h: 1080, label: "正方形", noDims: true }] },
        { title: "キャンペーン 02", items: [{ src: M + "m34-1.jpg", w: 1200, h: 1200, label: "正方形", noDims: true }] },
        { title: "キャンペーン 03", items: [{ src: M + "m46-1.jpg", w: 1080, h: 1080, label: "正方形", noDims: true }] },
        { title: "キャンペーン 04", items: [{ src: M + "m47-1.jpg", w: 750, h: 750, label: "正方形", noDims: true }] },
        { title: "キャンペーン 05", items: [{ src: M + "m48-1.jpg", w: 710, h: 473, label: "横長", noDims: true }] },
        { title: "キャンペーン 06", items: [{ src: M + "m49-1.jpg", w: 1080, h: 1080, label: "正方形", noDims: true }] },
        { title: "キャンペーン 07", items: [{ src: M + "m63-1.jpg", w: 1000, h: 1000, label: "正方形", noDims: true }, { src: M + "m63-2.jpg", w: 730, h: 250, label: "横長", noDims: true }] },
        { title: "キャンペーン 08", items: [{ src: M + "m65-1.jpg", w: 1200, h: 1200, label: "正方形", noDims: true }] },
        { title: "キャンペーン 09", items: [{ src: M + "m66-1.jpg", w: 1040, h: 1040, label: "正方形", noDims: true }, { src: M + "m66-2.jpg", w: 1200, h: 600, label: "横長", noDims: true }] },
        { title: "キャンペーン 10", items: [{ src: M + "m70-1.jpg", w: 1040, h: 1040, label: "正方形", noDims: true }, { src: M + "m70-2.jpg", w: 1200, h: 600, label: "横長", noDims: true }, { src: M + "m70-3.jpg", w: 1080, h: 1920, label: "縦長", noDims: true }] },
        { title: "キャンペーン 11", items: [{ src: M + "m71-1.jpg", w: 1040, h: 1040, label: "正方形", noDims: true }, { src: M + "m71-2.jpg", w: 1200, h: 600, label: "横長", noDims: true }, { src: M + "m71-3.jpg", w: 1080, h: 1920, label: "縦長", noDims: true }] },
        { title: "キャンペーン 12", items: [{ src: M + "m72-1.jpg", w: 1040, h: 1040, label: "正方形", noDims: true }, { src: M + "m72-2.jpg", w: 1200, h: 600, label: "横長", noDims: true }, { src: M + "m72-3.jpg", w: 1080, h: 1920, label: "縦長", noDims: true }] },
        { title: "キャンペーン 13", items: [{ src: M + "m75-1.jpg", w: 1040, h: 1040, label: "正方形", noDims: true }] }] },
    { id: "foriio-sale", title: "セールバナー集", categories: ["BANNER"], img: M + "m35-1.jpg", role: ["制作"],
      // desc: "セール 7 件。",   件数の表示は外す（ユーザー指示 2026-12-04）
      bannerSets: [{ title: "セール 01", items: [{ src: M + "m35-1.jpg", w: 1200, h: 1200, label: "正方形", noDims: true }] },
        { title: "セール 02", items: [{ src: M + "m36-1.jpg", w: 1200, h: 1200, label: "正方形", noDims: true }] },
        { title: "セール 03", items: [{ src: M + "m67-1.jpg", w: 1040, h: 1040, label: "正方形", noDims: true }, { src: M + "m67-2.jpg", w: 1200, h: 600, label: "横長", noDims: true }, { src: M + "m67-3.jpg", w: 1080, h: 1920, label: "縦長", noDims: true }] },
        { title: "セール 04", items: [{ src: M + "m69-1.jpg", w: 1040, h: 1040, label: "正方形", noDims: true }] },
        { title: "セール 05", items: [{ src: M + "m73-1.jpg", w: 1080, h: 1080, label: "正方形", noDims: true }] },
        // 06 と 07 を入れ替え：タイル表示で行の途中に空きマスが出ないように（2026-12-04）
        { title: "セール 07", items: [{ src: M + "m76-1.jpg", w: 1040, h: 1040, label: "正方形", noDims: true }, { src: M + "m76-2.jpg", w: 1200, h: 600, label: "横長", noDims: true }, { src: M + "m76-3.jpg", w: 1080, h: 1920, label: "縦長", noDims: true }] },
        { title: "セール 06", items: [{ src: M + "m74-1.jpg", w: 1040, h: 1040, label: "正方形", noDims: true }] }] },
    { id: "foriio-topics", title: "トピックバナー集", categories: ["BANNER"], img: M + "m33-1.jpg", role: ["制作"],
      // desc: "トピック 9 件。",   件数の表示は外す（ユーザー指示 2026-12-04）
      bannerSets: [{ title: "トピック 01", items: [{ src: M + "m33-1.jpg", w: 1200, h: 1200, label: "正方形", noDims: true }] },
        { title: "トピック 02", items: [{ src: M + "m37-1.jpg", w: 1200, h: 628, label: "横長", noDims: true }] },
        { title: "トピック 03", items: [{ src: M + "m38-1.jpg", w: 1200, h: 514, label: "横長", noDims: true }] },
        { title: "トピック 04", items: [{ src: M + "m39-1.jpg", w: 1200, h: 628, label: "横長", noDims: true }] },
        { title: "トピック 05", items: [{ src: M + "m40-1.jpg", w: 700, h: 840, label: "縦長", noDims: true }] },
        { title: "トピック 06", items: [{ src: M + "m41-1.jpg", w: 1200, h: 550, label: "横長", noDims: true }] },
        { title: "トピック 07", items: [{ src: M + "m64-1.jpg", w: 1040, h: 1040, label: "正方形", noDims: true }, { src: M + "m64-2.jpg", w: 1200, h: 600, label: "横長", noDims: true }] },
        { title: "トピック 08", items: [{ src: M + "m68-1.jpg", w: 1200, h: 1200, label: "正方形", noDims: true }] },
        { title: "トピック 09", items: [{ src: M + "m77-1.jpg", w: 1040, h: 1040, label: "正方形", noDims: true }] }] },
    // SNS フィードは件数が少ないので、まとめずに 1 件ずつ出す（ユーザー指示 2026-12-04）
    { id: "foriio-sns-feed-01", title: "SNSフィード 01", categories: ["INSTAGRAM", "BANNER"], img: M + "m42-1.jpg", role: ["デザイン", "制作", "レタッチ"], desc: "SNSフィード", gallery: [M + "m42-1.jpg"] },
    { id: "foriio-sns-feed-02", title: "NIKE DUNK LOW SYRACUSE RELEASE", categories: ["INSTAGRAM", "BANNER"], img: M + "m43-1.jpg", role: ["デザイン", "制作", "レタッチ"], desc: "SNSフィード", gallery: [M + "m43-1.jpg"] },
    { id: "foriio-sns-feed-03", title: "NIKE AIR JORDAN 1 PINE GREEN RELEASE", categories: ["INSTAGRAM", "BANNER"], img: M + "m44-1.jpg", role: ["デザイン", "制作", "レタッチ"], desc: "SNSフィード", gallery: [M + "m44-1.jpg"] },
    { id: "foriio-sns-feed-04", title: "NIKE DUNK LOW PLUM RELEASE", categories: ["INSTAGRAM", "BANNER"], img: M + "m45-1.jpg", role: ["デザイン", "制作", "レタッチ"], desc: "SNSフィード", gallery: [M + "m45-1.jpg"] },
    { id: "foriio-shooting", title: "撮影（Shooting）", categories: ["BANNER", "INSTAGRAM"], img: M + "m50-1.jpg", role: ["撮影", "レタッチ", "スタイリング"],
      desc: "一眼レフを用いた着用撮影・物撮り",
      bannerSets: [{ title: "撮影 01", items: [{ src: M + "m50-1.jpg", w: 1031, h: 1275, label: "縦長", noDims: true }] },
        { title: "撮影 02", items: [{ src: M + "m51-1.jpg", w: 1200, h: 800, label: "横長", noDims: true }] },
        { title: "撮影 03", items: [{ src: M + "m52-1.jpg", w: 1200, h: 800, label: "横長", noDims: true }] },
        { title: "撮影 04", items: [{ src: M + "m53-1.jpg", w: 1035, h: 1277, label: "縦長", noDims: true }] },
        { title: "撮影 05", items: [{ src: M + "m54-1.jpg", w: 1037, h: 1285, label: "縦長", noDims: true }] },
        { title: "撮影 06", items: [{ src: M + "m55-1.jpg", w: 1200, h: 1800, label: "縦長", noDims: true }] },
        { title: "撮影 07", items: [{ src: M + "m56-1.jpg", w: 1200, h: 1800, label: "縦長", noDims: true }] },
        { title: "撮影 08", items: [{ src: M + "m57-1.jpg", w: 1200, h: 1800, label: "縦長", noDims: true }] },
        { title: "撮影 09", items: [{ src: M + "m58-1.jpg", w: 1200, h: 1800, label: "縦長", noDims: true }] },
        { title: "撮影 10", items: [{ src: M + "m59-1.jpg", w: 1200, h: 1800, label: "縦長", noDims: true }] },
        { title: "撮影 11", items: [{ src: M + "m60-1.jpg", w: 852, h: 1275, label: "縦長", noDims: true }] }] },
    { id: "foriio-happy-pack-lp", title: "Happy Pack LP", categories: ["LP"], img: M + "m78-1.jpg", role: ["制作", "ライティング"], tall: M + "m78-1.jpg" },
    { id: "foriio-ouchi-lp", title: "おうち時間アイテムLP", categories: ["LP"], img: M + "m80-1.jpg", role: ["制作", "ライティング"], tall: M + "m80-1.jpg" },
    { id: "foriio-coupon-flyer", title: "クーポンチラシ", categories: ["BANNER"], img: M + "m79-1.jpg", role: ["デザイン", "制作"], desc: "DTP／EC商品配送時封入物", gallery: [M + "m79-1.jpg"] },
    { id: "foriio-feature-01", title: "特集ページ（topics）01", categories: ["LP"], img: M + "m61-1.jpg", role: ["制作", "撮影", "レタッチ", "ライティング"], tall: M + "m61-1.jpg" },
    { id: "foriio-feature-02", title: "特集ページ（topics）02", categories: ["LP"], img: M + "m62-1.jpg", role: ["制作"], tall: M + "m62-1.jpg" },
    { id: "foriio-feature-03", title: "特集ページ（topics）03", categories: ["LP"], img: M + "m81-1.jpg", role: ["制作", "ライティング"], tall: M + "m81-1.jpg" }
  );
  // Ad creative の追加 8 件は「広告バナー集」に足す（12 → 20 件）
  const adCreative = extra.find(w => w.id === "foriio-ad-creative");
  adCreative.bannerSets.push(
    { title: "広告バナー 13", items: [{ src: M + "m21-1.jpg", w: 1080, h: 1080, label: "正方形", noDims: true }, { src: M + "m21-2.jpg", w: 1200, h: 628, label: "横長", noDims: true }, { src: M + "m21-3.jpg", w: 1080, h: 1920, label: "縦長", noDims: true }] },
    { title: "広告バナー 14", items: [{ src: M + "m22-1.jpg", w: 600, h: 600, label: "正方形", noDims: true }, { src: M + "m22-2.jpg", w: 1200, h: 628, label: "横長", noDims: true }, { src: M + "m22-3.jpg", w: 1080, h: 1920, label: "縦長", noDims: true }] },
    { title: "広告バナー 15", items: [{ src: M + "m23-1.jpg", w: 600, h: 600, label: "正方形", noDims: true }, { src: M + "m23-2.jpg", w: 1200, h: 628, label: "横長", noDims: true }, { src: M + "m23-3.jpg", w: 1080, h: 1920, label: "縦長", noDims: true }] },
    { title: "広告バナー 16", items: [{ src: M + "m24-1.jpg", w: 1080, h: 1080, label: "正方形", noDims: true }, { src: M + "m24-2.jpg", w: 1200, h: 628, label: "横長", noDims: true }] },
    { title: "広告バナー 17", items: [{ src: M + "m25-1.jpg", w: 1080, h: 1080, label: "正方形", noDims: true }, { src: M + "m25-2.jpg", w: 1200, h: 628, label: "横長", noDims: true }] },
    { title: "広告バナー 18", items: [{ src: M + "m29-1.jpg", w: 1200, h: 1200, label: "正方形", noDims: true }, { src: M + "m29-2.jpg", w: 1200, h: 628, label: "横長", noDims: true }, { src: M + "m29-3.jpg", w: 1080, h: 1920, label: "縦長", noDims: true }] },
    { title: "広告バナー 19", items: [{ src: M + "m31-1.jpg", w: 1200, h: 1200, label: "正方形", noDims: true }] },
    { title: "広告バナー 20", items: [{ src: M + "m32-1.jpg", w: 1200, h: 1200, label: "正方形", noDims: true }] }
  );
  adCreative.desc = "広告バナー 20 件。1 件ごとに、正方形・横長・縦長のサイズ展開を並べています。";
  extra.filter(w => w.id.startsWith("foriio-") && !w.source).forEach(w => { w.source = "foriio"; w.client = ""; w.year = ""; });
  // 〇〇集の中は、見出しなしのそろったタイルで並べる（質問 9 の回答「進めて」2026-12-04）。bn＝バナー（切らずに収める）／photo＝写真（3 列・枠いっぱい）
  [["foriio-ad-creative", "rows"], ["foriio-campaign", "bn"], ["foriio-sale", "bn"], ["foriio-topics", "bn"], ["foriio-shooting", "photo"]].forEach(([id, t]) => { const w = extra.find(x => x.id === id); if (w) w.tiles = t; });
  // 夏を乗り切る！機能性アイテム特集：LP 用に作った機能性アイコンとサイズ展開（materials/kinousei_wear。2026-12-04 追加）
  const KW = "shared/media/kinousei/";
  const functionalWear = { noLead: true,   // 先頭の代表画像は、下のサイズ展開と同じ絵柄になるので出さない
    banners: [{ src: KW + "kinousei_1920_720.jpg", w: 1920, h: 720, label: "横長" }, { src: KW + "kinousei_1200x800.jpg", w: 1200, h: 800, label: "横長" }, { src: KW + "kinousei_1080_1350.jpg", w: 1080, h: 1350, label: "縦長" }],
    icons: { title: "機能性アイコン（LP 用に制作）", items: [["quick_dry", "速乾"], ["uv_cut", "UVカット"], ["stretch", "ストレッチ"], ["heat_shield", "遮熱"], ["amphibious", "水陸両用"]].map(([n, cap]) => ({ src: KW + "icon_" + n + ".png", cap })) },
  };
  // 並び順の指定（棚の中で前から何番目か。0 始まり）。after＝この作品のすぐ後ろに置く（pin のあとに当てる）
  const pin = { "foriio-coupon-flyer": 2, "foriio-sns-feed-04": 3, "foriio-ouchi-lp": 1, "kawarime-little-mountain-setup": 2 };
  const after = { "foriio-sns-feed-02": "foriio-moncheri-topic", "foriio-sns-feed-03": "foriio-sns-feed-02" };   // topic と広告バナー集の間（2026-12-04）
  // 福BOX 2026：C案のLPは、A案の案件ページの中に「B案」として出す（ユーザー指示 2026-12-04。A案を採用）
  const variants = { "even-fukubox-2026": { main: "A案（採用）", items: [{ id: "even-fukubox-2026-c", label: "B案" }] } };
  // 確認シート §3 の回答（成果）。案件ページに出す。statLabel は比較の相手を添える（§3「改修前後」）
  const stats = { "description-studio": [{ label: "作業時間", value: "−60%" }, { label: "コードの誤削除・誤挿入による人的ミスを完全に削減", value: "0%" }] };
  const statLabel = { "エンゲージメント率": "エンゲージメント率（LP 別・改修前後。Looker Studio）" };   // ユーザー回答 2026-12-04
  return { featured, clients, clientOverride, titleOverride, extra, stats, statLabel, variants, functionalWear, pin, after };
})();
