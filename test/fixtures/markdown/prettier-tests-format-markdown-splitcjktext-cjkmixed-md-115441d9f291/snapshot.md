## tokenizes: tokens

```
enter:paragraph[0,97] enter:chunk-text[0,96] enter:data[0,96] exit:data[0,96] exit:chunk-text[0,96] exit:paragraph[0,97] end=97
```

## parses: tree

```
Root[0,97]
  children: Paragraph[0,97]
    children: Text[0,96] value="English\nEnglish\n日本語\n日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語日本語\n日本語\n한국어\n한국어\n中文\n中文！\n한국어\n（中文）"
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
