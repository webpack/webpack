## tokenizes: tokens

```
open[0,10|1,9] open[10,15|11,14] close[15,22|17,21] text[22,23] close[23,29|25,28] close[29,40|31,39] end=40
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,40] name="template" name[1,9] content[10,29] startTag[0,10] endTag[29,40]
        content: DocumentFragment[0,0]
          childNodes: Element[10,29] name="div" name[11,14] content[15,23] startTag[10,15] endTag[23,29]
            childNodes: Text[22,23] value="x"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[15,22]:unexpected-end-tag
```

## prints {"mode":"minify"}: code

```
<template><div>x</div></template>
```

## prints {"mode":"beautify"}: code

```
<template><div>x</div></template>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,40] name="template" name[1,9] content[10,29] startTag[0,10] endTag[29,40]
        content: DocumentFragment[0,0]
          childNodes: Element[10,29] name="div" name[11,14] content[15,23] startTag[10,15] endTag[23,29]
            childNodes: Text[22,23] value="x"
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[15,22]:unexpected-end-tag
```
