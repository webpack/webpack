## tokenizes: tokens

```
open[0,10|1,9] open[10,13|11,12] open[13,20|14,19] open[20,23|21,22] close[23,27|25,26] close[27,35|29,34] close[35,39|37,38] close[39,50|41,49] end=50
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,50] name="template" name[1,9] content[10,39] startTag[0,10] endTag[39,50]
        content: DocumentFragment[0,0]
          childNodes: Element[10,13] name="a" name[11,12] content[13,13] startTag[10,13]
            childNodes[0]: Element[20,27] name="a" name[21,22] content[23,23] startTag[20,23] endTag[23,27]
            childNodes[1]: Element[13,35] name="table" name[14,19] content[20,27] startTag[13,20] endTag[27,35]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[20,23]:unexpected-start-tag-implies-table-voodoo warning[20,23]:unexpected-start-tag-implies-end-tag warning[20,23]:adoption-agency-4.4 warning[23,27]:unexpected-end-tag-implies-table-voodoo warning[35,39]:unexpected-end-tag
```

## prints {"mode":"minify"}: code

```
<template><a><table><a></a></table></a></template>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,50] name="template" name[1,9] content[10,39] startTag[0,10] endTag[39,50]
        content: DocumentFragment[0,0]
          childNodes: Element[10,13] name="a" name[11,12] content[13,13] startTag[10,13]
            childNodes[0]: Element[20,27] name="a" name[21,22] content[23,23] startTag[20,23] endTag[23,27]
            childNodes[1]: Element[13,35] name="table" name[14,19] content[20,27] startTag[13,20] endTag[27,35]
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[20,23]:unexpected-start-tag-implies-table-voodoo warning[20,23]:unexpected-start-tag-implies-end-tag warning[20,23]:adoption-agency-4.4 warning[23,27]:unexpected-end-tag-implies-table-voodoo warning[35,39]:unexpected-end-tag
```
