## tokenizes: tokens

```
enter:paragraph[0,18] enter:chunk-text[0,17] enter:data[0,13] exit:data[0,13] enter:hard-break-trailing[13,16] exit:hard-break-trailing[13,16] enter:data[16,17] exit:data[16,17] exit:chunk-text[0,17] exit:paragraph[0,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:paragraph[19,31] enter:chunk-text[19,30] enter:data[19,26] exit:data[19,26] enter:hard-break-trailing[26,29] exit:hard-break-trailing[26,29] enter:data[29,30] exit:data[29,30] exit:chunk-text[19,30] exit:paragraph[19,31] enter:line-ending-blank[31,32] exit:line-ending-blank[31,32] enter:paragraph[32,42] enter:chunk-text[32,41] enter:data[32,37] exit:data[32,37] enter:hard-break-trailing[37,40] exit:hard-break-trailing[37,40] enter:data[40,41] exit:data[40,41] exit:chunk-text[32,41] exit:paragraph[32,42] end=42
```

## parses: tree

```
Root[0,42]
  children[0]: Paragraph[0,18]
    children[0]: Text[0,13] value="https://a.b/c"
    children[1]: Break[13,16]
    children[2]: Text[16,17] value="d"
  children[1]: Paragraph[19,31]
    children[0]: Text[19,26] value="www.a.b"
    children[1]: Break[26,29]
    children[2]: Text[29,30] value="e"
  children[2]: Paragraph[32,42]
    children[0]: Text[32,37] value="f@a.b"
    children[1]: Break[37,40]
    children[2]: Text[40,41] value="g"
```

## prints {"mode":"beautify"}: code

```
https://a.b/c\
d

www.a.b\
e

f@a.b\
g
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
https://a.b/c  
d

www.a.b  
e

f@a.b  
g
```

## prints {"mode":"copy"}: code

```
https://a.b/c  
d

www.a.b  
e

f@a.b  
g

```
