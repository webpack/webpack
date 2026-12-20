## tokenizes: tokens

```
open[0,3|1,2] open[3,10|4,9] open[10,14|11,13] close[14,19|16,18] close[19,27|21,26] close[27,31|29,30] open[31,36|32,35] open[36,39|37,38] close[39,43|41,42] open[43,50|44,49] close[50,58|52,57] close[58,64|60,63] end=64
```

## parses: tree

```
Document[0,64]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,31] name="p" name[1,2] content[3,27] startTag[0,3] endTag[27,31]
        childNodes[0]: Element[10,19] name="ol" name[11,13] content[14,14] startTag[10,14] endTag[14,19]
        childNodes[1]: Element[3,27] name="table" name[4,9] content[10,19] startTag[3,10] endTag[19,27]
      childNodes[1]: Element[31,64] name="div" name[32,35] content[36,58] startTag[31,36] endTag[58,64]
        childNodes[0]: Element[36,43] name="b" name[37,38] content[39,39] startTag[36,39] endTag[39,43]
        childNodes[1]: Element[43,58] name="table" name[44,49] content[50,50] startTag[43,50] endTag[50,58]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,14]:unexpected-start-tag-implies-table-voodoo warning[14,19]:unexpected-end-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<p><table><ol></ol></table></p><div><b></b><table></table></div>
```

## prints {"mode":"minify"}: code

```
<p><table><ol></ol></table><div><b></b><table></table></div>
```
