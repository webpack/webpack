## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,1] exit:data[0,1] enter:hard-break-trailing[1,4] exit:hard-break-trailing[1,4] enter:data[4,5] exit:data[4,5] exit:chunk-text[0,5] exit:paragraph[0,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:paragraph[7,15] enter:chunk-text[7,14] enter:data[7,8] exit:data[7,8] enter:hard-break-trailing[8,11] exit:hard-break-trailing[8,11] enter:data[11,14] exit:data[11,14] exit:chunk-text[7,14] exit:paragraph[7,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:paragraph[16,24] enter:chunk-text[16,23] enter:data[16,19] exit:data[16,19] enter:hard-break-trailing[19,22] exit:hard-break-trailing[19,22] enter:data[22,23] exit:data[22,23] exit:chunk-text[16,23] exit:paragraph[16,24] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] enter:paragraph[25,29] enter:chunk-text[25,29] enter:data[25,29] exit:data[25,29] exit:chunk-text[25,29] exit:paragraph[25,29] end=29
```

## parses: tree

```
Root[0,29]
  children[0]: Paragraph[0,6]
    children[0]: Text[0,1] value="a"
    children[1]: Break[1,4]
    children[2]: Text[4,5] value="b"
  children[1]: Paragraph[7,15]
    children[0]: Text[7,8] value="c"
    children[1]: Break[8,11]
    children[2]: Text[13,14] value="d"
  children[2]: Paragraph[16,24]
    children[0]: Text[16,17] value="e"
    children[1]: Break[17,22]
    children[2]: Text[22,23] value="f"
  children[3]: Paragraph[25,29]
    children[0]: Text[25,26] value="g"
    children[1]: Text[27,28] value="\n"
    children[2]: Text[28,29] value="h"
```

## prints {"mode":"beautify"}: code

```
a\
b

c\
d

e\
f

g
h
```

## prints {"mode":"copy"}: code

```
a  
b

c  
  d

e    
f

g	
h
```
