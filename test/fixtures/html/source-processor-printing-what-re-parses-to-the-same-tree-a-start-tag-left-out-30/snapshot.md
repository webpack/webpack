## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] open[16,20|17,19] close[20,27|22,26] close[27,38|29,37] close[38,45|40,44] end=45
```

## parses: tree

```
Document[0,45]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,45] name="body" name[1,5] content[6,38] startTag[0,6] endTag[38,45]
      childNodes: Element[6,45] name="noscript" name[7,15] content[16,45] startTag[6,16]
        childNodes: Element[16,45] name="li" name[17,19] content[20,45] startTag[16,20]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[20,27]:expected-one-end-tag-but-got-another warning[27,38]:expected-eof-but-got-end-tag warning[27,38]:unexpected-end-tag warning[38,45]:expected-one-end-tag-but-got-another
```

## prints {"mode":"beautify"}: code

```
<body><noscript><li></html></noscript></body>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,45]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,45] name="body" name[1,5] content[6,38] startTag[0,6] endTag[38,45]
      childNodes: Element[6,38] name="noscript" name[7,15] content[16,27] startTag[6,16] endTag[27,38]
        childNodes: Text[16,27] value="<li></html>"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```
