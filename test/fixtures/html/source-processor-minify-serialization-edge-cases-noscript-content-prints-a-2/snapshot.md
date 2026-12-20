## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] open[16,26|17,25] text[26,27] close[27,38|29,37] close[38,49|40,48] open[49,52|50,51] text[52,53] end=53
```

## parses: tree

```
Document[0,53]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,53] name="body" name[1,5] content[6,53] startTag[0,6]
      childNodes[0]: Element[6,49] name="noscript" name[7,15] content[16,38] startTag[6,16] endTag[38,49]
        childNodes: Element[16,38] name="noscript" name[17,25] content[26,27] startTag[16,26] endTag[27,38]
          childNodes: Text[26,27] value="a"
      childNodes[1]: Element[49,53] name="p" name[50,51] content[52,53] startTag[49,52]
        childNodes: Text[52,53] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<body><noscript><noscript>a</noscript></noscript><p>x
```
