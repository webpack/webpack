## tokenizes: tokens

```
open[0,3|1,2] open[3,6|4,5] open[6,9|7,8] open[9,12|10,11] close[12,16|14,15] close[16,20|18,19] close[20,24|22,23] close[24,28|26,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,24] name="b" name[1,2] content[3,20] startTag[0,3] endTag[20,24]
        childNodes: Element[3,24] name="b" name[4,5] content[6,20] startTag[3,6] endTag[20,24]
          childNodes: Element[6,20] name="b" name[7,8] content[9,16] startTag[6,9] endTag[16,20]
            childNodes: Element[9,16] name="b" name[10,11] content[12,12] startTag[9,12] endTag[12,16]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<b><b><b><b></b></b></b></b>
```
