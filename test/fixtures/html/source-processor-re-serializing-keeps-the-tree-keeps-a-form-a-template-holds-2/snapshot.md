## tokenizes: tokens

```
open[0,10|1,9] open[10,16|11,15] open[16,22|17,21] close[22,29|24,28] close[29,36|31,35] close[36,47|38,46] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,47] name="template" name[1,9] content[10,36] startTag[0,10] endTag[36,47]
        content: DocumentFragment[0,0]
          childNodes: Element[10,36] name="form" name[11,15] content[16,29] startTag[10,16] endTag[29,36]
            childNodes: Element[16,29] name="form" name[17,21] content[22,22] startTag[16,22] endTag[22,29]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<template><form><form></form></form></template>
```
