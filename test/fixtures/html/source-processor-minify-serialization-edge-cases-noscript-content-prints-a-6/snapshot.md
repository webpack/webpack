## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] close[16,29|18,28] open[29,39|30,38] text[39,40] close[40,51|42,50] close[51,62|53,61] open[62,65|63,64] text[65,66] end=66
```

## parses: tree

```
Document[0,66]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,66] name="body" name[1,5] content[6,66] startTag[0,6]
      childNodes[0]: Element[6,62] name="noscript" name[7,15] content[16,51] startTag[6,16] endTag[51,62]
        childNodes: Element[29,51] name="noscript" name[30,38] content[39,40] startTag[29,39] endTag[40,51]
          childNodes: Text[39,40] value="a"
      childNodes[1]: Element[62,66] name="p" name[63,64] content[65,66] startTag[62,65]
        childNodes: Text[65,66] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[16,29]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<body><noscript></noscript-x><noscript>a</noscript></noscript><p>x
```
