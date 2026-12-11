## tokenizes: tokens

```
open[0,3|1,2] open[3,10|4,9] open[10,18|11,17] close[18,27|20,26] close[27,35|29,34] close[35,39|37,38] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="p" name[1,2] content[3,35] startTag[0,3] endTag[35,39]
        childNodes[0]: Element[10,27] name="center" name[11,17] content[18,18] startTag[10,18] endTag[18,27]
        childNodes[1]: Element[3,35] name="table" name[4,9] content[10,27] startTag[3,10] endTag[27,35]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,18]:unexpected-start-tag-implies-table-voodoo warning[18,27]:unexpected-end-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<p><table><center></center></table></p>
```

## prints {"mode":"minify"}: code

```
<p><table><center></center></table>
```
