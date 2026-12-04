## tokenizes: tokens

```
open[0,3|1,2] open[3,10|4,9] open[10,13|11,12] open[13,20|14,19] text[20,21] open[21,26|22,25] end=26
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,26] name="b" name[1,2] content[3,26] startTag[0,3]
        childNodes[0]: Element[10,13] name="b" name[11,12] content[13,13] startTag[10,13]
        childNodes[1]: Element[3,13] name="table" name[4,9] content[10,13] startTag[3,10]
        childNodes[2]: Element[0,0] name="b"
          childNodes[0]: Text[20,21] value="x"
          childNodes[1]: Element[21,26] name="div" name[22,25] content[26,26] startTag[21,26]
        childNodes[3]: Element[13,26] name="table" name[14,19] content[20,26] startTag[13,20]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,13]:unexpected-start-tag-implies-table-voodoo warning[13,20]:unexpected-start-tag-implies-end-tag warning[20,21]:unexpected-character-implies-table-voodoo warning[21,26]:unexpected-start-tag-implies-table-voodoo warning[26,26]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<b><table><b><table>x<div>
```

## prints {"mode":"beautify"}: code

```
<b><table><b><table>x<div>
```
