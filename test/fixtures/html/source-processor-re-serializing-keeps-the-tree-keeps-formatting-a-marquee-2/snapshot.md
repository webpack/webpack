## tokenizes: tokens

```
open[0,9|1,8] open[9,12|10,11] open[12,20|13,19] close[20,29|22,28] close[29,33|31,32] close[33,43|35,42] text[43,44] end=44
```

## parses: tree

```
Document[0,44]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,43] name="marquee" name[1,8] content[9,33] startTag[0,9] endTag[33,43]
        childNodes: Element[9,33] name="b" name[10,11] content[12,29] startTag[9,12] endTag[29,33]
          childNodes: Element[12,29] name="select" name[13,19] content[20,20] startTag[12,20] endTag[20,29]
      childNodes[1]: Text[43,44] value="x"
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<marquee><b><select></select></b></marquee>x
```
