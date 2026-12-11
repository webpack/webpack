## tokenizes: tokens

```
enter:paragraph[0,104] enter:chunk-text[0,103] enter:data[0,103] exit:data[0,103] exit:chunk-text[0,103] exit:paragraph[0,104] enter:line-ending-blank[104,105] exit:line-ending-blank[104,105] enter:paragraph[105,411] enter:chunk-text[105,410] enter:data[105,410] exit:data[105,410] exit:chunk-text[105,410] exit:paragraph[105,411] enter:line-ending-blank[411,412] exit:line-ending-blank[411,412] enter:paragraph[412,420] enter:chunk-text[412,419] enter:data[412,419] exit:data[412,419] exit:chunk-text[412,419] exit:paragraph[412,420] enter:line-ending-blank[420,421] exit:line-ending-blank[420,421] enter:paragraph[421,468] enter:chunk-text[421,467] enter:data[421,467] exit:data[421,467] exit:chunk-text[421,467] exit:paragraph[421,468] enter:line-ending-blank[468,469] exit:line-ending-blank[468,469] enter:paragraph[469,480] enter:chunk-text[469,479] enter:data[469,479] exit:data[469,479] exit:chunk-text[469,479] exit:paragraph[469,480] enter:line-ending-blank[480,481] exit:line-ending-blank[480,481] enter:paragraph[481,519] enter:chunk-text[481,518] enter:data[481,518] exit:data[481,518] exit:chunk-text[481,518] exit:paragraph[481,519] enter:line-ending-blank[519,520] exit:line-ending-blank[519,520] enter:paragraph[520,543] enter:chunk-text[520,542] enter:data[520,542] exit:data[520,542] exit:chunk-text[520,542] exit:paragraph[520,543] end=543
```

## parses: tree

```
Root[0,543]
  children[0]: Paragraph[0,104]
    children: Text[0,103] value="日本語\n、\nにほんご\n。\n汉语,\n中文.\n日\n本\n語\n，\nに\nほ\nん\nご\n．\nEnglish\nwords!?\n漢字\n！\n汉字\n？\n「セリフ」\n(括弧)\n文字\n（括弧）\n文字\n【括弧】\n日本語\nEnglish"
  children[1]: Paragraph[105,411]
    children: Text[105,410] value="「禁則（きんそく）処理（しょり）！」\n「禁則（きんそく）処理（しょり）！」\n「禁則（きんそく）処理（しょり）！」\n「禁則（きんそく）処理（しょり）」\n「禁則（きんそく）処理（しょり）！」\n「禁則（きんそく）処理（しょり）！」\n「禁則（きんそく）処理（しょり）」\n「禁則（きんそく）処理（しょり）」\n「禁則（きんそく）処理（しょり）！！！！」\n「禁則（きんそく）処理（しょり）！！！」\n「禁則（きんそく）処理（しょり）！」\n「禁則（きんそく）処理（しょり）！」\n「禁則（きんそく）処理（しょり）！」\n「禁則（きんそく）処理（しょり）！」\n「禁則（きんそく）処理（しょり）！」\n「禁則（きんそく）処理（しょり）！」"
  children[2]: Paragraph[412,420]
    children: Text[412,419] value="中点\n・\n中点"
  children[3]: Paragraph[421,468]
    children: Text[421,467] value="禁則処理にわざと違反した文章のテストを今から行います。準備はいいでしょうか？レデ\nィ、ゴー！"
  children[4]: Paragraph[469,480]
    children: Text[469,479] value="[ウ\nィキペディア]"
  children[5]: Paragraph[481,519]
    children: Text[481,518] value="[ウ\nィキペディア]: https://ja.wikipedia.org/"
  children[6]: Paragraph[520,543]
    children: Text[520,542] value="C言\n語\n・\nC++\n・\nGo\n・\nRust"
```

## prints {"mode":"beautify"}: code

```
日本語
、
にほんご
。
汉语,
中文.
日
本
語
，
に
ほ
ん
ご
．
English
words!?
漢字
！
汉字
？
「セリフ」
(括弧)
文字
（括弧）
文字
【括弧】
日本語
English

「禁則（きんそく）処理（しょり）！」
「禁則（きんそく）処理（しょり）！」
「禁則（きんそく）処理（しょり）！」
「禁則（きんそく）処理（しょり）」
「禁則（きんそく）処理（しょり）！」
「禁則（きんそく）処理（しょり）！」
「禁則（きんそく）処理（しょり）」
「禁則（きんそく）処理（しょり）」
「禁則（きんそく）処理（しょり）！！！！」
「禁則（きんそく）処理（しょり）！！！」
「禁則（きんそく）処理（しょり）！」
「禁則（きんそく）処理（しょり）！」
「禁則（きんそく）処理（しょり）！」
「禁則（きんそく）処理（しょり）！」
「禁則（きんそく）処理（しょり）！」
「禁則（きんそく）処理（しょり）！」

中点
・
中点

禁則処理にわざと違反した文章のテストを今から行います。準備はいいでしょうか？レデ
ィ、ゴー！

[ウ
ィキペディア]

[ウ
ィキペディア]: https://ja.wikipedia.org/

C言
語
・
C++
・
Go
・
Rust
```
