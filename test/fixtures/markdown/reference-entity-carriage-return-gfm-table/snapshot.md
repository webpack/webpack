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
    children[4]: Text[17,20] value="| a"
    children[5]: Text[20,25] value="\r"
    children[6]: Text[25,28] value="b |"
```

## prints {"mode":"beautify"}: code

```
| cell |
| --- |
| a&#13;b |
```

## prints {"mode":"copy"}: code

```
| cell |
| --- |
| a&#13;b |

```
