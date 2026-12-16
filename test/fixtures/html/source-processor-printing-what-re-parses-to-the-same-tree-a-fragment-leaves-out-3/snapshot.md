## tokenizes: tokens

```
open[0,10|1,9] open[10,20|11,19] open[20,25|21,24] close[25,36|27,35] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,36] name="template" name[1,9] content[10,25] startTag[0,10] endTag[25,36]
        content: DocumentFragment[0,0]
          childNodes: Element[10,25] name="colgroup" name[11,19] content[20,25] startTag[10,20]
            childNodes: Element[20,25] name="col" selfClosing name[21,24] content[25,25] startTag[20,25]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<template><colgroup><col /></colgroup></template>
```

## prints {"mode":"minify"}: code

```
<template><colgroup><col></template>
```

## prints {"mode":"minify","fragmentContext":"div"}: code

```
<template><colgroup><col></template>
```

## prints {"mode":"copy"}: code

```
<template><colgroup><col></template>
```
