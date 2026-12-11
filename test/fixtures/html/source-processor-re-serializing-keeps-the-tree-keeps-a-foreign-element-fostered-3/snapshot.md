## tokenizes: tokens

```
open[0,4|1,3] open[4,11|5,10] open[11,16|12,15] close[16,22|18,21] open[22,26|23,25] close[26,31|28,30] close[31,39|33,38] close[39,44|41,43] end=44
```

## parses: tree

```
Document[0,44]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,44] name="h2" name[1,3] content[4,39] startTag[0,4] endTag[39,44]
        childNodes[0]: Element[11,22] name="svg" svg name[12,15] content[16,16] startTag[11,16] endTag[16,22]
        childNodes[1]: Element[22,31] name="h1" name[23,25] content[26,26] startTag[22,26] endTag[26,31]
        childNodes[2]: Element[4,39] name="table" name[5,10] content[11,31] startTag[4,11] endTag[31,39]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[11,16]:unexpected-start-tag-implies-table-voodoo warning[22,26]:unexpected-start-tag-implies-table-voodoo warning[26,31]:unexpected-end-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<h2><table><svg></svg><h1></h1></table></h2>
```
