## tokenizes: tokens

```
enter:paragraph[0,30] enter:chunk-text[0,29] enter:data[0,20] exit:data[0,20] enter:character-escape[20,22] exit:character-escape[20,22] enter:data[22,29] exit:data[22,29] exit:chunk-text[0,29] exit:paragraph[0,30] end=30
```

## parses: tree

```
Root[0,30]
  children: Paragraph[0,30]
    children[0]: Text[0,8] value="| cell |"
    children[1]: Text[8,9] value="\n"
    children[2]: Text[9,16] value="| --- |"
    children[3]: Text[16,17] value="\n"
    children[4]: Text[17,20] value="| a"
    children[5]: Text[20,22] value="&"
    children[6]: Text[22,29] value="amp;b |"
```

## prints {"mode":"beautify"}: code

```
| cell |
| --- |
| a\&amp;b |
```

## prints {"mode":"copy"}: code

```
| cell |
| --- |
| a\&amp;b |

```
