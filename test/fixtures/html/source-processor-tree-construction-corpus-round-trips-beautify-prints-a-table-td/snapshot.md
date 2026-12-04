## tokenizes: tokens

```
open[0,3|1,2] open[3,10|4,9] open[10,14|11,13] open[14,17|15,16] open[17,24|18,23] close[24,32|26,31] open[32,35|33,34] close[35,40|37,39] open[40,43|41,42] close[43,51|45,50] open[51,54|52,53] end=54
```

## parses: tree

```
Document[0,0]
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
      childNodes[1]: Element[51,54] name="a" name[52,53] content[54,54] startTag[51,54]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,14]:unexpected-cell-in-table-body warning[32,35]:unexpected-start-tag-implies-end-tag warning[35,40]:unexpected-cell-end-tag warning[40,43]:unexpected-start-tag-implies-table-voodoo warning[40,43]:unexpected-start-tag-implies-end-tag warning[40,43]:adoption-agency-4.4 warning[51,54]:unexpected-start-tag-implies-end-tag warning[51,54]:adoption-agency-1.2 warning[54,54]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<a><table><td><a><table></table><a></tr><a></table><a></a>
```

## prints {"mode":"beautify"}: code

```
<a><table><td><a><table></table><a></tr><a></table><a></a>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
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
      childNodes[1]: Element[51,54] name="a" name[52,53] content[54,54] startTag[51,54]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,14]:unexpected-cell-in-table-body warning[32,35]:unexpected-start-tag-implies-end-tag warning[35,40]:unexpected-cell-end-tag warning[40,43]:unexpected-start-tag-implies-table-voodoo warning[40,43]:unexpected-start-tag-implies-end-tag warning[40,43]:adoption-agency-4.4 warning[51,54]:unexpected-start-tag-implies-end-tag warning[51,54]:adoption-agency-1.2 warning[54,54]:expected-closing-tag-but-got-eof
```
