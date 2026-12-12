## tokenizes: tokens

```
enter:paragraph[0,104] enter:chunk-text[0,103] enter:data[0,103] exit:data[0,103] exit:chunk-text[0,103] exit:paragraph[0,104] enter:line-ending-blank[104,105] exit:line-ending-blank[104,105] enter:paragraph[105,411] enter:chunk-text[105,410] enter:data[105,410] exit:data[105,410] exit:chunk-text[105,410] exit:paragraph[105,411] enter:line-ending-blank[411,412] exit:line-ending-blank[411,412] enter:paragraph[412,420] enter:chunk-text[412,419] enter:data[412,419] exit:data[412,419] exit:chunk-text[412,419] exit:paragraph[412,420] enter:line-ending-blank[420,421] exit:line-ending-blank[420,421] enter:paragraph[421,468] enter:chunk-text[421,467] enter:data[421,467] exit:data[421,467] exit:chunk-text[421,467] exit:paragraph[421,468] enter:line-ending-blank[468,469] exit:line-ending-blank[468,469] enter:paragraph[469,480] enter:chunk-text[469,479] enter:data[469,479] exit:data[469,479] exit:chunk-text[469,479] exit:paragraph[469,480] enter:line-ending-blank[480,481] exit:line-ending-blank[480,481] enter:paragraph[481,519] enter:chunk-text[481,518] enter:data[481,518] exit:data[481,518] exit:chunk-text[481,518] exit:paragraph[481,519] enter:line-ending-blank[519,520] exit:line-ending-blank[519,520] enter:paragraph[520,543] enter:chunk-text[520,542] enter:data[520,542] exit:data[520,542] exit:chunk-text[520,542] exit:paragraph[520,543] end=543
```

## parses: tree

