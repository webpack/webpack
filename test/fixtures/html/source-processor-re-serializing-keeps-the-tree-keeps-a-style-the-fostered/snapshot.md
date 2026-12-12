## tokenizes: tokens

```
open[0,3|1,2] open[3,10|4,9] open[10,13|11,12] open[13,20|14,19] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="p" name[1,2] content[3,20] startTag[0,3]
        childNodes[0]: Element[10,20] name="p" name[11,12] content[13,20] startTag[10,13]
          childNodes: Element[13,20] name="style" name[14,19] content[20,20] startTag[13,20]
        childNodes[1]: Element[3,20] name="table" name[4,9] content[10,20] startTag[3,10]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,13]:unexpected-start-tag-implies-table-voodoo warning[20,20]:expected-named-closing-tag-but-got-eof warning[20,20]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p><table><p><style></style></p></table></p>
```

## prints {"mode":"minify"}: code

```
<p><table><p><style></style></p></table>
```

## prints {"mode":"copy"}: code

```
<p><table><p><style>
```
