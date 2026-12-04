## tokenizes: tokens

```
open[0,10|1,9] open[10,17|11,16] open[17,24|18,23] open[24,28|25,27] open[28,32|29,31] text[32,33] close[33,38|35,37] close[38,43|40,42] close[43,51|45,50] open[51,58|52,57] close[58,66|60,65] close[66,74|68,73] close[74,85|76,84] end=85
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,85] name="template" name[1,9] content[10,74] startTag[0,10] endTag[74,85]
        content: DocumentFragment[0,0]
          childNodes: Element[10,74] name="table" name[11,16] content[17,66] startTag[10,17] endTag[66,74]
            childNodes[0]: Element[17,43] name="tbody" name[18,23] content[24,43] startTag[17,24]
              childNodes: Element[24,38] name="tr" name[25,27] content[28,38] startTag[24,28]
                childNodes: Element[28,38] name="td" name[29,31] content[32,33] startTag[28,32] endTag[33,38]
                  childNodes: Text[32,33] value="x"
            childNodes[1]: Element[51,58] name="tfoot" name[52,57] content[58,58] startTag[51,58]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<template><table><tr><td>x<tfoot></table></template>
```

## prints {"mode":"beautify"}: code

```
<template><table><tbody><tr><td>x</td></tr></tbody><tfoot></tfoot></table></template>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,85] name="template" name[1,9] content[10,74] startTag[0,10] endTag[74,85]
        content: DocumentFragment[0,0]
          childNodes: Element[10,74] name="table" name[11,16] content[17,66] startTag[10,17] endTag[66,74]
            childNodes[0]: Element[17,43] name="tbody" name[18,23] content[24,43] startTag[17,24]
              childNodes: Element[24,38] name="tr" name[25,27] content[28,38] startTag[24,28]
                childNodes: Element[28,38] name="td" name[29,31] content[32,33] startTag[28,32] endTag[33,38]
                  childNodes: Text[32,33] value="x"
            childNodes[1]: Element[51,58] name="tfoot" name[52,57] content[58,58] startTag[51,58]
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```
