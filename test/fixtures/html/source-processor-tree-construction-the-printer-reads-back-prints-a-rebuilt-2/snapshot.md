## tokenizes: tokens

```
open[0,10|1,9] open[10,13|11,12] text[13,14] close[14,18|16,17] open[18,21|19,20] open[21,24|22,23] text[24,25] close[25,29|27,28] text[29,30] close[30,34|32,33] close[34,45|36,44] end=45
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,45] name="template" name[1,9] content[10,34] startTag[0,10] endTag[34,45]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,18] name="b" name[11,12] content[13,14] startTag[10,13] endTag[14,18]
            childNodes: Text[13,14] value="1"
          childNodes[1]: Element[18,34] name="p" name[19,20] content[21,30] startTag[18,21] endTag[30,34]
            childNodes[0]: Element[21,29] name="b" name[22,23] content[24,25] startTag[21,24] endTag[25,29]
              childNodes: Text[24,25] value="2"
            childNodes[1]: Text[29,30] value="3"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<template><b>1</b><p><b>2</b>3</template>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,45] name="template" name[1,9] content[10,34] startTag[0,10] endTag[34,45]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,18] name="b" name[11,12] content[13,14] startTag[10,13] endTag[14,18]
            childNodes: Text[13,14] value="1"
          childNodes[1]: Element[18,34] name="p" name[19,20] content[21,30] startTag[18,21] endTag[30,34]
            childNodes[0]: Element[21,29] name="b" name[22,23] content[24,25] startTag[21,24] endTag[25,29]
              childNodes: Text[24,25] value="2"
            childNodes[1]: Text[29,30] value="3"
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```
