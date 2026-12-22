## tokenizes: tokens

```
open[0,4|1,3] open[4,7|5,6] close[7,12|9,11] open[12,22|13,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,12] name="h3" name[1,3] content[4,7] startTag[0,4] endTag[7,12]
        childNodes: Element[4,7] name="a" name[5,6] content[7,7] startTag[4,7]
      childNodes[1]: Element[0,0] name="a"
        childNodes: Element[12,22] name="noscript" name[13,21] content[22,22] startTag[12,22]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[7,12]:end-tag-too-early warning[22,22]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<h3><a></h3><noscript>
```
