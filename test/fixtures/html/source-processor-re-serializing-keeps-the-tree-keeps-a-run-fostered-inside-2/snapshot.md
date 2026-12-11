## tokenizes: tokens

```
open[0,10|1,9] open[10,13|11,12] close[13,17|15,16] open[17,21|18,20] close[21,26|23,25] open[26,33|27,32] close[33,41|35,40] close[41,52|43,51] end=52
```

## parses: tree

```
Document[0,52]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,52] name="template" name[1,9] content[10,41] startTag[0,10] endTag[41,52]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,17] name="p" name[11,12] content[13,13] startTag[10,13] endTag[13,17]
          childNodes[1]: Element[17,26] name="ol" name[18,20] content[21,21] startTag[17,21] endTag[21,26]
          childNodes[2]: Element[26,41] name="table" name[27,32] content[33,33] startTag[26,33] endTag[33,41]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<template><p></p><ol></ol><table></table></template>
```

## prints {"mode":"minify"}: code

```
<template><p><ol></ol><table></table></template>
```
