
# 出典・音声・検証

## 教材の位置づけ

本文、例文、問題、会話、読解文、登場人物、Ankiカードは、すべてこの教材のために作成したオリジナルです。教科書の本文・問題・登場人物は使用していません。U14A・U15A・U17A・U17B（補充単元）とR03（総まとめテスト）の解説・問題・会話の原案は生成AI（Google Gemini）で作成し、答え・別解・既習事項の順序を別の確認者が点検したうえで、編集して掲載しています。リポジトリの[Apache License 2.0](../LICENSE)で公開しています。

個人制作の補助教材です。学校・出版社・入試主催者の公式教材ではなく、外部の教員や試験団体による査読や難易度の標準化を受けていません。成績・偏差値・合格を保証するものではありません。

## 範囲と順序の参照先

確認日：2026年12月12日

- 文部科学省「中学校学習指導要領（平成29年告示）解説 外国語編」 https://www.mext.go.jp/a_menu/shotou/new-cs/1387016.htm
- 東京書籍 NEW HORIZON 令和7年度 年間指導計画 https://ten.tokyo-shoseki.co.jp/text/chu/list/keikaku/
- 三省堂 NEW CROWN 令和7年度 指導・学習内容一覧 https://tb.sanseido-publ.co.jp/j-school/js-english/
- 開隆堂 SUNSHINE 令和7年度 年間指導計画 https://www.kairyudo.co.jp/contents/04_shiryo/nenkei/chu/data/siryo_nenkei_1.pdf
- 光村図書 Here We Go! 令和7年度 年間指導計画 https://www.mitsumura-tosho.co.jp/kyokasho/c-eigo/keikaku

教科書の単元名と月は、各出版社が公開している計画資料から引用した事実情報です。学校ごとの進度は異なります。

## Ankiの形式

- Anki Manual, Importing — Text Files https://docs.ankiweb.net/manual/importing/text-files
- Anki Manual, Importing — Packaged Decks https://docs.ankiweb.net/manual/importing/packaged-decks

APKGは生成スクリプト（`english-g7/tools/build.py`、genanki 0.13.1を使用）で作成しています。NoteIDから決まるGUIDを使うため、再生成しても同じカードとして更新されます。

## 音声

すべての音声は、英文から音声合成で生成しました。人の声の録音ではありません。

|項目|内容|
|---|---|
|音声合成モデル|Kokoro-82M v1.0（hexgrad、Apache License 2.0） https://huggingface.co/hexgrad/Kokoro-82M|
|実行ライブラリ|kokoro-onnx 0.6.1（MIT License） https://github.com/thewh1teagle/kokoro-onnx|
|音声|アメリカ英語の合成音声（af_heart、af_sarah、af_bella、af_kore、am_michael、am_fenrir、am_puck、am_eric、am_adam）|
|形式|MP3、モノラル、24 kHz、48 kbps|

発音記号への変換には、生成時だけeSpeak NG（GPL-3.0）をphonemizer経由で使用しています。これらのプログラムは配布物に含みません。

合成音声は自然に聞こえるように作られていますが、人の話し方と完全に同じではありません。学校の音声教材や先生の発音も合わせて聞いてください。

## 検証

- <strong>音声と文字の一致</strong>：すべての音声ファイルを音声認識（faster-whisper、Whisper small.en）で文字に起こし、スクリプトと単語単位で比較しました。結果は[AUDIO_TEST.json](AUDIO_TEST.json)にあります。音声認識の誤り（1語だけの音声を似た音の語として書き起こす、固有名詞の表記ゆれなど）は、合成に使った発音記号を確かめたうえで、理由とともに[asr-review.yaml](https://github.com/lkjsxc/a/blob/main/english-g7/source/asr-review.yaml)に記録しています。
- <strong>発音</strong>：音声認識では見つからない誤り（つづりが同じで発音が違う read〈過去形〉・live・lives・use・close、Ms.、人名・地名）を見つけるため、合成するすべての文の発音記号を確認し、誤っていたものは発音記号を指定して作り直しました。
- <strong>音声ファイル</strong>：再生時間が0秒より長いこと、モノラル24 kHzのMP3であること、ページ内のすべての音声が公開されていることを、サイトの検査で確認しています。
- <strong>Anki</strong>：Anki 26.11の公式バックエンドで、APKGとTSVをそれぞれ新しいコレクションに読み込み、ノート数、カード数、GUID、音声ファイル、再読み込み時に重複しないことを確認しました。結果は[ANKI_IMPORT_TEST.json](ANKI_IMPORT_TEST.json)にあります。
- <strong>問題と解答</strong>：生成時に、空所の数と解答の数、選択肢に解答が含まれること、並べかえの語と解答の一致、すべての問題に解説があること、英単語のつづりを自動で検査しています。集計は[BUILD_REPORT.json](BUILD_REPORT.json)にあります。

誤りを見つけた場合は、各ページの「誤りの報告」から知らせてください。
