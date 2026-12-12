## tokenizes: tokens

```
open[0,3|1,2] open[3,6|4,5] open[6,9|7,8] open[9,12|10,11] close[12,16|14,15] close[16,20|18,19] close[20,24|22,23] open[24,27|25,26] close[27,31|29,30] open[31,34|32,33] end=34
```

## parses: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,31] name="b" name[1,2] content[3,27] startTag[0,3] endTag[27,31]
        childNodes[0]: Element[3,24] name="b" name[4,5] content[6,20] startTag[3,6] endTag[20,24]
          childNodes: Element[6,20] name="b" name[7,8] content[9,16] startTag[6,9] endTag[16,20]
            childNodes: Element[9,16] name="b" name[10,11] content[12,12] startTag[9,12] endTag[12,16]
        childNodes[1]: Element[24,31] name="i" name[25,26] content[27,31] startTag[24,27]
      childNodes[1]: Element[0,0] name="i"
        childNodes: Element[31,34] name="x" name[32,33] content[34,34] startTag[31,34]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[27,31]:unexpected-end-tag warning[34,34]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<b><b><b><b></b></b></b><i></i></b><i><x></x></i>
```

## prints {"mode":"copy"}: code

```
<b><b><b><b></b></b></b><i></b><x>
```
