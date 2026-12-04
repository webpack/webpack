## tokenizes: tokens

```
open[0,10|1,9] open[10,16|11,15] attr[23,27|29,30|28,29|30,31]" open[16,32|17,22] close[32,39|34,38] open[39,44|40,43] text[44,50] close[50,56|52,55] close[56,67|58,66] end=67
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,67] name="template" name[1,9] content[10,56] startTag[0,10] endTag[56,67]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,39] name="form" name[11,15] content[16,32] startTag[10,16] endTag[32,39]
            childNodes: Element[16,32] name="input" selfClosing name[17,22] content[32,32] startTag[16,32]
              attributes: Attribute[23,31] name="name" value="q" name[23,27] value[29,30]
          childNodes[1]: Element[39,56] name="div" name[40,43] content[44,50] startTag[39,44] endTag[50,56]
            childNodes: Text[44,50] value="second"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<template><form><input name=q></form><div>second</div></template>
```

## parses {"options":{"fragmentContext":"template"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Element[0,67] name="template" name[1,9] content[10,56] startTag[0,10] endTag[56,67]
      content: DocumentFragment[0,0]
        childNodes[0]: Element[10,39] name="form" name[11,15] content[16,32] startTag[10,16] endTag[32,39]
          childNodes: Element[16,32] name="input" selfClosing name[17,22] content[32,32] startTag[16,32]
            attributes: Attribute[23,31] name="name" value="q" name[23,27] value[29,30]
        childNodes[1]: Element[39,56] name="div" name[40,43] content[44,50] startTag[39,44] endTag[50,56]
          childNodes: Text[44,50] value="second"
```

## parses {"options":{"fragmentContext":"template"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes: Element[0,67] name=\"template\" name[1,9] content[10,56] startTag[0,10] endTag[56,67]\n  content: DocumentFragment[0,0]\n    childNodes[0]: Element[10,39] name=\"form\" name[11,15] content[16,32] startTag[10,16] endTag[32,39]\n      childNodes: Element[16,32] name=\"input\" selfClosing name[17,22] content[32,32] startTag[16,32]\n        attributes: Attribute[23,31] name=\"name\" value=\"q\" name[23,27] value[29,30]\n    childNodes[1]: Element[39,56] name=\"div\" name[40,43] content[44,50] startTag[39,44] endTag[50,56]\n      childNodes: Text[44,50] value=\"second\""]}
```
