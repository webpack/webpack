## tokenizes: tokens

```
open[0,10|1,9] open[10,17|11,16] open[17,21|18,20] open[21,24|22,23] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,24] name="template" name[1,9] content[10,24] startTag[0,10]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[17,24] name="li" name[18,20] content[21,24] startTag[17,21]
            childNodes: Element[21,24] name="p" name[22,23] content[24,24] startTag[21,24]
          childNodes[1]: Element[10,24] name="table" name[11,16] content[17,24] startTag[10,17]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[17,21]:unexpected-start-tag-implies-table-voodoo warning[21,24]:unexpected-start-tag-implies-table-voodoo warning[24,24]:eof-in-template
```

## prints {"mode":"beautify"}: code

```
<template><table><li><p></p></li></table></template>
```

## prints {"mode":"minify"}: code

```
<template><table><li><p></li></table></template>
```

## prints {"mode":"copy"}: code

```
<template><table><li><p>
```
