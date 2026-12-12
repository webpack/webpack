## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] open[16,20|17,19] close[20,25|22,24] close[25,30|27,29] open[30,34|31,33] close[34,39|36,38] close[39,50|41,49] end=50
```

## parses: tree

```
Document[0,50]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,50] name="body" name[1,5] content[6,50] startTag[0,6]
      childNodes: Element[6,50] name="template" name[7,15] content[16,39] startTag[6,16] endTag[39,50]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[16,25] name="td" name[17,19] content[20,20] startTag[16,20] endTag[20,25]
          childNodes[1]: Element[30,39] name="td" name[31,33] content[34,34] startTag[30,34] endTag[34,39]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[25,30]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<body><template><td></td><td></td></template></body>
```

## prints {"mode":"minify"}: code

```
<body><template><td><td></td></template></body>
```

## prints {"mode":"copy"}: code

```
<body><template><td></td></tr><td></td></template>
```
