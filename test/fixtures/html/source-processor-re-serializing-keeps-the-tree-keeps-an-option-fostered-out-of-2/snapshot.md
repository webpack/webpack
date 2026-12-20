## tokenizes: tokens

```
open[0,8|1,7] open[8,15|9,14] open[15,23|16,22] close[23,32|25,31] close[32,40|34,39] close[40,49|42,48] end=49
```

## parses: tree

```
Document[0,49]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,49] name="option" name[1,7] content[8,40] startTag[0,8] endTag[40,49]
        childNodes[0]: Element[15,32] name="option" name[16,22] content[23,23] startTag[15,23] endTag[23,32]
        childNodes[1]: Element[8,40] name="table" name[9,14] content[15,32] startTag[8,15] endTag[32,40]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[15,23]:unexpected-start-tag-implies-table-voodoo warning[23,32]:unexpected-end-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<option><table><option></option></table></option>
```

## prints {"mode":"minify"}: code

```
<option><table><option></option></table>
```
