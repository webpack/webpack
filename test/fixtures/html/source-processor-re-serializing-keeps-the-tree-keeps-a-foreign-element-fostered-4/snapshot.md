## tokenizes: tokens

```
open[0,3|1,2] open[3,12|4,11] open[12,18|13,17] close[18,25|20,24] open[25,32|26,31] close[32,40|34,39] close[40,50|42,49] close[50,54|52,53] end=54
```

## parses: tree

```
Document[0,54]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,54] name="i" name[1,2] content[3,50] startTag[0,3] endTag[50,54]
        childNodes: Element[3,50] name="article" name[4,11] content[12,40] startTag[3,12] endTag[40,50]
          childNodes[0]: Element[12,25] name="desc" name[13,17] content[18,18] startTag[12,18] endTag[18,25]
          childNodes[1]: Element[25,40] name="table" name[26,31] content[32,32] startTag[25,32] endTag[32,40]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<i><article><desc></desc><table></table></article></i>
```
