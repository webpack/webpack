## tokenizes: tokens

```
open[0,10|1,9] open[10,15|11,14] text[15,16] close[16,22|18,21] close[22,33|24,32] end=33
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,33] name="template" name[1,9] content[10,22] startTag[0,10] endTag[22,33]
        content: DocumentFragment[0,0]
          childNodes: Element[10,22] name="div" name[11,14] content[15,16] startTag[10,15] endTag[16,22]
            childNodes: Text[15,16] value="x"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<template><div>x</div></template>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,33] name="template" name[1,9] content[10,22] startTag[0,10] endTag[22,33]
        content: DocumentFragment[0,0]
          childNodes: Element[10,22] name="div" name[11,14] content[15,16] startTag[10,15] endTag[16,22]
            childNodes: Text[15,16] value="x"
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```
