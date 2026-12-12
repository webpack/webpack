## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] close[11,19|13,18] text[19,20] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[19,20] value="A"
      childNodes[1]: Element[0,20] name="table" name[1,6] content[7,20] startTag[0,7]
        childNodes: Element[7,19] name="tbody" name[8,10] content[11,11] endTag[11,19]
          childNodes: Element[7,19] name="tr" name[8,10] content[11,19]
            childNodes: Element[7,19] name="td" name[8,10] content[11,19] startTag[7,11]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,11]:unexpected-cell-in-table-body warning[19,20]:unexpected-character-implies-table-voodoo warning[20,20]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
A<table><td></td></table>
```

## prints {"mode":"minify"}: code

```
A<table><td></table>
```

## prints {"mode":"copy"}: code

```
<table><td></tbody>A
```
