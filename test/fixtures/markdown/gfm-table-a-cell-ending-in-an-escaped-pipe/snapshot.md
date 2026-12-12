## tokenizes: tokens

```
enter:paragraph[0,28] enter:chunk-text[0,27] enter:data[0,3] exit:data[0,3] enter:character-escape[3,5] exit:character-escape[3,5] enter:data[5,25] exit:data[5,25] enter:character-escape[25,27] exit:character-escape[25,27] exit:chunk-text[0,27] exit:paragraph[0,28] end=28
```

## parses: tree

```
Root[0,28]
  children: Paragraph[0,28]
    children[0]: Text[0,3] value="| A"
    children[1]: Text[3,5] value="|"
    children[2]: Text[5,11] value=" | B |"
    children[3]: Text[11,12] value="\n"
    children[4]: Text[12,21] value="| - | - |"
    children[5]: Text[21,22] value="\n"
    children[6]: Text[22,25] value="| A"
    children[7]: Text[25,27] value="|"
```

## prints {"mode":"beautify"}: code

```
| A\| | B |
| - | - |
| A\|
```

## prints {"mode":"minify","dialect":"gfm"}: code

```
| A\| | B |
| --- | --- |
| A\| |  |
```

## prints {"mode":"copy"}: code

```
| A\| | B |
| - | - |
| A\|

```
