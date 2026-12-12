## tokenizes: tokens

```
open[0,3|1,2] open[3,10|4,9] open[10,14|11,13] open[14,18|15,17] text[18,19] close[19,24|21,23] open[24,28|25,27] text[28,29] close[29,34|31,33] end=34
```

## parses: tree

```
Document[0,34]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,34] name="p" name[1,2] content[3,34] startTag[0,3]
        childNodes[0]: Element[10,34] name="ol" name[11,13] content[14,34] startTag[10,14]
          childNodes[0]: Element[14,24] name="li" name[15,17] content[18,19] startTag[14,18] endTag[19,24]
            childNodes: Text[18,19] value="a"
          childNodes[1]: Element[24,34] name="li" name[25,27] content[28,29] startTag[24,28] endTag[29,34]
            childNodes: Text[28,29] value="b"
        childNodes[1]: Element[3,34] name="table" name[4,9] content[10,34] startTag[3,10]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,14]:unexpected-start-tag-implies-table-voodoo warning[14,18]:unexpected-start-tag-implies-table-voodoo warning[18,19]:unexpected-character-implies-table-voodoo warning[19,24]:unexpected-end-tag-implies-table-voodoo warning[24,28]:unexpected-start-tag-implies-table-voodoo warning[28,29]:unexpected-character-implies-table-voodoo warning[29,34]:unexpected-end-tag-implies-table-voodoo warning[34,34]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p><table><ol><li>a</li><li>b</li></ol></table></p>
```

## prints {"mode":"minify"}: code

```
<p><table><ol><li>a<li>b</ol></table>
```

## prints {"mode":"copy"}: code

```
<p><table><ol><li>a</li><li>b</li>
```
