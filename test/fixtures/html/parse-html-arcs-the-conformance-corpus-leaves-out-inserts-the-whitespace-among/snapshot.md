## tokenizes: tokens

```
open[0,10|1,9] open[10,15|11,14] text[15,18] open[18,23|19,22] close[23,34|25,33] end=34
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,34] name="template" name[1,9] content[10,23] startTag[0,10] endTag[23,34]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,15] name="col" selfClosing name[11,14] content[15,15] startTag[10,15]
          childNodes[1]: Text[15,18] value=" "
          childNodes[2]: Element[18,23] name="col" selfClosing name[19,22] content[23,23] startTag[18,23]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[15,16]:unexpected-char-in-column-group warning[17,18]:unexpected-char-in-column-group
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
      childNodes: Element[0,34] name="template" name[1,9] content[10,23] startTag[0,10] endTag[23,34]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,15] name="col" selfClosing name[11,14] content[15,15] startTag[10,15]
          childNodes[1]: Text[15,18] value=" "
          childNodes[2]: Element[18,23] name="col" selfClosing name[19,22] content[23,23] startTag[18,23]
    childNodes[1]: Element[0,0] name="body"
```

## parses {"check":{"fixture":"documentTree"}}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[15,16]:unexpected-char-in-column-group warning[17,18]:unexpected-char-in-column-group
```

## parses {"check":{"fixture":"documentTree"}}: check

```
{"asserted":["Document[0,0]\n  childNodes: Element[0,0] name=\"html\"\n    childNodes[0]: Element[0,0] name=\"head\"\n      childNodes: Element[0,34] name=\"template\" name[1,9] content[10,23] startTag[0,10] endTag[23,34]\n        content: DocumentFragment[0,0]\n          childNodes[0]: Element[10,15] name=\"col\" selfClosing name[11,14] content[15,15] startTag[10,15]\n          childNodes[1]: Text[15,18] value=\" \"\n          childNodes[2]: Element[18,23] name=\"col\" selfClosing name[19,22] content[23,23] startTag[18,23]\n    childNodes[1]: Element[0,0] name=\"body\""]}
```
