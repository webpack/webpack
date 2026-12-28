## tokenizes: tokens

```
open[0,10|1,9] open[10,14|11,13] open[14,17|15,16] attr[22,27|29,30|28,29|30,31]" open[17,32|18,21] open[32,39|33,38] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,39] name="template" name[1,9] content[10,39] startTag[0,10]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,39] name="tr" name[11,13] content[14,39] startTag[10,14]
          childNodes[1]: Element[14,39] name="b" name[15,16] content[17,39] startTag[14,17]
            childNodes: Element[17,39] name="div" name[18,21] content[32,39] startTag[17,32]
              attributes: Attribute[22,31] name="class" value="x" name[22,27] value[29,30]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[14,17]:unexpected-start-tag-implies-table-voodoo warning[17,32]:unexpected-start-tag-implies-table-voodoo warning[32,39]:unexpected-start-tag-implies-end-tag warning[39,39]:eof-in-template
```

## prints {"mode":"beautify"}: code

```
<template><tr></tr><b><div class="x"></div></b></template>
```

## prints {"mode":"minify"}: code

```
<template><tr></tr><b><div class=x></div></b></template>
```

## prints {"mode":"copy"}: code

```
<template><tr><b><div class="x"><table>
```
