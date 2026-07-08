import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Play, ChevronRight, Home, CheckCircle, RotateCcw } from 'lucide-react';

// 単語データ定義（全332語 + 分割により若干増加）
const rawData = [
  {
    title: "1. 代名詞・疑問詞",
    words: [
      "I|私は|アイ", "my|私の|マイ", "me|私を、私に|ミー", "you|あなたは、あなたを|ユー", "your|あなたの|ユア",
      "he|彼は|ヒー", "his|彼の|ヒズ", "him|彼を、彼に|ヒム", "she|彼女は|シー", "her|彼女の、彼女を|ハー",
      "we|私たちは|ウィー", "our|私たちの|アワ", "us|私たちを、私たちに|アス", "they|彼らは|ゼイ", "their|彼らの|ゼア",
      "them|彼らを、彼らに|ゼム", "it|それは、それを|イット", "this|これ、この|ディス", "that|あれ、あの|ザット",
      "what|何|ホワット", "who|だれ|フー", "when|いつ|ウェン", "where|どこ|ウェア", "which|どちら、どの|ウィッチ",
      "whose|だれの|フーズ", "how|どのように、どれくらい|ハウ", "why|なぜ|ホワイ"
    ]
  },
  {
    title: "2. 動詞",
    words: [
      "am|〜です（Iと使う）|アム", "is|〜です（He/She等と使う）|イズ", "are|〜です（You/We等と使う）|アー", "have|持っている、食べる|ハブ", "do|する|ドゥ",
      "go|行く|ゴー", "come|来る|カム", "play|（スポーツ・楽器を）する|プレイ", "live|住む、生きる|リブ", "like|好きである|ライク",
      "want|欲しい|ウォント", "know|知っている|ノウ", "read|読む|リード", "write|書く|ライト", "speak|話す|スピーク",
      "study|勉強する|スタディ", "eat|食べる|イート", "drink|飲む|ドリンク", "see|見える、会う|シー", "watch|（動くものを）見る|ウォッチ",
      "look|見る|ルック", "listen|聞く|リスン", "sing|歌う|シング", "run|走る|ラン", "swim|泳ぐ|スイム",
      "walk|歩く|ウォーク", "make|作る|メイク", "take|取る、乗る、撮る|テイク", "get|得る、着く|ゲット", "help|助ける、手伝う|ヘルプ",
      "use|使う|ユーズ", "wash|洗う|ウォッシュ", "cook|料理する|クック", "clean|掃除する|クリーン", "open|開ける|オープン",
      "close|閉める|クローズ", "stand|立つ|スタンド", "sit|座る|シット", "teach|教える|ティーチ", "learn|学ぶ|ラーン",
      "enjoy|楽しむ|エンジョイ", "start|始める、出発する|スタート"
    ]
  },
  {
    title: "3. 家族・人・職業",
    words: [
      "family|家族|ファミリー", "father|父|ファーザー", "mother|母|マザー", "brother|兄、弟|ブラザー", "sister|姉、妹|シスター",
      "grandfather|祖父|グランドファーザー", "grandmother|祖母|グランドマザー", "uncle|おじ|アンクル", "aunt|おば|アント", "cousin|いとこ|カズン",
      "friend|友達|フレンド", "man|男の人|マン", "woman|女の人|ウーマン", "boy|男の子|ボーイ", "girl|女の子|ガール",
      "child|子供|チャイルド", "people|人々|ピープル", "teacher|先生|ティーチャー", "student|生徒、学生|スチューデント", "doctor|医者|ドクター"
    ]
  },
  {
    title: "4. 体の部分",
    words: [
      "head|頭|ヘッド", "eye|目|アイ", "ear|耳|イヤー", "nose|鼻|ノーズ", "mouth|口|マウス",
      "hair|髪|ヘア", "face|顔|フェイス", "hand|手|ハンド", "arm|腕|アーム", "leg|脚|レッグ", "foot|足（足首から下）|フット"
    ]
  },
  {
    title: "5. 学校・文房具",
    words: [
      "school|学校|スクール", "class|クラス、授業|クラス", "subject|教科|サブジェクト", "English|英語|イングリッシュ", "math|数学|マス",
      "music|音楽|ミュージック", "science|理科|サイエンス", "history|歴史|ヒストリー", "book|本|ブック", "notebook|ノート|ノートブック",
      "pen|ペン|ペン", "pencil|鉛筆|ペンシル", "eraser|消しゴム|イレイサー", "desk|机|デスク", "chair|椅子|チェアー",
      "bag|かばん|バッグ", "dictionary|辞書|ディクショナリー", "picture|絵、写真|ピクチャー", "club|クラブ、部|クラブ"
    ]
  },
  {
    title: "6. 食べ物・飲み物",
    words: [
      "food|食べ物|フード", "water|水|ウォーター", "bread|パン|ブレッド", "rice|米、ご飯|ライス", "meat|肉|ミート",
      "fish|魚|フィッシュ", "egg|卵|エッグ", "apple|りんご|アップル", "banana|バナナ|バナナ", "orange|オレンジ|オレンジ",
      "peach|もも|ピーチ", "strawberry|いちご|ストロベリー", "grape|ぶどう|グレープ", "tea|お茶、紅茶|ティー", "milk|牛乳|ミルク",
      "coffee|コーヒー|コーヒー", "juice|ジュース|ジュース", "cake|ケーキ|ケーキ", "breakfast|朝食|ブレックファースト", "lunch|昼食|ランチ",
      "dinner|夕食|ディナー"
    ]
  },
  {
    title: "7. 動物・自然",
    words: [
      "animal|動物|アニマル", "dog|犬|ドッグ", "cat|猫|キャット", "bird|鳥|バード", "pig|豚|ピッグ",
      "cow|牛|カウ", "horse|馬|ホース", "bear|熊|ベア", "monkey|猿|モンキー", "elephant|象|エレファント",
      "lion|ライオン|ライオン", "tiger|トラ|タイガー", "rabbit|うさぎ|ラビット", "mouse|ねずみ|マウス", "tree|木|ツリー",
      "flower|花|フラワー", "sea|海|シー", "river|川|リバー", "mountain|山|マウンテン", "sky|空|スカイ",
      "sun|太陽|サン", "moon|月|ムーン", "star|星|スター"
    ]
  },
  {
    title: "8. 家・街・乗り物",
    words: [
      "house|家|ハウス", "home|家庭、家へ|ホーム", "room|部屋|ルーム", "window|窓|ウィンドウ", "door|ドア|ドア",
      "bed|ベッド|ベッド", "table|テーブル|テーブル", "park|公園|パーク", "station|駅|ステーション", "store|店|ストア",
      "shop|店|ショップ", "hospital|病院|ホスピタル", "library|図書館|ライブラリー", "city|市、都市|シティ", "town|町|タウン",
      "country|国、田舎|カントリー", "world|世界|ワールド", "car|車|カー", "bus|バス|バス", "train|電車|トレイン",
      "bike|自転車|バイク", "boat|ボート|ボート", "plane|飛行機|プレーン"
    ]
  },
  {
    title: "9. 時・曜日・月・季節",
    words: [
      "time|時間|タイム", "today|今日|トゥデイ", "tomorrow|明日|トゥモロー", "yesterday|昨日|イエスタデイ", "morning|朝、午前|モーニング",
      "afternoon|午後|アフタヌーン", "evening|夕方、晩|イブニング", "night|夜|ナイト", "Sunday|日曜日|サンデイ", "Monday|月曜日|マンデイ",
      "Tuesday|火曜日|チューズデイ", "Wednesday|水曜日|ウェンズデイ", "Thursday|木曜日|サーズデイ", "Friday|金曜日|フライデイ", "Saturday|土曜日|サタデイ",
      "week|週|ウィーク", "month|月（1ヶ月）|マンス", "year|年|イヤー", "January|1月|ジャニュアリー", "February|2月|フェブラリー",
      "March|3月|マーチ", "April|4月|エイプリル", "May|5月|メイ", "June|6月|ジューン", "July|7月|ジュライ",
      "August|8月|オーガスト", "September|9月|セプテンバー", "October|10月|オクトーバー", "November|11月|ノーベンバー", "December|12月|ディセンバー",
      "spring|春|スプリング", "summer|夏|サマー", "fall|秋|フォール", "autumn|秋|オータム", "winter|冬|ウィンター"
    ]
  },
  {
    title: "10. 数字",
    words: [
      "one|1|ワン", "two|2|トゥー", "three|3|スリー", "four|4|フォー", "five|5|ファイブ",
      "six|6|シックス", "seven|7|セブン", "eight|8|エイト", "nine|9|ナイン", "ten|10|テン",
      "eleven|11|イレブン", "twelve|12|トゥエルブ", "twenty|20|トゥエンティ", "thirty|30|サーティ", "forty|40|フォーティ",
      "fifty|50|フィフティ", "hundred|100|ハンドレッド", "first|1番目の|ファースト", "second|2番目の|セカンド", "third|3番目の|サード"
    ]
  },
  {
    title: "11. 色",
    words: [
      "color|色|カラー", "white|白|ホワイト", "red|赤|レッド", "brown|茶色|ブラウン", "blue|青|ブルー",
      "pink|ピンク|ピンク", "yellow|黄色|イエロー", "orange|オレンジ色|オレンジ", "green|緑|グリーン", "purple|紫色|パープル",
      "black|黒|ブラック"
    ]
  },
  {
    title: "12. 形容詞（様子・状態）",
    words: [
      "big|大きい|ビッグ", "small|小さい|スモール", "tall|背が高い|トール", "short|短い、背が低い|ショート", "long|長い|ロング",
      "new|新しい|ニュー", "old|古い、年をとった|オールド", "young|若い|ヤング", "good|良い|グッド", "bad|悪い|バッド",
      "glad|うれしい|グラッド", "happy|幸せな、嬉しい|ハッピー", "sad|悲しい|サッド", "hungry|お腹がすいた|ハングリー", "hot|暑い、熱い|ホット",
      "cold|寒い、冷たい|コールド", "warm|暖かい|ウォーム", "cool|涼しい、かっこいい|クール", "beautiful|美しい|ビューティフル", "cute|かわいい|キュート",
      "nice|すてきな、親切な|ナイス", "busy|忙しい|ビジー", "free|暇な、自由な|フリー", "fast|速い|ファースト", "slow|遅い|スロー",
      "high|高い|ハイ", "low|低い|ロー", "hard|難しい、熱心に|ハード", "easy|簡単な|イージー", "sorry|すまなく思って|ソーリー",
      "thirsty|のどが渇いた|サースティ", "many|たくさんの（数）|メニー", "much|たくさんの（量）|マッチ", "some|いくつかの|サム", "any|いくつかの（疑問・否定）|エニー"
    ]
  },
  {
    title: "13. 副詞",
    words: [
      "very|とても|ベリー", "often|よく、しばしば|オプン", "sometimes|時々|サムタイムズ", "always|いつも|オールウェイズ", "usually|たいてい|ユージュアリー",
      "really|本当に|リアリー", "together|一緒に|トゥギャザー", "now|今|ナウ", "then|その時、それから|ゼン", "too|〜もまた、〜すぎる|トゥー",
      "well|上手に、ええと|ウェル", "here|ここに|ヒア", "there|そこに|ゼア"
    ]
  },
  {
    title: "14. 前置詞・接続詞・冠詞・その他",
    words: [
      "in|〜の中に|イン", "on|〜の上に|オン", "at|〜で（地点・時間）|アット", "to|〜へ|トゥ", "for|〜のために|フォー",
      "from|〜から|フロム", "with|〜と一緒に|ウィズ", "under|〜の下に|アンダー", "by|〜のそばに|バイ", "about|〜について|アバウト",
      "but|しかし|バット", "or|または|オア", "so|だから|ソー", "because|なぜなら|ビコーズ", "a|1つの|ア", "an|1つの|アン",
      "the|その|ザ", "yes|はい|イエス", "no|いいえ|ノー", "not|〜ではない|ノット", "and|〜と、そして|アンド"
    ]
  },
  {
    title: "15. 挨拶・決まり文句",
    words: [
      "hello|こんにちは|ハロー", "hi|やあ|ハイ", "goodbye|さようなら|グッドバイ", "bye|じゃあね|バイ", "please|お願いします|プリーズ",
      "thank you|ありがとう|サンキュー", "thanks|ありがとう|サンクス", "welcome|ようこそ|ウェルカム", "excuse me|すみません|エクスキューズ・ミー", "pardon|もう一度言ってください|パードン",
      "name|名前|ネーム", "Mr.|〜さん（男性）|ミスター", "Ms.|〜さん（女性）|ミズ"
    ]
  }
];

