## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] comment[16,36|20,33|16,20]<!-- text[36,37] close[37,48|39,47] open[48,51|49,50] text[51,52] end=52
```

## parses: tree

```
Document[0,52]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,52] name="body" name[1,5] content[6,52] startTag[0,6]
      childNodes[0]: Element[6,48] name="noscript" name[7,15] content[16,37] startTag[6,16] endTag[37,48]
        childNodes[0]: Comment[16,36] value=" </noscript> "
        childNodes[1]: Text[36,37] value="x"
      childNodes[1]: Element[48,52] name="p" name[49,50] content[51,52] startTag[48,51]
        childNodes: Text[51,52] value="y"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<body><noscript><!-- </noscript> -->x</noscript><p>y
```
