## tokenizes: tokens

```
open[0,8|1,7] open[8,15|9,14] open[15,20|16,19] open[20,27|21,26] close[27,33|29,32] close[33,41|35,40] close[41,50|43,49] end=50
```

## parses: tree

```
Document[0,50]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,50] name="select" name[1,7] content[8,41] startTag[0,8] endTag[41,50]
        childNodes[0]: Element[15,33] name="div" name[16,19] content[20,27] startTag[15,20] endTag[27,33]
          childNodes: Element[20,27] name="input" selfClosing name[21,26] content[27,27] startTag[20,27]
        childNodes[1]: Element[8,41] name="table" name[9,14] content[15,33] startTag[8,15] endTag[33,41]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[15,20]:unexpected-start-tag-implies-table-voodoo warning[20,27]:unexpected-start-tag-implies-table-voodoo warning[27,33]:unexpected-end-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<select><table><div><input /></div></table></select>
```

## prints {"mode":"minify"}: code

```
<select><table><div><input></div></table></select>
```

## prints {"mode":"copy"}: code

```
<select><table><div><input></div></table></select>
```
