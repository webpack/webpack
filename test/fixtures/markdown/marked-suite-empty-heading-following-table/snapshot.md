## tokenizes: tokens

```
enter:paragraph[0,40] enter:chunk-text[0,39] enter:data[0,39] exit:data[0,39] exit:chunk-text[0,39] exit:paragraph[0,40] enter:atx-heading[40,43] enter:atx-heading-sequence[40,42] exit:atx-heading-sequence[40,42] exit:atx-heading[40,43] enter:line-ending-blank[43,44] exit:line-ending-blank[43,44] enter:paragraph[44,66] enter:chunk-text[44,65] enter:data[44,65] exit:data[44,65] exit:chunk-text[44,65] exit:paragraph[44,66] enter:line-ending-blank[66,67] exit:line-ending-blank[66,67] enter:paragraph[67,107] enter:chunk-text[67,106] enter:data[67,106] exit:data[67,106] exit:chunk-text[67,106] exit:paragraph[67,107] enter:atx-heading[107,109] enter:atx-heading-sequence[107,109] exit:atx-heading-sequence[107,109] exit:atx-heading[107,109] end=109
```

## parses: tree

```
Root[0,109]
  children[0]: Paragraph[0,40]
    children[0]: Text[0,9] value="| a | b |"
    children[1]: Text[9,10] value="\n"
    children[2]: Text[10,19] value="| - | - |"
    children[3]: Text[19,20] value="\n"
    children[4]: Text[20,29] value="| 1 | 2 |"
    children[5]: Text[29,30] value="\n"
    children[6]: Text[30,39] value="| 3 | 4 |"
  children[1]: Heading[40,43] value=2
  children[2]: Paragraph[44,66]
    children: Text[44,65] value="No newline at the end"
  children[3]: Paragraph[67,107]
    children[0]: Text[67,76] value="| a | b |"
    children[1]: Text[76,77] value="\n"
    children[2]: Text[77,86] value="| - | - |"
    children[3]: Text[86,87] value="\n"
    children[4]: Text[87,96] value="| 1 | 2 |"
    children[5]: Text[96,97] value="\n"
    children[6]: Text[97,106] value="| 3 | 4 |"
  children[4]: Heading[107,109] value=2
```

## prints {"mode":"beautify"}: code

```
| a | b |
| - | - |
| 1 | 2 |
| 3 | 4 |

## 

No newline at the end

| a | b |
| - | - |
| 1 | 2 |
| 3 | 4 |

## 
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| a | b |
| --- | --- |
| 1 | 2 |
| 3 | 4 |

## 

No newline at the end

| a | b |
| --- | --- |
| 1 | 2 |
| 3 | 4 |

## 
```

## prints {"mode":"copy"}: code

```
| a | b |
| - | - |
| 1 | 2 |
| 3 | 4 |
##

No newline at the end

| a | b |
| - | - |
| 1 | 2 |
| 3 | 4 |
##
```
