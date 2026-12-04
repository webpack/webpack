## tokenizes: tokens

```
open[0,10|1,9] open[10,17|11,16] open[17,23|18,22] close[23,27|25,26] open[27,31|28,30] text[31,34] open[34,38|35,37] end=38
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,38] name="template" name[1,9] content[10,38] startTag[0,10]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,38] name="tbody" name[11,16] content[17,38] startTag[10,17]
            childNodes[0]: Element[27,34] name="tr" name[28,30] content[31,34] startTag[27,31]
              childNodes: Text[31,34] value=" \n "
            childNodes[1]: Element[34,38] name="tr" name[35,37] content[38,38] startTag[34,38]
          childNodes[1]: Element[17,23] name="area" selfClosing name[18,22] content[23,23] startTag[17,23]
          childNodes[2]: Element[23,27] name="p" name[24,26] content[27,23] endTag[23,27]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[17,23]:unexpected-start-tag-implies-table-voodoo warning[23,27]:unexpected-end-tag-implies-table-voodoo warning[23,27]:unexpected-end-tag warning[38,38]:eof-in-template
```

## prints {"mode":"minify"}: code

```
<template><tbody><tr> 
 <tr></tbody><area><p></template>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,38] name="template" name[1,9] content[10,38] startTag[0,10]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,38] name="tbody" name[11,16] content[17,38] startTag[10,17]
            childNodes[0]: Element[27,34] name="tr" name[28,30] content[31,34] startTag[27,31]
              childNodes: Text[31,34] value=" \n "
            childNodes[1]: Element[34,38] name="tr" name[35,37] content[38,38] startTag[34,38]
          childNodes[1]: Element[17,23] name="area" selfClosing name[18,22] content[23,23] startTag[17,23]
          childNodes[2]: Element[23,27] name="p" name[24,26] content[27,23] endTag[23,27]
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[17,23]:unexpected-start-tag-implies-table-voodoo warning[23,27]:unexpected-end-tag-implies-table-voodoo warning[23,27]:unexpected-end-tag warning[38,38]:eof-in-template
```
