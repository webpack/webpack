## tokenizes: tokens

```
open[0,3|1,2] open[3,10|4,9] open[10,13|11,12] open[13,17|14,16] close[17,22|19,21] close[22,26|24,25] close[26,34|28,33] close[34,38|36,37] end=38
```

## parses: tree

```
Document[0,38]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,38] name="p" name[1,2] content[3,34] startTag[0,3] endTag[34,38]
        childNodes[0]: Element[10,26] name="i" name[11,12] content[13,22] startTag[10,13] endTag[22,26]
          childNodes: Element[13,22] name="ol" name[14,16] content[17,17] startTag[13,17] endTag[17,22]
        childNodes[1]: Element[3,34] name="table" name[4,9] content[10,26] startTag[3,10] endTag[26,34]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,13]:unexpected-start-tag-implies-table-voodoo warning[13,17]:unexpected-start-tag-implies-table-voodoo warning[17,22]:unexpected-end-tag-implies-table-voodoo warning[22,26]:unexpected-end-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<p><table><i><ol></ol></i></table></p>
```

## prints {"mode":"minify"}: code

```
<p><table><i><ol></ol></i></table>
```
