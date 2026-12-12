## tokenizes: tokens

```
open[0,5|1,4] open[5,11|6,10] open[11,14|12,13] text[14,15] close[15,21|17,20] text[21,22] close[22,26|24,25] close[26,33|28,32] close[33,39|35,38] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="svg" svg name[1,4] content[5,33] startTag[0,5] endTag[33,39]
        childNodes: Element[5,33] name="desc" svg name[6,10] content[11,26] startTag[5,11] endTag[26,33]
          childNodes: Element[11,26] name="b" name[12,13] content[14,22] startTag[11,14] endTag[22,26]
            childNodes: Text[14,22] value="xy"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[15,21]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<svg><desc><b>xy</b></desc></svg>
```

## prints {"mode":"copy"}: code

```
<svg><desc><b>x</foo>y</b></desc></svg>
```
