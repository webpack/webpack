## tokenizes: tokens

```
open[0,6|1,5] open[6,13|7,12] open[13,16|14,15] open[16,26|17,25] open[26,32|27,31] text[32,37] end=37
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="nobr" name[1,5] content[6,37] startTag[0,6]
        childNodes[0]: Element[13,16] name="b" name[14,15] content[16,16] startTag[13,16]
        childNodes[1]: Element[0,0] name="b"
          childNodes: Element[26,37] name="nobr" name[27,31] content[32,37] startTag[26,32]
            childNodes: Text[32,37] value="  x  "
        childNodes[2]: Element[6,37] name="table" name[7,12] content[13,37] startTag[6,13]
          childNodes: Element[16,26] name="colgroup" name[17,25] content[26,26] startTag[16,26]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[13,16]:unexpected-start-tag-implies-table-voodoo warning[26,32]:unexpected-start-tag-implies-table-voodoo warning[32,33]:unexpected-character-implies-table-voodoo warning[33,34]:unexpected-character-implies-table-voodoo warning[34,35]:unexpected-character-implies-table-voodoo warning[35,36]:unexpected-character-implies-table-voodoo warning[36,37]:unexpected-character-implies-table-voodoo warning[37,37]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<nobr><table><b><colgroup><nobr>  x  
```

## prints {"mode":"minify","collapseWhitespace":"smart","mergeStyles":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"removeRedundantAttributes":"all","sortAttributes":true,"sortTokenLists":true,"renderEmbeddedSource":"builtin"}: code

```
<nobr><table><b><colgroup><nobr>  x  
```
