## tokenizes: tokens

```
open[0,10|1,9] open[10,20|11,19] open[20,25|21,24] open[25,28|26,27] close[28,39|30,38] end=39
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,39] name="template" name[1,9] content[10,28] startTag[0,10] endTag[28,39]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,25] name="colgroup" name[11,19] content[20,25] startTag[10,20]
            childNodes: Element[20,25] name="col" selfClosing name[21,24] content[25,25] startTag[20,25]
          childNodes[1]: Element[25,28] name="p" name[26,27] content[28,28] startTag[25,28]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[25,28]:unexpected-start-tag-implies-table-voodoo
```

## prints {"mode":"minify"}: code

```
<template><colgroup><col><p></template>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,39] name="template" name[1,9] content[10,28] startTag[0,10] endTag[28,39]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,25] name="colgroup" name[11,19] content[20,25] startTag[10,20]
            childNodes: Element[20,25] name="col" selfClosing name[21,24] content[25,25] startTag[20,25]
          childNodes[1]: Element[25,28] name="p" name[26,27] content[28,28] startTag[25,28]
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[25,28]:unexpected-start-tag-implies-table-voodoo
```
