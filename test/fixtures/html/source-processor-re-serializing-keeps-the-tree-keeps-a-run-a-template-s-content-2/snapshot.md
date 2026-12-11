## tokenizes: tokens

```
open[0,10|1,9] open[10,17|11,16] open[17,21|18,20] open[21,24|22,23] close[24,28|26,27] close[28,33|30,32] close[33,41|35,40] close[41,52|43,51] end=52
```

## parses: tree

```
Document[0,52]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,52] name="template" name[1,9] content[10,41] startTag[0,10] endTag[41,52]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[17,33] name="li" name[18,20] content[21,28] startTag[17,21] endTag[28,33]
            childNodes: Element[21,28] name="p" name[22,23] content[24,24] startTag[21,24] endTag[24,28]
          childNodes[1]: Element[10,41] name="table" name[11,16] content[17,33] startTag[10,17] endTag[33,41]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[17,21]:unexpected-start-tag-implies-table-voodoo warning[21,24]:unexpected-start-tag-implies-table-voodoo warning[24,28]:unexpected-end-tag-implies-table-voodoo warning[28,33]:unexpected-end-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<template><table><li><p></p></li></table></template>
```

## prints {"mode":"minify"}: code

```
<template><table><li><p></li></table></template>
```
