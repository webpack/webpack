## tokenizes: tokens

```
open[0,4|1,3] open[4,11|5,10] open[11,18|12,17] open[18,22|19,21] open[22,26|23,25] open[26,33|27,32] text[33,34] close[34,39|36,38] text[39,41] open[41,45|42,44] end=45
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,45] name="rb" name[1,3] content[4,45] startTag[0,4]
        childNodes[0]: Element[18,22] name="rb" name[19,21] content[22,22] startTag[18,22]
        childNodes[1]: Element[4,45] name="table" name[5,10] content[11,45] startTag[4,11]
          childNodes: Element[11,45] name="tbody" name[12,17] content[18,45] startTag[11,18]
            childNodes: Element[22,45] name="tr" name[23,25] content[26,45]
              childNodes: Element[22,45] name="th" name[23,25] content[26,45] startTag[22,26]
                childNodes[0]: Text[39,41] value="x\n"
                childNodes[1]: Element[41,45] name="li" name[42,44] content[45,45] startTag[41,45]
                childNodes[2]: Element[26,45] name="table" name[27,32] content[33,45] startTag[26,33]
                  childNodes: Text[33,34] value=" "
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[0,4]:unexpected-start-tag warning[18,22]:unexpected-start-tag-implies-table-voodoo warning[18,22]:unexpected-start-tag warning[22,26]:unexpected-cell-in-table-body warning[34,39]:unexpected-end-tag-implies-table-voodoo warning[34,39]:unexpected-end-tag warning[39,40]:unexpected-character-implies-table-voodoo warning[40,41]:unexpected-character-implies-table-voodoo warning[41,45]:unexpected-start-tag-implies-table-voodoo warning[45,45]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<rb><table><tbody><rb><th><table> </h2>x
<li>
```

## prints {"mode":"beautify"}: code

```
<rb><table><tbody><rb><th><table> </h2>x
<li>
```
