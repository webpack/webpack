## tokenizes: tokens

```
open[0,3|1,2] open[3,10|4,9] text[10,11] open[11,15|12,14] text[15,16] open[16,20|17,19] text[20,21] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="p" name[1,2] content[3,21] startTag[0,3]
        childNodes[0]: Element[11,21] name="ol" name[12,14] content[15,21] startTag[11,15]
          childNodes[0]: Text[15,16] value="\n"
          childNodes[1]: Element[16,21] name="li" name[17,19] content[20,21] startTag[16,20]
            childNodes: Text[20,21] value="x"
        childNodes[1]: Element[3,21] name="table" name[4,9] content[10,21] startTag[3,10]
          childNodes: Text[10,11] value="\n"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[11,15]:unexpected-start-tag-implies-table-voodoo warning[15,16]:unexpected-character-implies-table-voodoo warning[16,20]:unexpected-start-tag-implies-table-voodoo warning[20,21]:unexpected-character-implies-table-voodoo warning[21,21]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p><table>
<ol>
<li>x</li></ol></table></p>
```

## prints {"mode":"minify"}: code

```
<p><table>
<ol>
<li>x</ol></table>
```

## prints {"mode":"minify","collapseWhitespace":"smart","mergeStyles":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"removeRedundantAttributes":"all","sortAttributes":true,"sortTokenLists":true,"renderEmbeddedSource":"builtin"}: code

```
<p><table><ol><li>x</ol></table>
```

## prints {"mode":"copy"}: code

```
<p><table>
<ol>
<li>x
```
