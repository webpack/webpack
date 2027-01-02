## tokenizes: tokens

```
open[0,3|1,2] open[3,13|4,12] open[13,17|14,16] close[17,28|19,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,13] name="p" name[1,2] content[3,13] startTag[0,3]
        childNodes: Element[3,13] name="noscript" name[4,12] content[13,13] startTag[3,13]
      childNodes[1]: Element[13,28] name="ul" name[14,16] content[17,28] startTag[13,17]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[13,17]:unexpected-end-tag warning[17,28]:unexpected-end-tag warning[28,28]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p><noscript><ul></noscript>
```
