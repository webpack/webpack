## tokenizes: tokens

```
open[0,5|1,4] open[5,11|6,10] open[11,18|12,17] open[18,21|19,20] open[21,31|22,30] open[31,37|32,36] close[37,45|39,44] close[45,52|47,51] close[52,58|54,57] text[58,59] end=59
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,58] name="div" name[1,4] content[5,52] startTag[0,5] endTag[52,58]
        childNodes: Element[5,52] name="nobr" name[6,10] content[11,45] startTag[5,11] endTag[45,52]
          childNodes[0]: Element[18,21] name="b" name[19,20] content[21,21] startTag[18,21]
          childNodes[1]: Element[0,0] name="b"
            childNodes: Element[31,37] name="nobr" name[32,36] content[37,37] startTag[31,37]
          childNodes[2]: Element[11,45] name="table" name[12,17] content[18,37] startTag[11,18] endTag[37,45]
            childNodes: Element[21,31] name="colgroup" name[22,30] content[31,31] startTag[21,31]
      childNodes[1]: Element[0,0] name="nobr"
        childNodes: Element[0,0] name="b"
          childNodes: Text[58,59] value="y"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[18,21]:unexpected-start-tag-implies-table-voodoo warning[31,37]:unexpected-start-tag-implies-table-voodoo warning[45,52]:adoption-agency-1.2 warning[52,58]:end-tag-too-early warning[59,59]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<div><nobr><table><b><colgroup><nobr></table></nobr></div>y
```

## prints {"mode":"beautify","transforms":{"collapseBooleanAttributes":false}}: code

```
<div><nobr><table><b><colgroup><nobr></table></nobr></div>y
```

## prints {"mode":"minify","transforms":{"collapseBooleanAttributes":false}}: code

```
<div><nobr><table><b><colgroup><nobr></table></nobr></div>y
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,58] name="div" name[1,4] content[5,52] startTag[0,5] endTag[52,58]
        childNodes: Element[5,52] name="nobr" name[6,10] content[11,45] startTag[5,11] endTag[45,52]
          childNodes[0]: Element[18,21] name="b" name[19,20] content[21,21] startTag[18,21]
          childNodes[1]: Element[0,0] name="b"
            childNodes: Element[31,37] name="nobr" name[32,36] content[37,37] startTag[31,37]
          childNodes[2]: Element[11,45] name="table" name[12,17] content[18,37] startTag[11,18] endTag[37,45]
            childNodes: Element[21,31] name="colgroup" name[22,30] content[31,31] startTag[21,31]
      childNodes[1]: Element[0,0] name="nobr"
        childNodes: Element[0,0] name="b"
          childNodes: Text[58,59] value="y"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[18,21]:unexpected-start-tag-implies-table-voodoo warning[31,37]:unexpected-start-tag-implies-table-voodoo warning[45,52]:adoption-agency-1.2 warning[52,58]:end-tag-too-early warning[59,59]:expected-closing-tag-but-got-eof
```
