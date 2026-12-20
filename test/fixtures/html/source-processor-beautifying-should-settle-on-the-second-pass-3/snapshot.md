## tokenizes: tokens

```
open[0,3|1,2] open[3,10|4,9] open[10,14|11,13] close[14,19|16,18] close[19,27|21,26] close[27,31|29,30] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,31] name="p" name[1,2] content[3,27] startTag[0,3] endTag[27,31]
        childNodes[0]: Element[10,19] name="ol" name[11,13] content[14,14] startTag[10,14] endTag[14,19]
        childNodes[1]: Element[3,27] name="table" name[4,9] content[10,19] startTag[3,10] endTag[19,27]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,14]:unexpected-start-tag-implies-table-voodoo warning[14,19]:unexpected-end-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<p><table><ol></ol></table></p>
```

## prints {"mode":"minify"}: code

```
<p><table><ol></ol></table>
```
