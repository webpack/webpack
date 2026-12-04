## tokenizes: tokens

```
open[0,6|1,5] open[6,9|7,8] open[9,15|10,13|13,14]/ close[15,19|17,18] open[19,23|20,22] open[23,27|24,26] open[27,32|28,30|30,31]/ close[32,37|34,36] close[37,42|39,41] open[42,49|43,48] open[49,56|50,54|54,55]/ close[56,64|58,63] close[64,71|66,70] end=71
```

## parses: tree

```
Document[0,71]
  childNodes: Element[0,71] name="root" name[1,5] content[6,64] startTag[0,6] endTag[64,71]
    childNodes[0]: Element[6,19] name="p" name[7,8] content[9,15] startTag[6,9] endTag[15,19]
      childNodes: Element[9,15] name="div" selfClosing name[10,13] content[15,15] startTag[9,15]
    childNodes[1]: Element[19,42] name="ul" name[20,22] content[23,37] startTag[19,23] endTag[37,42]
      childNodes: Element[23,37] name="li" name[24,26] content[27,32] startTag[23,27] endTag[32,37]
        childNodes: Element[27,32] name="li" selfClosing name[28,30] content[32,32] startTag[27,32]
    childNodes[2]: Element[42,64] name="table" name[43,48] content[49,56] startTag[42,49] endTag[56,64]
      childNodes: Element[49,56] name="span" selfClosing name[50,54] content[56,56] startTag[49,56]
```

## prints {"xml":true,"mode":"minify"}: code

```
<root><p><div/></p><ul><li><li/></li></ul><table><span/></table></root>
```
