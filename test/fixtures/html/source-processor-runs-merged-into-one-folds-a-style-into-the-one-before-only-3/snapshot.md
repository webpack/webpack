## tokenizes: tokens

```
open[0,10|1,9] open[10,17|11,16] text[17,29] close[29,37|31,36] open[37,44|38,43] text[44,56] close[56,64|58,63] close[64,75|66,74] end=75
```

## parses: tree

```
Document[0,75]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,75] name="template" name[1,9] content[10,64] startTag[0,10] endTag[64,75]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,37] name="style" name[11,16] content[17,29] startTag[10,17] endTag[29,37]
            childNodes: Text[17,29] value="a{color:red}"
          childNodes[1]: Element[37,64] name="style" name[38,43] content[44,56] startTag[37,44] endTag[56,64]
            childNodes: Text[44,56] value="b{color:red}"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<template><style>a{color:red}</style><style>b{color:red}</style></template>
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"builtin"}: code

```
<template><style>a,b{color:red}</style></template>
```
