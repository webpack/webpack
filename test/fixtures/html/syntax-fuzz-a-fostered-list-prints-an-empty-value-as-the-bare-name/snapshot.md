## tokenizes: tokens

```
open[0,7|1,6] attr[14,15|-1,-1] open[7,16|8,13] open[16,20|17,19] open[20,24|21,23] open[24,28|25,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[16,28] name="li" name[17,19] content[20,28] startTag[16,20]
        childNodes: Element[20,28] name="ul" name[21,23] content[24,28] startTag[20,24]
          childNodes: Element[24,28] name="li" name[25,27] content[28,28] startTag[24,28]
      childNodes[1]: Element[0,28] name="table" name[1,6] content[7,28] startTag[0,7]
        childNodes: Element[7,28] name="tfoot" name[8,13] content[16,28] startTag[7,16]
          attributes: Attribute[14,15] name="a" name[14,15]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[16,20]:unexpected-start-tag-implies-table-voodoo warning[20,24]:unexpected-start-tag-implies-table-voodoo warning[24,28]:unexpected-start-tag-implies-table-voodoo warning[28,28]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<table><tfoot a><li><ul><li>
```
