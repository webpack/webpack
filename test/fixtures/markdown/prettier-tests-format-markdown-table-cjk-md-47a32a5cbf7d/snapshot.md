## tokenizes: tokens

```
enter:paragraph[0,60] enter:chunk-text[0,59] enter:data[0,59] exit:data[0,59] exit:chunk-text[0,59] exit:paragraph[0,60] end=60
```

## parses: tree

```
Root[0,60]
  children: Paragraph[0,60]
    children[0]: Text[0,19] value="| abc | def | ghi |"
    children[1]: Text[19,20] value="\n"
    children[2]: Text[20,39] value="| --- | --- | --- |"
    children[3]: Text[39,40] value="\n"
    children[4]: Text[40,59] value="| 第一欄 | 第二欄 | 第三欄 |"
```

## prints {"mode":"beautify"}: code

```
| abc | def | ghi |
| --- | --- | --- |
| 第一欄 | 第二欄 | 第三欄 |
```

## prints {"mode":"copy"}: code

```
| abc | def | ghi |
| --- | --- | --- |
| 第一欄 | 第二欄 | 第三欄 |

```
