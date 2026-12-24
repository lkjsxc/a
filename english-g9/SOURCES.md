
# 出典・音声・検証（中3）

## 教材の位置づけ

本文、例文、問題、会話、読解文、登場人物は、すべてこの教材のために作成したオリジナルです。教科書の本文・問題・登場人物は使用していません。中3 U01の解説・問題・会話・読解文の原案は生成AI（Google Gemini）で作成し、答え・別解・既習事項の順序を別の確認者が点検したうえで、編集して掲載しています。リポジトリの[Apache License 2.0](../LICENSE)で公開しています。

個人制作の補助教材です。学校・出版社・入試主催者の公式教材ではなく、外部の教員や試験団体による査読や難易度の標準化を受けていません。成績・偏差値・合格を保証するものではありません。

## 範囲と順序の参照先

確認日：2026年12月13日

- 文部科学省「中学校学習指導要領（平成29年告示）解説 外国語編」 https://www.mext.go.jp/a_menu/shotou/new-cs/1387016.htm
- 江戸川区立の中学校（学校公開資料）「令和8年度用 Sunshine English Course 3 年間指導計画」 https://edogawa.schoolweb.ne.jp/1320040/download/document/18281264
- 岩内町立岩内第一中学校「英語科 年間指導計画（3年）」 https://www.town.iwanai.hokkaido.jp/dai1chu/wp-content/uploads/2022/05/07英語科年間指導計画（３年）.pdf

中3で学ぶ文法の順番は、学校が公開している年間指導計画から読み取った事実情報をもとに決めています。教科書や学校によって順番は異なります。

## 読解文であつかった研究

次の読解文は、書き下ろしの英文の中で実際の研究にふれています。英文は中学生向けに短くまとめたもので、論文の訳ではありません。

- 中3 M01 第4問：Mann and Cadman (2014), Creativity Research Journal 26(2)
- 中3 M02 第4問：Henkel (2014), Psychological Science 25(2)
- 中3 M03 第4問：Cristol et al. (1997), The Auk 114(2)、Nihei (1995)、Nihei and Higuchi (2001)
- 中3 E07 7.：Norton, Mochon and Ariely (2012), Journal of Consumer Psychology 22(3)。表の値は実験1B、箱の話は実験3の平均値です。文化祭の例は、このサイトの書き手が加えたもので、研究の結果ではありません。
- 中3 M04 第4問：Transport for London「Report on Holborn Station Pilot」（2015年） https://foi.tfl.gov.uk/FOI-2015-1920/2015-1920-Report%20on%20Holborn%20Station%20Pilot_Redacted.pdf 。人数は、1台のエスカレーターの朝1時間の利用者を、3週間の実験の第2週と第3週で比べたおよその値です。埼玉県と名古屋市の条例は、それぞれ2021年10月、2023年10月に施行されました。
- 中3 M05 Part 4：Spottiswoode, Begg and Begg (2016), Science 353、Spottiswoode and Wood (2023), Science 382。本文の割合は2016年の論文の値です。
- 中3 M05 Part 5：Gneezy and Rustichini (2000), The Journal of Legal Studies 29(1)。最後の段落の皿洗いの例は、このサイトの書き手が加えたもので、研究の結果ではありません。
- 中3 M04・M05 の問題の形は、公開されている過去問（埼玉・福岡・静岡・愛知・長野・神奈川・大阪など）の出題形式を参考にしました。過去問の英文や設問は使っていません。
- 中3 V03 の読解（睡眠とけが）：Milewski et al. (2014), Journal of Pediatric Orthopaedics 34(2) https://pubmed.ncbi.nlm.nih.gov/25028798/ 。112人の生徒へのアンケートで、睡眠とけがの関係を示したものです。睡眠不足がけがの原因だと証明したものではありません。
- 中3 V04 の読解（ラッコとケルプ）：Estes and Palmisano (1974), Science 185 https://pubs.usgs.gov/publication/1007670

## 音声

すべての音声は、英文から音声合成で生成しました。人の声の録音ではありません。合成の方法（Kokoro-82M v1.0、kokoro-onnx 0.6.1、アメリカ英語の合成音声、MP3・モノラル・24 kHz）は中1・中2と同じです。詳しくは[中1の出典・音声・検証](../english-g7/SOURCES.md)を見てください。

合成音声は自然に聞こえるように作られていますが、人の話し方と完全に同じではありません。学校の音声教材や先生の発音も合わせて聞いてください。

## 検証

- <strong>音声と文字の一致</strong>：すべての音声ファイルを音声認識（faster-whisper、Whisper small.en）で文字に起こし、スクリプトと単語単位で比較しました。結果は[AUDIO_TEST.json](AUDIO_TEST.json)にあります。
- <strong>音声ファイル</strong>：再生時間が0秒より長いこと、モノラル24 kHzのMP3であること、ページ内のすべての音声が公開されていることを、サイトの検査で確認しています。
- <strong>問題と解答</strong>：生成時に、空所の数と解答の数、選択肢に解答が含まれること、選択肢の正解の位置がかたよらないこと、並べかえの語と解答の一致、すべての問題に解説があること、英単語のつづりを自動で検査しています。集計は[BUILD_REPORT.json](BUILD_REPORT.json)にあります。
- <strong>Anki</strong>：中3のカードは、中1・中2とは別のノートタイプ・別のデッキ「英語 中3」のファイルとして配布しています。Ankiの公式バックエンドで、APKGとTSVの読み込みと再読み込み（ノートが増えずに更新されること）を確認しています。結果は[ANKI_IMPORT_TEST.json](ANKI_IMPORT_TEST.json)にあります。また、中1・中2のAPKGを読み込んで復習したあとに中3のAPKGを読み込んでも、中1・中2のノート・デッキ・復習の予定と記録が変わらないことを確かめています。TSVの1列目（NoteID）は `g9-u01-001` のように `g9-` で始まるので、中1・中2のTSVと両方を読み込んでも、ほかの学年のカードが上書きされることはありません。

誤りを見つけた場合は、各ページの「誤りの報告」から知らせてください。
