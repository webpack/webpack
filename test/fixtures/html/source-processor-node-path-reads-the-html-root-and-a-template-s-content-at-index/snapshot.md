## tokenizes: tokens

```
open[0,10|1,9] open[10,13|11,12] close[13,17|15,16] open[17,20|18,19] close[20,24|22,23] close[24,35|26,34] end=35
```

## parses: tree

```
Document[0,35]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,35] name="template" name[1,9] content[10,24] startTag[0,10] endTag[24,35]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,17] name="b" name[11,12] content[13,13] startTag[10,13] endTag[13,17]
          childNodes[1]: Element[17,24] name="i" name[18,19] content[20,20] startTag[17,20] endTag[20,24]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<template><b></b><i></i></template>
```
