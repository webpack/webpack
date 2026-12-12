## tokenizes: tokens

```
open[0,3|1,2] open[3,10|4,9] open[10,13|11,12] open[13,17|14,16] end=17
```

## parses: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,17] name="p" name[1,2] content[3,17] startTag[0,3]
        childNodes[0]: Element[10,17] name="i" name[11,12] content[13,17] startTag[10,13]
          childNodes: Element[13,17] name="ol" name[14,16] content[17,17] startTag[13,17]
        childNodes[1]: Element[3,17] name="table" name[4,9] content[10,17] startTag[3,10]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,13]:unexpected-start-tag-implies-table-voodoo warning[13,17]:unexpected-start-tag-implies-table-voodoo warning[17,17]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p><table><i><ol></ol></i></table></p>
```

## prints {"mode":"minify"}: code

```
<p><table><i><ol></ol></i></table>
```

## prints {"mode":"copy"}: code

```
<p><table><i><ol>
```
