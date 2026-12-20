## tokenizes: tokens

```
open[0,6|1,5] open[6,11|7,10] open[11,26|12,25] open[26,30|27,29] text[30,31] close[31,36|33,35] open[36,40|37,39] text[40,41] close[41,46|43,45] close[46,62|48,61] close[62,68|64,67] close[68,75|70,74] end=75
```

## parses: tree

```
Document[0,75]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,75] name="ruby" name[1,5] content[6,68] startTag[0,6] endTag[68,75]
        childNodes: Element[6,68] name="svg" svg name[7,10] content[11,62] startTag[6,11] endTag[62,68]
          childNodes: Element[11,62] name="foreignObject" svg name[12,25] content[26,62] startTag[11,26]
            childNodes[0]: Element[26,36] name="rt" name[27,29] content[30,31] startTag[26,30] endTag[31,36]
              childNodes: Text[30,31] value="a"
            childNodes[1]: Element[36,46] name="rt" name[37,39] content[40,41] startTag[36,40] endTag[41,46]
              childNodes: Text[40,41] value="b"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[26,30]:unexpected-start-tag warning[36,40]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
<ruby><svg><foreignObject><rt>a</rt><rt>b</rt></foreignObject></svg></ruby>
```
