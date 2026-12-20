## tokenizes: tokens

```
open[0,3|1,2] open[3,10|4,9] open[10,13|11,12] open[13,20|14,19] close[20,28|22,27] close[28,32|30,31] close[32,40|34,39] close[40,44|42,43] end=44
```

## parses: tree

```
Document[0,44]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,44] name="p" name[1,2] content[3,40] startTag[0,3] endTag[40,44]
        childNodes[0]: Element[10,32] name="p" name[11,12] content[13,28] startTag[10,13] endTag[28,32]
          childNodes: Element[13,28] name="style" name[14,19] content[20,20] startTag[13,20] endTag[20,28]
        childNodes[1]: Element[3,40] name="table" name[4,9] content[10,32] startTag[3,10] endTag[32,40]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,13]:unexpected-start-tag-implies-table-voodoo warning[28,32]:unexpected-end-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<p><table><p><style></style></p></table></p>
```

## prints {"mode":"minify"}: code

```
<p><table><p><style></style></p></table>
```