```
Root[0,543]
  children[0]: Paragraph[0,104]
    children[0]: Text[0,3] value="日本語"
    children[1]: Text[3,4] value="\n"
    children[2]: Text[4,5] value="、"
    children[3]: Text[5,6] value="\n"
    children[4]: Text[6,10] value="にほんご"
    children[5]: Text[10,11] value="\n"
    children[6]: Text[11,12] value="。"
    children[7]: Text[12,13] value="\n"
    children[8]: Text[13,16] value="汉语,"
    children[9]: Text[16,17] value="\n"
    children[10]: Text[17,20] value="中文."
    children[11]: Text[20,21] value="\n"
    children[12]: Text[21,22] value="日"
    children[13]: Text[22,23] value="\n"
    children[14]: Text[23,24] value="本"
    children[15]: Text[24,25] value="\n"
    children[16]: Text[25,26] value="語"
    children[17]: Text[26,27] value="\n"
    children[18]: Text[27,28] value="，"
    children[19]: Text[28,29] value="\n"
    children[20]: Text[29,30] value="に"
    children[21]: Text[30,31] value="\n"
    children[22]: Text[31,32] value="ほ"
    children[23]: Text[32,33] value="\n"
    children[24]: Text[33,34] value="ん"
    children[25]: Text[34,35] value="\n"
    children[26]: Text[35,36] value="ご"
    children[27]: Text[36,37] value="\n"
    children[28]: Text[37,38] value="．"
    children[29]: Text[38,39] value="\n"
    children[30]: Text[39,46] value="English"
    children[31]: Text[46,47] value="\n"
    children[32]: Text[47,54] value="words!?"
    children[33]: Text[54,55] value="\n"
    children[34]: Text[55,57] value="漢字"
    children[35]: Text[57,58] value="\n"
    children[36]: Text[58,59] value="！"
    children[37]: Text[59,60] value="\n"
    children[38]: Text[60,62] value="汉字"
    children[39]: Text[62,63] value="\n"
    children[40]: Text[63,64] value="？"
    children[41]: Text[64,65] value="\n"
    children[42]: Text[65,70] value="「セリフ」"
    children[43]: Text[70,71] value="\n"
    children[44]: Text[71,75] value="(括弧)"
    children[45]: Text[75,76] value="\n"
    children[46]: Text[76,78] value="文字"
    children[47]: Text[78,79] value="\n"
    children[48]: Text[79,83] value="（括弧）"
    children[49]: Text[83,84] value="\n"
    children[50]: Text[84,86] value="文字"
    children[51]: Text[86,87] value="\n"
    children[52]: Text[87,91] value="【括弧】"
    children[53]: Text[91,92] value="\n"
    children[54]: Text[92,95] value="日本語"
    children[55]: Text[95,96] value="\n"
    children[56]: Text[96,103] value="English"
  children[1]: Paragraph[105,411]
    children[0]: Text[105,123] value="「禁則（きんそく）処理（しょり）！」"
    children[1]: Text[123,124] value="\n"
    children[2]: Text[124,142] value="「禁則（きんそく）処理（しょり）！」"
    children[3]: Text[142,143] value="\n"
    children[4]: Text[143,161] value="「禁則（きんそく）処理（しょり）！」"
    children[5]: Text[161,162] value="\n"
    children[6]: Text[162,179] value="「禁則（きんそく）処理（しょり）」"
    children[7]: Text[179,180] value="\n"
    children[8]: Text[180,198] value="「禁則（きんそく）処理（しょり）！」"
    children[9]: Text[198,199] value="\n"
    children[10]: Text[199,217] value="「禁則（きんそく）処理（しょり）！」"
    children[11]: Text[217,218] value="\n"
    children[12]: Text[218,235] value="「禁則（きんそく）処理（しょり）」"
    children[13]: Text[235,236] value="\n"
    children[14]: Text[236,253] value="「禁則（きんそく）処理（しょり）」"
    children[15]: Text[253,254] value="\n"
    children[16]: Text[254,275] value="「禁則（きんそく）処理（しょり）！！！！」"
    children[17]: Text[275,276] value="\n"
    children[18]: Text[276,296] value="「禁則（きんそく）処理（しょり）！！！」"
    children[19]: Text[296,297] value="\n"
    children[20]: Text[297,315] value="「禁則（きんそく）処理（しょり）！」"
    children[21]: Text[315,316] value="\n"
    children[22]: Text[316,334] value="「禁則（きんそく）処理（しょり）！」"
    children[23]: Text[334,335] value="\n"
    children[24]: Text[335,353] value="「禁則（きんそく）処理（しょり）！」"
    children[25]: Text[353,354] value="\n"
    children[26]: Text[354,372] value="「禁則（きんそく）処理（しょり）！」"
    children[27]: Text[372,373] value="\n"
    children[28]: Text[373,391] value="「禁則（きんそく）処理（しょり）！」"
    children[29]: Text[391,392] value="\n"
    children[30]: Text[392,410] value="「禁則（きんそく）処理（しょり）！」"
  children[2]: Paragraph[412,420]
    children[0]: Text[412,414] value="中点"
    children[1]: Text[414,415] value="\n"
    children[2]: Text[415,416] value="・"
    children[3]: Text[416,417] value="\n"
    children[4]: Text[417,419] value="中点"
  children[3]: Paragraph[421,468]
    children[0]: Text[421,461] value="禁則処理にわざと違反した文章のテストを今から行います。準備はいいでしょうか？レデ"
    children[1]: Text[461,462] value="\n"
    children[2]: Text[462,467] value="ィ、ゴー！"
  children[4]: Paragraph[469,480]
    children: LinkReference[469,479] name="ウ ィキペディア" value="ウ\nィキペディア"
      children[0]: Text[470,471] value="ウ"
      children[1]: Text[471,472] value="\n"
      children[2]: Text[472,478] value="ィキペディア"
  children[5]: Definition[481,519] name="ウ ィキペディア" value="ウ\nィキペディア" url[493,518]
  children[6]: Paragraph[520,543]
    children[0]: Text[520,522] value="C言"
    children[1]: Text[522,523] value="\n"
    children[2]: Text[523,524] value="語"
    children[3]: Text[524,525] value="\n"
    children[4]: Text[525,526] value="・"
    children[5]: Text[526,527] value="\n"
    children[6]: Text[527,530] value="C++"
    children[7]: Text[530,531] value="\n"
    children[8]: Text[531,532] value="・"
    children[9]: Text[532,533] value="\n"
    children[10]: Text[533,535] value="Go"
    children[11]: Text[535,536] value="\n"
    children[12]: Text[536,537] value="・"
    children[13]: Text[537,538] value="\n"
    children[14]: Text[538,542] value="Rust"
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

## prints {"mode":"copy"}: code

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
