## tokenizes: tokens

```
open[0,10|1,9] open[10,19|11,18] close[19,27|21,26] open[27,35|28,34] end=35
```

## parses: tree

```
Document[0,35]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,35] name="template" name[1,9] content[10,35] startTag[0,10]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,27] name="caption" name[11,18] content[19,27] startTag[10,19]
          childNodes[1]: Element[27,35] name="script" name[28,34] content[35,35] startTag[27,35]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[19,27]:unexpected-end-tag warning[35,35]:expected-named-closing-tag-but-got-eof warning[35,35]:eof-in-template
```

## prints {"mode":"beautify"}: code

```
<template><caption></caption><script></script></template>
```

## prints {"mode":"copy"}: code

```
<template><caption></table><script>
```
