## tokenizes: tokens

```
attr[10,24|26,32|25,26|32,33]" open[0,34|1,9] end=34
```

## parses: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,34] name="template" name[1,9] content[34,34] startTag[0,34]
        content: DocumentFragment[0,0]
        attributes: Attribute[10,33] name="shadowrootmode" value="CLOSED" name[10,24] value[26,32]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,34]:expected-doctype-but-got-start-tag warning[34,34]:eof-in-template
```

## prints {"mode":"beautify"}: code

```
<template shadowrootmode="CLOSED"></template>
```

## prints {"mode":"minify"}: code

```
<template shadowrootmode=closed></template>
```

## prints {"mode":"copy"}: code

```
<template shadowrootmode="CLOSED">
```
