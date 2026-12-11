## tokenizes: tokens

```
open[0,6|1,5] open[6,11|7,10] close[11,18|13,17] open[18,24|19,23] close[24,31|26,30] close[31,37|33,36] close[37,44|39,43] end=44
```

## parses: tree

```
Document[0,44]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,6] name="form" name[1,5] content[6,6] startTag[0,6]
        childNodes: Element[6,37] name="div" name[7,10] content[11,31] startTag[6,11] endTag[31,37]
          childNodes: Element[18,24] name="form" name[19,23] content[24,24] startTag[18,24]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[11,18]:end-tag-too-early-ignored warning[37,44]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<form><div></form><form></form></div></form>
```
