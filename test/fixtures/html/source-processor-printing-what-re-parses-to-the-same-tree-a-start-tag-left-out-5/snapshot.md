## tokenizes: tokens

```
open[0,10|1,9] open[10,20|11,19] open[20,25|21,24] close[25,36|27,35] open[36,39|37,38] end=39
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,39] name="template" name[1,9] content[10,39] startTag[0,10]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,25] name="colgroup" name[11,19] content[20,25] startTag[10,20]
            childNodes: Element[20,25] name="col" selfClosing name[21,24] content[25,25] startTag[20,25]
          childNodes[1]: Element[36,39] name="p" name[37,38] content[39,39] startTag[36,39]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[36,39]:unexpected-start-tag-implies-table-voodoo warning[39,39]:eof-in-template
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
      childNodes: Element[0,39] name="template" name[1,9] content[10,39] startTag[0,10]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,25] name="colgroup" name[11,19] content[20,25] startTag[10,20]
            childNodes: Element[20,25] name="col" selfClosing name[21,24] content[25,25] startTag[20,25]
          childNodes[1]: Element[36,39] name="p" name[37,38] content[39,39] startTag[36,39]
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[36,39]:unexpected-start-tag-implies-table-voodoo warning[39,39]:eof-in-template
```
