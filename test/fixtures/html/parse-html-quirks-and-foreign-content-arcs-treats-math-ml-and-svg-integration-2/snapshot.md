## tokenizes: tokens

```
open[0,5|1,4] open[5,11|6,10] open[11,14|12,13] text[14,15] close[15,19|17,18] close[19,26|21,25] close[26,32|28,31] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="svg" svg name[1,4] content[5,26] startTag[0,5] endTag[26,32]
        childNodes: Element[5,26] name="desc" svg name[6,10] content[11,19] startTag[5,11] endTag[19,26]
          childNodes: Element[11,19] name="p" name[12,13] content[14,15] startTag[11,14] endTag[15,19]
            childNodes: Text[14,15] value="b"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><desc><p>b</p></desc></svg>
```
