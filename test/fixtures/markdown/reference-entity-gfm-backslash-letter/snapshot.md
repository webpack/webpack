## tokenizes: tokens

```
enter:paragraph[0,29] enter:chunk-text[0,28] enter:data[0,28] exit:data[0,28] exit:chunk-text[0,28] exit:paragraph[0,29] end=29
```

## parses: tree

```
Root[0,29]
  children: Paragraph[0,29]
    children[0]: Text[0,8] value="| cell |"
    children[1]: Text[8,9] value="\n"
    children[2]: Text[9,16] value="| --- |"
    children[3]: Text[16,17] value="\n"
    children[4]: Text[17,28] value="| C:\\temp |"
```

## prints {"mode":"beautify"}: code

```
| cell |
| --- |
| C:\temp |
```

## prints {"mode":"copy"}: code

```
| cell |
| --- |
| C:\temp |

```
