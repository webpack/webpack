## tokenizes: tokens

```
open[0,10|1,9] open[10,17|11,16] open[17,21|18,20] open[21,25|22,24] text[25,26] close[26,31|28,30] close[31,36|33,35] close[36,44|38,43] close[44,55|46,54] end=55
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,55] name="template" name[1,9] content[10,44] startTag[0,10] endTag[44,55]
        content: DocumentFragment[0,0]
          childNodes: Element[10,44] name="table" name[11,16] content[17,36] startTag[10,17] endTag[36,44]
            childNodes: Element[17,36] name="tbody" name[18,20] content[21,36]
              childNodes: Element[17,31] name="tr" name[18,20] content[21,31] startTag[17,21]
                childNodes: Element[21,31] name="td" name[22,24] content[25,26] startTag[21,25] endTag[26,31]
                  childNodes: Text[25,26] value="x"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<template><table><tr><td>x</table></template>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,55] name="template" name[1,9] content[10,44] startTag[0,10] endTag[44,55]
        content: DocumentFragment[0,0]
          childNodes: Element[10,44] name="table" name[11,16] content[17,36] startTag[10,17] endTag[36,44]
            childNodes: Element[17,36] name="tbody" name[18,20] content[21,36]
              childNodes: Element[17,31] name="tr" name[18,20] content[21,31] startTag[17,21]
                childNodes: Element[21,31] name="td" name[22,24] content[25,26] startTag[21,25] endTag[26,31]
                  childNodes: Text[25,26] value="x"
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```
