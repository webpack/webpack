## tokenizes: tokens

```
open[0,10|1,9] open[10,15|11,14] open[15,22|16,21] text[22,23] close[23,31|25,30] text[31,32] open[32,37|33,36] close[37,48|39,47] end=48
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,48] name="template" name[1,9] content[10,37] startTag[0,10] endTag[37,48]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,15] name="col" selfClosing name[11,14] content[15,15] startTag[10,15]
          childNodes[1]: Text[31,32] value=" "
          childNodes[2]: Element[32,37] name="col" selfClosing name[33,36] content[37,37] startTag[32,37]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[15,22]:unexpected-start-tag warning[22,23]:unexpected-char-in-column-group warning[23,31]:unexpected-end-tag
```

## prints {"mode":"minify"}: code

```
<template><col> <col></template>
```

## parses {"check":{"fixture":"documentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,48] name="template" name[1,9] content[10,37] startTag[0,10] endTag[37,48]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,15] name="col" selfClosing name[11,14] content[15,15] startTag[10,15]
          childNodes[1]: Text[31,32] value=" "
          childNodes[2]: Element[32,37] name="col" selfClosing name[33,36] content[37,37] startTag[32,37]
    childNodes[1]: Element[0,0] name="body"
```

## parses {"check":{"fixture":"documentTree"}}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[15,22]:unexpected-start-tag warning[22,23]:unexpected-char-in-column-group warning[23,31]:unexpected-end-tag
```

## parses {"check":{"fixture":"documentTree"}}: check

```
{"asserted":["Document[0,0]\n  childNodes: Element[0,0] name=\"html\"\n    childNodes[0]: Element[0,0] name=\"head\"\n      childNodes: Element[0,48] name=\"template\" name[1,9] content[10,37] startTag[0,10] endTag[37,48]\n        content: DocumentFragment[0,0]\n          childNodes[0]: Element[10,15] name=\"col\" selfClosing name[11,14] content[15,15] startTag[10,15]\n          childNodes[1]: Text[31,32] value=\" \"\n          childNodes[2]: Element[32,37] name=\"col\" selfClosing name[33,36] content[37,37] startTag[32,37]\n    childNodes[1]: Element[0,0] name=\"body\""]}
```
