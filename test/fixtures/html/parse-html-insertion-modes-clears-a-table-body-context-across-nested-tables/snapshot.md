## tokenizes: tokens

```
open[0,3|1,2] open[3,10|4,9] open[10,14|11,13] open[14,17|15,16] open[17,24|18,23] close[24,32|26,31] open[32,35|33,34] close[35,40|37,39] open[40,43|41,42] close[43,51|45,50] open[51,54|52,53] text[54,55] close[55,59|57,58] text[59,60] open[60,63|61,62] text[63,64] end=64
```

## parses: tree

```
Document[0,64]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,3] name="a" name[1,2] content[3,3] startTag[0,3]
        childNodes[0]: Element[40,43] name="a" name[41,42] content[43,43] startTag[40,43]
        childNodes[1]: Element[3,51] name="table" name[4,9] content[10,43] startTag[3,10] endTag[43,51]
          childNodes: Element[10,43] name="tbody" name[11,13] content[14,43]
            childNodes: Element[10,40] name="tr" name[11,13] content[14,35] endTag[35,40]
              childNodes: Element[10,40] name="td" name[11,13] content[14,40] startTag[10,14]
                childNodes[0]: Element[14,35] name="a" name[15,16] content[17,35] startTag[14,17]
                  childNodes: Element[17,32] name="table" name[18,23] content[24,24] startTag[17,24] endTag[24,32]
                childNodes[1]: Element[32,35] name="a" name[33,34] content[35,35] startTag[32,35]
      childNodes[1]: Element[0,63] name="a"
        childNodes[0]: Element[51,59] name="b" name[52,53] content[54,55] startTag[51,54] endTag[55,59]
          childNodes: Text[54,55] value="X"
        childNodes[1]: Text[59,60] value="C"
      childNodes[2]: Element[60,64] name="a" name[61,62] content[63,64] startTag[60,63]
        childNodes: Text[63,64] value="Y"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,14]:unexpected-cell-in-table-body warning[32,35]:unexpected-start-tag-implies-end-tag warning[35,40]:unexpected-cell-end-tag warning[40,43]:unexpected-start-tag-implies-table-voodoo warning[40,43]:unexpected-start-tag-implies-end-tag warning[40,43]:adoption-agency-4.4 warning[60,63]:unexpected-start-tag-implies-end-tag warning[64,64]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a><table><td><a><table></table><a></tr><a></table><a><b>X</b>C</a><a>Y</a>
```

## prints {"mode":"copy"}: code

```
<a><table><td><a><table></table><a></tr><a></table><b>X</b>C<a>Y
```
