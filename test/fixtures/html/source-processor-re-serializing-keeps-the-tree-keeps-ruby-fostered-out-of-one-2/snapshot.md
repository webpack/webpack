## tokenizes: tokens

```
open[0,6|1,5] open[6,11|7,10] open[11,18|12,17] open[18,22|19,21] close[22,27|24,26] close[27,35|29,34] close[35,41|37,40] close[41,48|43,47] end=48
```

## parses: tree

```
Document[0,48]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,48] name="ruby" name[1,5] content[6,41] startTag[0,6] endTag[41,48]
        childNodes: Element[6,41] name="rtc" name[7,10] content[11,35] startTag[6,11] endTag[35,41]
          childNodes[0]: Element[18,27] name="rb" name[19,21] content[22,22] startTag[18,22] endTag[22,27]
          childNodes[1]: Element[11,35] name="table" name[12,17] content[18,27] startTag[11,18] endTag[27,35]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[18,22]:unexpected-start-tag-implies-table-voodoo warning[18,22]:unexpected-start-tag warning[22,27]:unexpected-end-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<ruby><rtc><table><rb></rb></table></rtc></ruby>
```
