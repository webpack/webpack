## tokenizes: tokens

```
enter:paragraph[0,69] enter:chunk-text[0,68] enter:data[0,68] exit:data[0,68] exit:chunk-text[0,68] exit:paragraph[0,69] end=69
```

## parses: tree

```
Root[0,69]
  children: Paragraph[0,69]
    children[0]: Text[0,19] value="| abc | def | ghi |"
    children[1]: Text[19,20] value="\n"
    children[2]: Text[20,39] value="| --- | --- | --- |"
    children[3]: Text[39,40] value="\n"
    children[4]: Text[40,68] value="| 👍👍👍 | 👍👍👍 | 👍👍👍 |"
```

## prints {"mode":"beautify"}: code

```
| abc | def | ghi |
| --- | --- | --- |
| 👍👍👍 | 👍👍👍 | 👍👍👍 |
```

## prints {"mode":"copy"}: code

```
| abc | def | ghi |
| --- | --- | --- |
| 👍👍👍 | 👍👍👍 | 👍👍👍 |

```
