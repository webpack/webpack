## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] open[16,23|17,22] close[23,31|25,30] close[31,39|33,38] open[39,46|40,45] close[46,54|48,53] close[54,65|56,64] close[65,72|67,71] end=72
```

## parses: tree

```
Document[0,72]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,72] name="body" name[1,5] content[6,65] startTag[0,6] endTag[65,72]
      childNodes: Element[6,65] name="template" name[7,15] content[16,54] startTag[6,16] endTag[54,65]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[16,23] name="thead" name[17,22] content[23,23] startTag[16,23]
          childNodes[1]: Element[39,46] name="tbody" name[40,45] content[46,46] startTag[39,46]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[31,39]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<body><template><thead></thead><tbody></tbody></template></body>
```

## prints {"mode":"minify"}: code

```
<body><template><thead><tbody></template></body>
```

## prints {"mode":"copy"}: code

```
<body><template><thead></thead></table><tbody></tbody></template></body>
```
