## tokenizes: tokens

```
open[0,3|1,2] open[3,10|4,9] open[10,14|11,13] close[14,22|16,21] open[22,27|23,26] open[27,34|28,33] open[34,37|35,36] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,22] name="p" name[1,2] content[3,22] startTag[0,3]
        childNodes[0]: Element[10,14] name="ol" name[11,13] content[14,14] startTag[10,14]
        childNodes[1]: Element[3,22] name="table" name[4,9] content[10,14] startTag[3,10] endTag[14,22]
      childNodes[1]: Element[22,37] name="div" name[23,26] content[27,37] startTag[22,27]
        childNodes[0]: Element[34,37] name="b" name[35,36] content[37,37] startTag[34,37]
        childNodes[1]: Element[27,37] name="table" name[28,33] content[34,37] startTag[27,34]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,14]:unexpected-start-tag-implies-table-voodoo warning[34,37]:unexpected-start-tag-implies-table-voodoo warning[37,37]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p><table><ol></ol></table></p><div><b></b><table></table></div>
```

## prints {"mode":"minify"}: code

```
<p><table><ol></ol></table><div><b></b><table></table></div>
```

## prints {"mode":"copy"}: code

```
<p><table><ol></table><div><table><b>
```
