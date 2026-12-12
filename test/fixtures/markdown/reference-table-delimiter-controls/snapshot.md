## tokenizes: tokens

```
enter:setext-heading[0,8] enter:chunk-text[0,3] enter:data[0,3] exit:data[0,3] exit:chunk-text[0,3] enter:setext-heading-line[4,8] exit:setext-heading-line[4,8] exit:setext-heading[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,31] enter:chunk-text[9,30] enter:data[9,30] exit:data[9,30] exit:chunk-text[9,30] exit:paragraph[9,31] enter:line-ending-blank[31,32] exit:line-ending-blank[31,32] enter:paragraph[32,42] enter:chunk-text[32,41] enter:data[32,41] exit:data[32,41] exit:chunk-text[32,41] exit:paragraph[32,42] end=42
```

## parses: tree

```
Root[0,42]
  children[0]: Heading[0,8] value=2 setext
    children: Text[0,3] value="h |"
  children[1]: Paragraph[9,31]
    children[0]: Text[9,18] value="| a | b |"
    children[1]: Text[18,19] value="\n"
    children[2]: Text[19,30] value="| - - | - |"
  children[2]: Paragraph[32,42]
    children[0]: Text[32,33] value="h"
    children[1]: Text[33,34] value="\n"
    children[2]: Text[34,39] value=":---:"
    children[3]: Text[39,40] value="\n"
    children[4]: Text[40,41] value="x"
```

## prints {"mode":"beautify"}: code

```
h |
---

| a | b |
| - - | - |

h
:---:
x
```

## prints {"mode":"copy"}: code

```
h |
---

| a | b |
| - - | - |

h
:---:
x

```
