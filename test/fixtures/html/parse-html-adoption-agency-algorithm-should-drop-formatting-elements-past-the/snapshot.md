## tokenizes: tokens

```
open[0,3|1,2] open[3,6|4,5] open[6,9|7,8] open[9,12|10,11] open[12,16|13,15] open[16,19|17,18] text[19,20] close[20,24|22,23] text[24,25] end=25
```

## parses: tree

```
Document[0,25]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,3] name="b" name[1,2] content[3,3] startTag[0,3]
        childNodes: Element[3,6] name="i" name[4,5] content[6,6] startTag[3,6]
          childNodes: Element[6,9] name="u" name[7,8] content[9,9] startTag[6,9]
            childNodes: Element[9,12] name="s" name[10,11] content[12,12] startTag[9,12]
              childNodes: Element[12,16] name="em" name[13,15] content[16,16] startTag[12,16]
      childNodes[1]: Element[0,0] name="u"
        childNodes: Element[0,0] name="s"
          childNodes: Element[0,0] name="em"
            childNodes: Element[16,25] name="p" name[17,18] content[19,25] startTag[16,19]
              childNodes[0]: Element[0,24] name="b"
                childNodes: Text[19,20] value="x"
              childNodes[1]: Text[24,25] value="y"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[20,24]:adoption-agency-1.3 warning[25,25]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<b><i><u><s><em></em></s></u></i></b><u><s><em><p><b>x</b>y</p></em></s></u>
```

## prints {"mode":"copy"}: code

```
<b><i><u><s><em><p>x</b>y
```
