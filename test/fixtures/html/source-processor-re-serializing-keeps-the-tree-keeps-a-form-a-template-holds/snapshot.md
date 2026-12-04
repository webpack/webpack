## tokenizes: tokens

```
open[0,10|1,9] open[10,16|11,15] open[16,22|17,21] end=22
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,22] name="template" name[1,9] content[10,22] startTag[0,10]
        content: DocumentFragment[0,0]
          childNodes: Element[10,22] name="form" name[11,15] content[16,22] startTag[10,16]
            childNodes: Element[16,22] name="form" name[17,21] content[22,22] startTag[16,22]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[22,22]:eof-in-template
```

## prints {"mode":"minify"}: code

```
<template><form><form></form></form></template>
```

## prints {"mode":"beautify"}: code

```
<template><form><form></form></form></template>
```
