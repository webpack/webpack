## tokenizes: tokens

```
open[0,10|1,9] open[10,17|11,16] text[17,18] close[18,26|20,25] close[26,37|28,36] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,37] name="template" name[1,9] content[10,26] startTag[0,10] endTag[26,37]
        content: DocumentFragment[0,0]
          childNodes[0]: Text[17,18] value="x"
          childNodes[1]: Element[10,26] name="table" name[11,16] content[17,18] startTag[10,17] endTag[18,26]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[17,18]:unexpected-character-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<template>x<table></table></template>
```

## prints {"mode":"copy"}: code

```
<template><table>x</table></template>
```
