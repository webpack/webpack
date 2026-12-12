## tokenizes: tokens

```
open[0,3|1,2] open[3,10|4,9] open[10,14|11,13] open[14,18|15,17] text[18,19] close[19,24|21,23] close[24,32|26,31] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="p" name[1,2] content[3,32] startTag[0,3]
        childNodes[0]: Element[10,24] name="ol" name[11,13] content[14,19] startTag[10,14] endTag[19,24]
          childNodes: Element[14,19] name="li" name[15,17] content[18,19] startTag[14,18]
            childNodes: Text[18,19] value="x"
        childNodes[1]: Element[3,32] name="table" name[4,9] content[10,24] startTag[3,10] endTag[24,32]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,14]:unexpected-start-tag-implies-table-voodoo warning[14,18]:unexpected-start-tag-implies-table-voodoo warning[18,19]:unexpected-character-implies-table-voodoo warning[19,24]:unexpected-end-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<p><table><ol><li>x</li></ol></table></p>
```

## prints {"mode":"minify"}: code

```
<p><table><ol><li>x</ol></table>
```

## prints {"mode":"minify","collapseWhitespace":"smart","mergeStyles":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"removeRedundantAttributes":"all","sortAttributes":true,"sortTokenLists":true,"renderEmbeddedSource":"builtin"}: code

```
<p><table><ol><li>x</ol></table>
```

## prints {"mode":"copy"}: code

```
<p><table><ol><li>x</ol></table>
```
