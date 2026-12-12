## tokenizes: tokens

```
attr[10,24|26,36|25,26|36,37]" open[0,38|1,9] end=38
```

## parses: tree

```
Document[0,38]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,38] name="template" name[1,9] content[38,38] startTag[0,38]
        content: DocumentFragment[0,0]
        attributes: Attribute[10,37] name="shadowrootmode" value="ZzCustomZz" name[10,24] value[26,36]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,38]:expected-doctype-but-got-start-tag warning[38,38]:eof-in-template
```

## prints {"mode":"beautify"}: code

```
<template shadowrootmode="ZzCustomZz"></template>
```

## prints {"mode":"minify"}: code

```
<template shadowrootmode=ZzCustomZz></template>
```

## prints {"mode":"copy"}: code

```
<template shadowrootmode="ZzCustomZz">
```
