## tokenizes: tokens

```
enter:paragraph[0,97] enter:chunk-text[0,96] enter:data[0,96] exit:data[0,96] exit:chunk-text[0,96] exit:paragraph[0,97] end=97
```

## parses: tree

```
Root[0,97]
  children: Paragraph[0,97]
    children[0]: Text[0,7] value="English"
    children[1]: Text[7,8] value="\n"
    children[2]: Text[8,15] value="English"
    children[3]: Text[15,16] value="\n"
    children[4]: Text[16,19] value="日本語"
    children[5]: Text[19,20] value="\n"
    children[6]: Text[20,68] value="日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語"
    children[7]: Text[68,69] value="\n"
    children[8]: Text[69,72] value="日本語"
    children[9]: Text[72,73] value="\n"
    children[10]: Text[73,76] value="한국어"
    children[11]: Text[76,77] value="\n"
    children[12]: Text[77,80] value="한국어"
    children[13]: Text[80,81] value="\n"
    children[14]: Text[81,83] value="中文"
    children[15]: Text[83,84] value="\n"
    children[16]: Text[84,87] value="中文！"
    children[17]: Text[87,88] value="\n"
    children[18]: Text[88,91] value="한국어"
    children[19]: Text[91,92] value="\n"
    children[20]: Text[92,96] value="（中文）"
```

## prints {"mode":"beautify"}: code

```
English
English
日本語
日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語
日本語
한국어
한국어
中文
中文！
한국어
（中文）
```

## prints {"mode":"copy"}: code

```
English
English
日本語
日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語
日本語
한국어
한국어
中文
中文！
한국어
（中文）

```
