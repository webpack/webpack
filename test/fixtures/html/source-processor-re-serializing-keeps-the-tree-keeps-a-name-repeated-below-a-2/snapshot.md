## tokenizes: tokens

```
open[0,3|1,2] open[3,12|4,11] open[12,15|13,14] open[15,18|16,17] text[18,19] close[19,23|21,22] open[23,30|24,29] close[30,38|32,37] close[38,42|40,41] close[42,52|44,51] close[52,56|54,55] end=56
```

## parses: tree

```
Document[0,56]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,56] name="b" name[1,2] content[3,52] startTag[0,3] endTag[52,56]
        childNodes: Element[3,52] name="marquee" name[4,11] content[12,42] startTag[3,12] endTag[42,52]
          childNodes: Element[12,42] name="b" name[13,14] content[15,38] startTag[12,15] endTag[38,42]
            childNodes[0]: Element[15,23] name="a" name[16,17] content[18,19] startTag[15,18] endTag[19,23]
              childNodes: Text[18,19] value="x"
            childNodes[1]: Element[23,38] name="table" name[24,29] content[30,30] startTag[23,30] endTag[30,38]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<b><marquee><b><a>x</a><table></table></b></marquee></b>
```