// データパース
let globalSetCounter = 1;
const categories = rawData.map((cat, i) => {
  const wordsList = cat.words.map(w => {
    const [en, ja, kana] = w.split('|');
    return { en, ja, kana };
  });
  
  const chunks = [];
  for (let j = 0; j < wordsList.length; j += 7) {
    chunks.push({
      globalSetId: globalSetCounter++,
      words: wordsList.slice(j, j + 7),
      startIndex: j + 1,
      endIndex: Math.min(j + 7, wordsList.length)
    });
  }

  return {
    id: i,
    title: cat.title,
    words: wordsList,
    chunks: chunks
  };
});

export default function App() {
  const [activeView, setActiveView] = useState('HOME');
  const [currentCategory, setCurrentCategory] = useState(null);
  const [currentSetWords, setCurrentSetWords] = useState([]);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isError, setIsError] = useState(false);
  const [hasMistakedCurrent, setHasMistakedCurrent] = useState(false);
  const [isReviewMode, setIsReviewMode] = useState(false);
  const [sessionMistakes, setSessionMistakes] = useState(0); // 追加：現在のセットでの間違え数

  // localStorageから間違えた単語を読み込む
  const [wrongWords, setWrongWords] = useState(() => {
    try {
      const saved = localStorage.getItem('eiken5_wrongWords');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Failed to load wrong words", e);
      return [];
    }
  });

  // wrongWordsが更新されたらlocalStorageに保存
  useEffect(() => {
    try {
      localStorage.setItem('eiken5_wrongWords', JSON.stringify(wrongWords));
    } catch (e) {
      console.error("Failed to save wrong words", e);
    }
  }, [wrongWords]);

  // 音声再生
  const playAudio = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const startStudy = (words, reviewMode = false) => {
    setCurrentSetWords(words);
    setCurrentWordIndex(0);
    setIsFlipped(false);
    setInputValue("");
    setIsError(false);
    setHasMistakedCurrent(false);
    setIsReviewMode(reviewMode);
    setSessionMistakes(0); // リセット
    setActiveView('STUDY');
  };

  const handleNext = () => {
    const currentWord = currentSetWords[currentWordIndex];
    
    if (isReviewMode) {
      // 復習モードで1度も間違えずに正解したら、間違えたリストから削除
      if (!hasMistakedCurrent) {
        setWrongWords(prev => prev.filter(w => w.en !== currentWord.en));
      }
    } else {
      // 通常モードで間違えていたらリストに追加（重複排除）
      if (hasMistakedCurrent) {
        setWrongWords(prev => {
          if (prev.some(w => w.en === currentWord.en)) return prev;
          return [...prev, currentWord];
        });
      }
    }

    if (currentWordIndex < currentSetWords.length - 1) {
      setCurrentWordIndex(prev => prev + 1);
      setIsFlipped(false);
      setInputValue("");
      setIsError(false);
      setHasMistakedCurrent(false);
    } else {
      setActiveView('RESULT');
    }
  };

  const checkAnswer = () => {
    const currentWord = currentSetWords[currentWordIndex];
    // ピリオドやコンマを無視し、小文字にして比較（Mr. などを考慮）
    const cleanStr = (str) => str.replace(/[.,]/g, '').trim().toLowerCase();
    
    if (cleanStr(inputValue) === cleanStr(currentWord.en)) {
      setIsError(false);
      handleNext();
    } else {
      if (!hasMistakedCurrent) {
        setSessionMistakes(prev => prev + 1);
      }
      setIsError(true);
      setHasMistakedCurrent(true);
      setTimeout(() => setIsError(false), 500); // 揺れるアニメーションのリセット
    }
  };

  // エンターキーでの裏返し判定
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeView === 'STUDY' && !isFlipped && e.key === 'Enter') {
        setIsFlipped(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeView, isFlipped]);

  const renderHome = () => (
    <div className="animate-fadeIn pb-10">
      <div className="mb-8 p-6 md:p-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl text-white shadow-lg relative overflow-hidden">
        <h2 className="text-2xl md:text-3xl font-bold mb-2 tracking-wide">英検5級 単語学習</h2>
        <p className="text-blue-100 text-sm md:text-base font-medium">頻出332語をマスターしよう！</p>
        
        {wrongWords.length > 0 && (
          <button 
            onClick={() => {
              // 復習モード専用のカテゴリデータを作成
              const chunks = [];
              for (let j = 0; j < wrongWords.length; j += 7) {
                chunks.push({
                  globalSetId: "復習-" + (Math.floor(j/7) + 1),
                  words: wrongWords.slice(j, j + 7),
                  startIndex: j + 1,
                  endIndex: Math.min(j + 7, wrongWords.length)
                });
              }
              setCurrentCategory({ title: "復習モード", words: wrongWords, chunks });
              setActiveView('SET_SELECTION');
              setIsReviewMode(true);
            }}
            className="mt-6 flex items-center justify-between w-full md:w-2/3 lg:w-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-3 rounded-xl transition-all shadow-sm font-medium border border-white/20"
          >
            <div className="flex items-center gap-2">
              <RotateCcw size={20} />
              <span>間違えた問題を復習</span>
            </div>
            <span className="bg-red-500 text-white text-xs md:text-sm font-bold px-3 py-1 rounded-full shadow-inner">
              {wrongWords.length} 語
            </span>
          </button>
        )}
      </div>

      <h3 className="font-bold text-gray-700 mb-4 px-2 text-lg">カテゴリ一覧</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat, i) => (
          <button
            key={i}
            onClick={() => {
              setCurrentCategory(cat);
              setActiveView('SET_SELECTION');
              setIsReviewMode(false);
            }}
            className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow text-left flex flex-col justify-between border border-gray-100 group h-full"
          >
            <div className="flex justify-between items-start w-full mb-2">
              <span className="font-medium text-gray-800 group-hover:text-blue-600 transition-colors text-lg leading-tight">{cat.title}</span>
              <span className="text-xs font-bold text-gray-500 bg-gray-100 px-3 py-1 rounded-full whitespace-nowrap ml-2">
                {cat.words.length}語
              </span>
            </div>
            <div className="text-xs text-gray-400 font-medium">
               セット {cat.chunks[0]?.globalSetId} 〜 {cat.chunks[cat.chunks.length - 1]?.globalSetId}
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderSetSelection = () => (
    <div className="animate-fadeIn">
      <div className="flex items-center mb-6 px-2">
        <button onClick={() => setActiveView('HOME')} className="text-gray-400 hover:text-gray-700 p-2 -ml-2 transition-colors">
          <Home size={24} />
        </button>
        <h2 className="text-xl md:text-2xl font-bold ml-2 text-gray-800">{currentCategory.title}</h2>
      </div>

      {!currentCategory.chunks || currentCategory.chunks.length === 0 ? (
        <div className="text-center text-gray-500 mt-10 p-8 bg-white rounded-2xl shadow-sm border border-gray-100 max-w-lg mx-auto">
          <CheckCircle size={48} className="mx-auto text-green-400 mb-4" />
          <p className="font-medium text-lg">復習する単語はありません。</p>
          <p className="text-sm mt-2">よくできました！</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {currentCategory.chunks.map((chunk, i) => (
            <button
              key={i}
              onClick={() => startStudy(chunk.words, isReviewMode)}
              className="bg-white p-5 rounded-xl shadow-sm hover:border-blue-500 border-2 border-transparent transition-all text-left flex justify-between items-center group"
            >
              <div>
                <div className="font-bold text-blue-600 mb-1 text-lg">
                  セット {chunk.globalSetId}
                </div>
                <div className="text-sm text-gray-500 font-medium">
                  {chunk.startIndex} 〜 {chunk.endIndex} 語目
                </div>
              </div>
              <ChevronRight size={24} className="text-gray-300 group-hover:text-blue-500 transition-colors" />
            </button>
          ))}
        </div>
      )}
    </div>
  );

  const renderStudy = () => {
    const currentWord = currentSetWords[currentWordIndex];
    if (!currentWord) return null;

    return (
      <div className="flex flex-col h-full animate-fadeIn max-w-2xl mx-auto">
        {/* Progress */}
        <div className="mb-6 flex items-center gap-4 px-2">
          <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden shadow-inner">
            <div 
              className="h-full bg-blue-500 transition-all duration-300 ease-out" 
              style={{ width: `${((currentWordIndex) / currentSetWords.length) * 100}%` }}
            />
          </div>
          <span className="text-sm md:text-base font-bold text-gray-400 whitespace-nowrap">
            {currentWordIndex + 1} / {currentSetWords.length}
          </span>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-10 flex-1 flex flex-col items-center justify-center min-h-[420px] md:min-h-[500px] relative overflow-hidden">
          {!isFlipped ? (
            // === Front ===
            <div className="flex flex-col items-center w-full animate-fadeIn text-center">
              <h2 className="text-5xl md:text-6xl font-extrabold text-gray-800 mb-8 tracking-wide">{currentWord.en}</h2>
              <p className="text-lg md:text-xl font-medium text-gray-500 mb-10">意味を答えなさい</p>
              
              <button 
                onClick={() => playAudio(currentWord.en)}
                className="flex items-center gap-2 px-6 py-3 md:text-lg bg-blue-50 text-blue-600 rounded-full font-bold hover:bg-blue-100 mb-12 transition-colors border border-blue-100"
              >
                <Play size={20} className="fill-current" /> 発音を聞く
              </button>

              <button 
                onClick={() => setIsFlipped(true)}
                className="w-full max-w-md py-4 md:py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg md:text-xl shadow-md hover:bg-blue-700 hover:shadow-lg transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                答えを見る <ChevronRight size={24} />
              </button>
              <p className="text-sm text-gray-400 mt-4">または Enterキー</p>
            </div>
          ) : (
            // === Back ===
            <div className="flex flex-col items-center w-full animate-fadeIn text-center">
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">{currentWord.ja}</h2>
                <div className="inline-flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl border border-gray-100">
                  <span className="text-xs md:text-sm font-bold text-gray-400 bg-white px-2 py-0.5 rounded shadow-sm border border-gray-100">発音</span>
                  <span className="text-gray-600 font-medium md:text-lg">{currentWord.kana}</span>
                </div>
              </div>

              <button 
                onClick={() => playAudio(currentWord.en)}
                className="flex items-center gap-2 px-6 py-3 md:text-lg bg-blue-50 text-blue-600 rounded-full font-bold hover:bg-blue-100 mb-10 transition-colors border border-blue-100"
              >
                <Play size={20} className="fill-current" /> 発音を聞く
              </button>

              <div className="w-full max-w-md mb-6">
                <label className="block text-sm md:text-base font-medium text-gray-500 mb-3">スペルをタイピングしてください</label>
                <input
                  autoFocus
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && checkAnswer()}
                  className={`w-full text-center text-3xl md:text-4xl font-bold p-4 md:p-5 border-2 rounded-2xl focus:outline-none transition-all shadow-sm ${
                    isError 
                      ? 'border-red-400 bg-red-50 text-red-600 animate-shake focus:border-red-500' 
                      : 'border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-50 text-gray-800'
                  }`}
                  placeholder="type here..."
                  autoCapitalize="none"
                  autoComplete="off"
                  spellCheck="false"
                />
                <div className="h-6 mt-2">
                  {isError && <p className="text-red-500 text-sm md:text-base font-bold">スペルが違います。もう一度！</p>}
                </div>
              </div>

              <button 
                onClick={checkAnswer}
                className="w-full max-w-md py-4 md:py-5 bg-green-500 text-white rounded-2xl font-bold text-lg md:text-xl shadow-md hover:bg-green-600 hover:shadow-lg transition-all active:scale-[0.98]"
              >
                判定する
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderResult = () => (
    <div className="flex flex-col items-center justify-center min-h-[500px] text-center animate-fadeIn bg-white rounded-3xl shadow-sm border border-gray-100 p-8 max-w-2xl mx-auto">
      <div className="bg-green-50 p-5 rounded-full mb-6">
        <CheckCircle size={72} className="text-green-500" />
      </div>
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-3">学習クリア！</h2>
      <p className="text-gray-500 mb-6 font-medium md:text-lg">このセットの単語を学習し終えました。</p>
      
      {sessionMistakes > 0 && (
        <div className="bg-red-50 text-red-700 px-6 py-4 rounded-xl mb-8 w-full font-medium">
          <p>今回のセットで <span className="font-bold text-xl">{sessionMistakes}</span> 個の単語を間違えました。</p>
          <p className="text-sm mt-1">ホーム画面の「間違えた問題を復習」から再挑戦できます。</p>
        </div>
      )}

      {sessionMistakes === 0 && (
        <div className="bg-blue-50 text-blue-700 px-6 py-4 rounded-xl mb-8 w-full font-medium">
          <p>全問一発正解！素晴らしいです！🎉</p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4 w-full">
        <button 
          onClick={() => setActiveView('SET_SELECTION')}
          className="flex-1 py-4 bg-blue-50 text-blue-700 rounded-2xl font-bold hover:bg-blue-100 transition-colors border border-blue-100 md:text-lg"
        >
          他のセットを選ぶ
        </button>
        <button 
          onClick={() => setActiveView('HOME')}
          className="flex-1 py-4 bg-gray-50 text-gray-600 rounded-2xl font-bold hover:bg-gray-100 transition-colors border border-gray-200 md:text-lg"
        >
          ホームへ戻る
        </button>
      </div>
    </div>
  );

  return (
    <>
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          50% { transform: translateX(5px); }
          75% { transform: translateX(-5px); }
        }
        .animate-shake { animation: shake 0.3s ease-in-out; }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out forwards; }
      `}</style>
      
      <div className="min-h-screen bg-gray-50 text-gray-800 font-sans pb-10 selection:bg-blue-200">
        <header className="bg-white shadow-sm sticky top-0 z-10 border-b border-gray-100">
          <div className="max-w-5xl mx-auto p-4 flex items-center justify-between">
            <h1 className="font-extrabold text-lg md:text-xl text-gray-700 flex items-center gap-2 cursor-pointer" onClick={() => setActiveView('HOME')}>
              <span className="bg-blue-600 text-white rounded-[4px] px-2 py-0.5 text-xs md:text-sm tracking-wider">EIKEN 5</span>
              Vocabulary
            </h1>
            {wrongWords.length > 0 && activeView !== 'HOME' && (
              <button 
                onClick={() => {
                  const chunks = [];
                  for (let j = 0; j < wrongWords.length; j += 7) {
                    chunks.push({
                      globalSetId: "復習-" + (Math.floor(j/7) + 1),
                      words: wrongWords.slice(j, j + 7),
                      startIndex: j + 1,
                      endIndex: Math.min(j + 7, wrongWords.length)
                    });
                  }
                  setCurrentCategory({ title: "復習モード", words: wrongWords, chunks });
                  setActiveView('SET_SELECTION');
                  setIsReviewMode(true);
                }}
                className="text-xs md:text-sm font-bold text-red-500 bg-red-50 px-3 py-1.5 rounded-full hover:bg-red-100 transition-colors flex items-center gap-1 border border-red-100"
              >
                <RotateCcw size={14} /> 復習 ({wrongWords.length})
              </button>
            )}
          </div>
        </header>

        <main className="max-w-5xl mx-auto p-4 md:p-6 pt-6 md:pt-8">
          {activeView === 'HOME' && renderHome()}
          {activeView === 'SET_SELECTION' && renderSetSelection()}
          {activeView === 'STUDY' && renderStudy()}
          {activeView === 'RESULT' && renderResult()}
        </main>
      </div>
    </>
  );
}