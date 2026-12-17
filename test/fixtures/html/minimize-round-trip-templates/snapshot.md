## tokenizes: tokens

```
open[0,10|1,9] open[10,14|11,13] open[14,18|15,17] text[18,19] close[19,24|21,23] close[24,29|26,28] close[29,40|31,39] open[40,50|41,49] open[50,57|51,56] text[57,74] close[74,82|76,81] close[82,93|84,92] end=93
```

## parses: tree

```
Document[0,93]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,40] name="template" name[1,9] content[10,29] startTag[0,10] endTag[29,40]
        content: DocumentFragment[0,0]
          childNodes: Element[10,24] name="tr" name[11,13] content[14,24] startTag[10,14]
            childNodes: Element[14,24] name="td" name[15,17] content[18,19] startTag[14,18] endTag[19,24]
              childNodes: Text[18,19] value="a"
      childNodes[1]: Element[40,93] name="template" name[41,49] content[50,82] startTag[40,50] endTag[82,93]
        content: DocumentFragment[0,0]
          childNodes: Element[50,82] name="style" name[51,56] content[57,74] startTag[50,57] endTag[74,82]
            childNodes: Text[57,74] value="a { color : red }"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<template
  ><tr><td>a</td></tr></template
><template><style>a { color : red }</style></template>
```

## prints {"mode":"minify"}: code

```
<template><tr><td>a</template><template><style>a { color : red }</style></template>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<template><tr><td>a</template><template><style>a{color:red}</style></template>
```

## prints {"mode":"copy"}: code

```
<template><tr><td>a</td></tr></template><template><style>a { color : red }</style></template>
```
