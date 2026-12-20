## tokenizes: tokens

```
attr[10,24|26,30|25,26|30,31]" open[0,32|1,9] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,32] name="template" name[1,9] content[32,32] startTag[0,32]
        content: DocumentFragment[0,0]
        attributes: Attribute[10,31] name="shadowrootmode" value="open" name[10,24] value[26,30]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,32]:expected-doctype-but-got-start-tag warning[32,32]:eof-in-template
```

## prints {"mode":"beautify"}: code

```
<template shadowrootmode="open"></template>
```

## prints {"mode":"minify"}: code

```
<template shadowrootmode=open></template>
```

## prints {"mode":"copy"}: code

```
<template shadowrootmode="open">
```
