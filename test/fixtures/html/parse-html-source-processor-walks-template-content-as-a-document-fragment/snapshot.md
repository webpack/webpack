## tokenizes: tokens

```
open[0,10|1,9] open[10,13|11,12] text[13,14] close[14,18|16,17] close[18,29|20,28] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,29] name="template" name[1,9] content[10,18] startTag[0,10] endTag[18,29]
        content: DocumentFragment[0,0]
          childNodes: Element[10,18] name="p" name[11,12] content[13,14] startTag[10,13] endTag[14,18]
            childNodes: Text[13,14] value="x"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<template><p>x</p></template>
```

## prints {"mode":"minify"}: code

```
<template><p>x</template>
```

## prints {"visit":true}: visits

```
Document[0,29] Element(html)[0,0] Element(head)[0,0] Element(template)[0,29] DocumentFragment[0,0] Element(p)[10,18] Text[13,14] /Text /Element /DocumentFragment /Element /Element Element(body)[0,0] /Element /Element /Document
```
