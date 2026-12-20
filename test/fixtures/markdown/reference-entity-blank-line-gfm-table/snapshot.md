## tokenizes: tokens

```
enter:paragraph[0,34] enter:chunk-text[0,33] enter:data[0,33] exit:data[0,33] exit:chunk-text[0,33] exit:paragraph[0,34] end=34
```

## parses: tree

```
Root[0,34]
  children: Paragraph[0,34]
    children[0]: Text[0,8] value="| cell |"
    children[1]: Text[8,9] value="\n"
    children[2]: Text[9,16] value="| --- |"
    children[3]: Text[16,17] value="\n"
    children[4]: Text[17,20] value="| a"
    children[5]: Text[20,25] value="\n"
    children[6]: Text[25,30] value="\n"
    children[7]: Text[30,33] value="b |"
```

## prints {"mode":"beautify"}: code

```
| cell |
| --- |
| a&#10;&#10;b |
```

## prints {"mode":"copy"}: code

```
| cell |
| --- |
| a&#10;&#10;b |

```
