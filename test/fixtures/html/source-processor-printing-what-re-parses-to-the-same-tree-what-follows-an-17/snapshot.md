## tokenizes: tokens

```
open[0,10|1,9] open[10,17|11,16] open[17,21|18,20] open[21,25|22,24] open[25,36|26,35] text[36,37] end=37
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,37] name="template" name[1,9] content[10,37] startTag[0,10]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,37] name="tbody" name[11,16] content[17,37] startTag[10,17]
            childNodes: Element[21,37] name="tr" name[22,24] content[25,37]
              childNodes: Element[21,37] name="td" name[22,24] content[25,37] startTag[21,25]
                childNodes: Element[25,37] name="plaintext" name[26,35] content[36,37] startTag[25,36]
                  childNodes: Text[36,37] value="x"
          childNodes[1]: Element[17,21] name="li" name[18,20] content[21,21] startTag[17,21]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[17,21]:unexpected-start-tag-implies-table-voodoo warning[21,25]:unexpected-cell-in-table-body warning[37,37]:eof-in-template
```

## prints {"mode":"minify"}: code

```
<template><tbody><li><td><plaintext>x
```

## prints {"mode":"beautify"}: code

```
<template><tbody><li><td><plaintext>x
```
