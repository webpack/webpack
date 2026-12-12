## tokenizes: tokens

```
open[0,6|1,5] open[6,14|7,13] close[14,21|16,20] open[21,27|22,26] close[27,34|29,33] close[34,43|36,42] close[43,50|45,49] end=50
```

## parses: tree

```
Document[0,50]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,6] name="form" name[1,5] content[6,6] startTag[0,6]
        childNodes: Element[6,43] name="button" name[7,13] content[14,34] startTag[6,14] endTag[34,43]
          childNodes: Element[21,27] name="form" name[22,26] content[27,27] startTag[21,27]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[14,21]:end-tag-too-early-ignored warning[43,50]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<form><button></form><form></form></button></form>
```
