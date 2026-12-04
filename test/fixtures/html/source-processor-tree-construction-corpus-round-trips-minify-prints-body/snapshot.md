## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] open[16,20|17,19] close[20,25|22,24] open[25,29|26,28] close[29,34|31,33] close[34,45|36,44] end=45
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,45] name="body" name[1,5] content[6,45] startTag[0,6]
      childNodes: Element[6,45] name="template" name[7,15] content[16,34] startTag[6,16] endTag[34,45]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[16,20] name="tr" name[17,19] content[20,20] startTag[16,20]
          childNodes[1]: Element[25,34] name="tr" name[26,28] content[29,34]
            childNodes: Element[25,34] name="td" name[26,28] content[29,29] startTag[25,29] endTag[29,34]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[25,29]:unexpected-cell-in-table-body
```

## prints {"mode":"minify"}: code

```
<body><template><tr></tr><td></template></body>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,45] name="body" name[1,5] content[6,45] startTag[0,6]
      childNodes: Element[6,45] name="template" name[7,15] content[16,34] startTag[6,16] endTag[34,45]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[16,20] name="tr" name[17,19] content[20,20] startTag[16,20]
          childNodes[1]: Element[25,34] name="tr" name[26,28] content[29,34]
            childNodes: Element[25,34] name="td" name[26,28] content[29,29] startTag[25,29] endTag[29,34]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[25,29]:unexpected-cell-in-table-body
```
