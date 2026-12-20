## tokenizes: tokens

```
open[0,3|1,2] open[3,10|4,9] open[10,15|11,14] open[15,21|16,20] text[21,22] close[22,29|24,28] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="p" name[1,2] content[3,29] startTag[0,3]
        childNodes[0]: Element[10,29] name="svg" svg name[11,14] content[15,29] startTag[10,15]
          childNodes: Element[15,29] name="desc" svg name[16,20] content[21,22] startTag[15,21] endTag[22,29]
            childNodes: Text[21,22] value="d"
        childNodes[1]: Element[3,29] name="table" name[4,9] content[10,29] startTag[3,10]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,15]:unexpected-start-tag-implies-table-voodoo warning[21,22]:unexpected-character-implies-table-voodoo warning[29,29]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p><svg><desc>d</desc></svg><table></table></p>
```

## prints {"mode":"minify"}: code

```
<p><svg><desc>d</desc></svg><table></table>
```

## prints {"mode":"copy"}: code

```
<p><table><svg><desc>d</desc>
```
