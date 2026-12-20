## tokenizes: tokens

```
open[0,10|1,9] open[10,13|11,12] close[13,17|15,16] close[17,28|19,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,10] name="noscript" name[1,9] content[10,10] startTag[0,10]
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[10,17] name="b" name[11,12] content[13,13] startTag[10,13] endTag[13,17]
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[10,13]:unexpected-inhead-noscript-tag warning[17,28]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<noscript><b></b></noscript>
```

## parses {"entry":"tokenize","options":{"scripting":true}}: tokens

```
open[0,10|1,9] text[10,17] close[17,28|19,27] end=28
```
