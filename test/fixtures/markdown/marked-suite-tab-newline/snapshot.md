## tokenizes: tokens

```
enter:paragraph[0,18] enter:chunk-text[0,17] enter:data[0,17] exit:data[0,17] exit:chunk-text[0,17] exit:paragraph[0,18] enter:line-ending-blank[18,20] exit:line-ending-blank[18,20] enter:paragraph[20,38] enter:chunk-text[20,37] enter:data[20,37] exit:data[20,37] exit:chunk-text[20,37] exit:paragraph[20,38] enter:line-ending-blank[38,43] exit:line-ending-blank[38,43] enter:paragraph[43,82] enter:chunk-text[43,81] enter:data[43,81] exit:data[43,81] exit:chunk-text[43,81] exit:paragraph[43,82] enter:line-ending-blank[82,83] exit:line-ending-blank[82,83] end=83
```

## parses: tree

```
Root[0,83]
  children[0]: Paragraph[0,18]
    children[0]: Text[0,5] value="| y |"
    children[1]: Text[5,6] value="\n"
    children[2]: Text[6,11] value="| - |"
    children[3]: Text[11,12] value="\n"
    children[4]: Text[12,17] value="| x |"
  children[1]: Paragraph[20,38]
    children[0]: Text[20,25] value="| y |"
    children[1]: Text[25,26] value="\n"
    children[2]: Text[26,31] value="| - |"
    children[3]: Text[31,32] value="\n"
    children[4]: Text[32,37] value="| x |"
  children[2]: Paragraph[43,82]
    children[0]: Text[43,48] value="| y |"
    children[1]: Text[48,49] value="\n"
    children[2]: Text[49,54] value="| - |"
    children[3]: Text[54,55] value="\n"
    children[4]: Text[55,60] value="| x |"
    children[5]: Text[60,61] value="\n"
    children[6]: Text[65,69] value="code"
    children[7]: Text[69,70] value="\n"
    children[8]: Text[70,75] value="| y |"
    children[9]: Text[75,76] value="\n"
    children[10]: Text[76,81] value="| - |"
```

## prints {"mode":"beautify"}: code

```
| y |
| - |
| x |

| y |
| - |
| x |

| y |
| - |
| x |
code
| y |
| - |
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| y |
| --- |
| x |

| y |
| --- |
| x |

| y |
| --- |
| x |

    code

| y |
| --- |
```

## prints {"mode":"copy"}: code

```
| y |
| - |
| x |
 
| y |
| - |
| x |
    
| y |
| - |
| x |
    code
| y |
| - |
 
```
