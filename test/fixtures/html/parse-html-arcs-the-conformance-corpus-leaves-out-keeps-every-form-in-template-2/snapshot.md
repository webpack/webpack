## tokenizes: tokens

```
open[0,10|1,9] open[10,17|11,16] open[17,23|18,22] open[23,29|24,28] end=29
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,29] name="template" name[1,9] content[10,29] startTag[0,10]
        content: DocumentFragment[0,0]
          childNodes: Element[10,29] name="table" name[11,16] content[17,29] startTag[10,17]
            childNodes[0]: Element[17,23] name="form" name[18,22] content[23,23] startTag[17,23]
            childNodes[1]: Element[23,29] name="form" name[24,28] content[29,29] startTag[23,29]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[17,23]:unexpected-form-in-table warning[23,29]:unexpected-form-in-table warning[29,29]:eof-in-template
```

## prints {"mode":"minify"}: code

```
<template><table><form></form><form></form></table></template>
```

## parses {"check":{"fixture":"documentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,29] name="template" name[1,9] content[10,29] startTag[0,10]
        content: DocumentFragment[0,0]
          childNodes: Element[10,29] name="table" name[11,16] content[17,29] startTag[10,17]
            childNodes[0]: Element[17,23] name="form" name[18,22] content[23,23] startTag[17,23]
            childNodes[1]: Element[23,29] name="form" name[24,28] content[29,29] startTag[23,29]
    childNodes[1]: Element[0,0] name="body"
```

## parses {"check":{"fixture":"documentTree"}}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[17,23]:unexpected-form-in-table warning[23,29]:unexpected-form-in-table warning[29,29]:eof-in-template
```

## parses {"check":{"fixture":"documentTree"}}: check

```
{"asserted":["Document[0,0]\n  childNodes: Element[0,0] name=\"html\"\n    childNodes[0]: Element[0,0] name=\"head\"\n      childNodes: Element[0,29] name=\"template\" name[1,9] content[10,29] startTag[0,10]\n        content: DocumentFragment[0,0]\n          childNodes: Element[10,29] name=\"table\" name[11,16] content[17,29] startTag[10,17]\n            childNodes[0]: Element[17,23] name=\"form\" name[18,22] content[23,23] startTag[17,23]\n            childNodes[1]: Element[23,29] name=\"form\" name[24,28] content[29,29] startTag[23,29]\n    childNodes[1]: Element[0,0] name=\"body\""]}
```
