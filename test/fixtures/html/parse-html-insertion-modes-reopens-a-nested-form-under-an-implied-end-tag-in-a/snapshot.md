## tokenizes: tokens

```
open[0,10|1,9] open[10,16|11,15] open[16,20|17,19] open[20,26|21,25] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,26] name="template" name[1,9] content[10,26] startTag[0,10]
        content: DocumentFragment[0,0]
          childNodes: Element[10,26] name="form" name[11,15] content[16,26] startTag[10,16]
            childNodes: Element[16,26] name="li" name[17,19] content[20,26] startTag[16,20]
              childNodes: Element[20,26] name="form" name[21,25] content[26,26] startTag[20,26]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[26,26]:eof-in-template
```

## prints {"mode":"beautify"}: code

```
<template><form><li><form></form></li></form></template>
```

## prints {"mode":"minify"}: code

```
<template><form><li><form></form></form></template>
```

## prints {"mode":"copy"}: code

```
<template><form><li><form>
```
