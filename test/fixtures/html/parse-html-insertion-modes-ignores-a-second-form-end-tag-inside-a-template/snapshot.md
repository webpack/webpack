## tokenizes: tokens

```
open[0,10|1,9] open[10,16|11,15] close[16,23|18,22] close[23,30|25,29] close[30,41|32,40] end=41
```

## parses: tree

```
Document[0,41]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,41] name="template" name[1,9] content[10,30] startTag[0,10] endTag[30,41]
        content: DocumentFragment[0,0]
          childNodes: Element[10,23] name="form" name[11,15] content[16,16] startTag[10,16] endTag[16,23]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[23,30]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<template><form></form></template>
```

## prints {"mode":"copy"}: code

```
<template><form></form></form></template>
```
