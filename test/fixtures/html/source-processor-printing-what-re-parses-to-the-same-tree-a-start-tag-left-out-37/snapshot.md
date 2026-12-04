## tokenizes: tokens

```
open[0,10|1,9] open[10,17|11,16] open[17,21|18,20] text[21,24] open[24,28|25,27] close[28,36|30,35] open[36,42|37,41] open[42,45|43,44] close[45,56|47,55] end=56
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,56] name="template" name[1,9] content[10,45] startTag[0,10] endTag[45,56]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,28] name="tbody" name[11,16] content[17,28] startTag[10,17]
            childNodes[0]: Element[17,24] name="tr" name[18,20] content[21,24] startTag[17,21]
              childNodes: Text[21,24] value=" \n "
            childNodes[1]: Element[24,28] name="tr" name[25,27] content[28,28] startTag[24,28]
          childNodes[1]: Element[36,42] name="area" selfClosing name[37,41] content[42,42] startTag[36,42]
          childNodes[2]: Element[42,45] name="p" name[43,44] content[45,45] startTag[42,45]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[36,42]:unexpected-start-tag-implies-table-voodoo warning[42,45]:unexpected-start-tag-implies-table-voodoo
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
      childNodes: Element[0,56] name="template" name[1,9] content[10,45] startTag[0,10] endTag[45,56]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,28] name="tbody" name[11,16] content[17,28] startTag[10,17]
            childNodes[0]: Element[17,24] name="tr" name[18,20] content[21,24] startTag[17,21]
              childNodes: Text[21,24] value=" \n "
            childNodes[1]: Element[24,28] name="tr" name[25,27] content[28,28] startTag[24,28]
          childNodes[1]: Element[36,42] name="area" selfClosing name[37,41] content[42,42] startTag[36,42]
          childNodes[2]: Element[42,45] name="p" name[43,44] content[45,45] startTag[42,45]
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[36,42]:unexpected-start-tag-implies-table-voodoo warning[42,45]:unexpected-start-tag-implies-table-voodoo
```
