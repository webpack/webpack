## tokenizes: tokens

```
open[0,3|1,2] open[3,8|4,7] open[8,14|9,13] text[14,15] close[15,22|17,21] close[22,28|24,27] open[28,35|29,34] close[35,43|37,42] close[43,47|45,46] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,47] name="p" name[1,2] content[3,43] startTag[0,3] endTag[43,47]
        childNodes[0]: Element[3,28] name="svg" svg name[4,7] content[8,22] startTag[3,8] endTag[22,28]
          childNodes: Element[8,22] name="desc" svg name[9,13] content[14,15] startTag[8,14] endTag[15,22]
            childNodes: Text[14,15] value="d"
        childNodes[1]: Element[28,43] name="table" name[29,34] content[35,35] startTag[28,35] endTag[35,43]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p><svg><desc>d</desc></svg><table></table></p>
```

## prints {"mode":"minify"}: code

```
<p><svg><desc>d</desc></svg><table></table>
```
