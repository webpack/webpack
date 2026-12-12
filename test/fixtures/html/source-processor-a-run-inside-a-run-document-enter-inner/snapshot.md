## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] text[11,12] close[12,20|14,19] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="table" name[1,6] content[7,12] startTag[0,7] endTag[12,20]
        childNodes: Element[7,20] name="tbody" name[8,10] content[11,20]
          childNodes: Element[7,20] name="tr" name[8,10] content[11,20]
            childNodes: Element[7,20] name="td" name[8,10] content[11,20] startTag[7,11]
              childNodes: Text[11,12] value="n"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,11]:unexpected-cell-in-table-body
```

## prints {"mode":"beautify"}: code

```
<table><td>n</td></table>
```

## prints {"mode":"minify"}: code

```
<table><td>n</table>
```

## prints {"mode":"copy"}: code

```
<table><td>n</table>
```
