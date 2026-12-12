## tokenizes: tokens

```
open[0,10|1,9] text[10,11] end=11
```

## parses: tree

```
Document[0,11]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,11] name="template" name[1,9] content[10,11] startTag[0,10]
        content: DocumentFragment[0,0]
          childNodes: Text[10,11] value="x"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[11,11]:eof-in-template
```

## prints {"mode":"beautify"}: code

```
<template>x</template>
```

## prints {"mode":"copy"}: code

```
<template>x
```
