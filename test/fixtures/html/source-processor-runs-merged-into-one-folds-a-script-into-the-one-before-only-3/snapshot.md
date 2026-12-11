## tokenizes: tokens

```
open[0,10|1,9] open[10,18|11,17] text[18,21] close[21,30|23,29] open[30,38|31,37] text[38,41] close[41,50|43,49] close[50,61|52,60] end=61
```

## parses: tree

```
Document[0,61]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,61] name="template" name[1,9] content[10,50] startTag[0,10] endTag[50,61]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,30] name="script" name[11,17] content[18,21] startTag[10,18] endTag[21,30]
            childNodes: Text[18,21] value="a()"
          childNodes[1]: Element[30,50] name="script" name[31,37] content[38,41] startTag[30,38] endTag[41,50]
            childNodes: Text[38,41] value="b()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<template><script>a()</script><script>b()</script></template>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<template><script>a()
;b()</script></template>
```
