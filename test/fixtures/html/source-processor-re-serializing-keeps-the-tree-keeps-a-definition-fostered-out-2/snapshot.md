## tokenizes: tokens

```
open[0,4|1,3] open[4,11|5,10] open[11,15|12,14] close[15,20|17,19] close[20,28|22,27] close[28,33|30,32] end=33
```

## parses: tree

```
Document[0,33]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,33] name="dd" name[1,3] content[4,28] startTag[0,4] endTag[28,33]
        childNodes[0]: Element[11,20] name="dd" name[12,14] content[15,15] startTag[11,15] endTag[15,20]
        childNodes[1]: Element[4,28] name="table" name[5,10] content[11,20] startTag[4,11] endTag[20,28]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[11,15]:unexpected-start-tag-implies-table-voodoo warning[15,20]:unexpected-end-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<dd><table><dd></dd></table></dd>
```

## prints {"mode":"minify"}: code

```
<dd><table><dd></dd></table>
```
