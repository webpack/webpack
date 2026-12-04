## tokenizes: tokens

```
open[0,6|1,5] open[6,14|7,13] close[14,21|16,20] open[21,25|22,24] open[25,31|26,30] end=31
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,6] name="form" name[1,5] content[6,6] startTag[0,6]
        childNodes: Element[6,31] name="center" name[7,13] content[14,31] startTag[6,14]
          childNodes: Element[21,31] name="rt" name[22,24] content[25,31] startTag[21,25]
            childNodes: Element[25,31] name="form" name[26,30] content[31,31] startTag[25,31]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[14,21]:end-tag-too-early-ignored warning[21,25]:unexpected-start-tag warning[31,31]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<form><center></form><rt><form>
```

## prints {"mode":"beautify"}: code

```
<form><center></form><rt><form>
```
