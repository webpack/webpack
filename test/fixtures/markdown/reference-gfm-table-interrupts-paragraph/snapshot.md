## tokenizes: tokens

```
enter:paragraph[0,26] enter:chunk-text[0,25] enter:data[0,25] exit:data[0,25] exit:chunk-text[0,25] exit:paragraph[0,26] end=26
```

## parses: tree

```
Root[0,26]
  children: Paragraph[0,26]
    children[0]: Text[0,5] value="intro"
    children[1]: Text[5,6] value="\n"
    children[2]: Text[6,15] value="| a | b |"
    children[3]: Text[15,16] value="\n"
    children[4]: Text[16,25] value="| - | - |"
```

## prints {"mode":"beautify"}: code

```
intro
| a | b |
| - | - |
```

## prints {"mode":"copy"}: code

```
intro
| a | b |
| - | - |

```
