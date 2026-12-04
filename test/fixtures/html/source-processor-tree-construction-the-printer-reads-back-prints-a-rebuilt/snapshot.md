## tokenizes: tokens

```
open[0,10|1,9] open[10,13|11,12] text[13,14] open[14,17|15,16] text[17,18] close[18,22|20,21] text[22,23] close[23,27|25,26] close[27,38|29,37] end=38
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,38] name="template" name[1,9] content[10,27] startTag[0,10] endTag[27,38]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,13] name="b" name[11,12] content[13,13] startTag[10,13]
            childNodes: Text[13,14] value="1"
          childNodes[1]: Element[14,27] name="p" name[15,16] content[17,23] startTag[14,17] endTag[23,27]
            childNodes[0]: Element[0,22] name="b"
              childNodes: Text[17,18] value="2"
            childNodes[1]: Text[22,23] value="3"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[18,22]:adoption-agency-1.3
```

## prints {"mode":"minify"}: code

```
<template><b>1</b><p><b>2</b>3</template>
```

## prints {"mode":"beautify"}: code

```
<template><b>1</b><p><b>2</b>3</p></template>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,38] name="template" name[1,9] content[10,27] startTag[0,10] endTag[27,38]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,13] name="b" name[11,12] content[13,13] startTag[10,13]
            childNodes: Text[13,14] value="1"
          childNodes[1]: Element[14,27] name="p" name[15,16] content[17,23] startTag[14,17] endTag[23,27]
            childNodes[0]: Element[0,22] name="b"
              childNodes: Text[17,18] value="2"
            childNodes[1]: Text[22,23] value="3"
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[18,22]:adoption-agency-1.3
```
