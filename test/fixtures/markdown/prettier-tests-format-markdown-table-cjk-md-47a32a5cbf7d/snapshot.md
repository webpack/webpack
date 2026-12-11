## tokenizes: tokens

```
enter:paragraph[0,60] enter:chunk-text[0,59] enter:data[0,59] exit:data[0,59] exit:chunk-text[0,59] exit:paragraph[0,60] end=60
```

## parses: tree

```
Root[0,60]
  children: Paragraph[0,60]
    children: Text[0,59] value="| abc | def | ghi |\n| --- | --- | --- |\n| 第一欄 | 第二欄 | 第三欄 |"
```

## prints {"mode":"beautify"}: code

```
| abc | def | ghi |
| --- | --- | --- |
| 第一欄 | 第二欄 | 第三欄 |
```
