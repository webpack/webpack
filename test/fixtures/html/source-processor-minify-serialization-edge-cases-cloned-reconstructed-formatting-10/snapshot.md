## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] text[11,12] end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,12] name="table" name[1,6] content[7,12] startTag[0,7]
        childNodes: Element[7,12] name="tbody" name[8,10] content[11,12]
          childNodes: Element[7,12] name="tr" name[8,10] content[11,12]
            childNodes: Element[7,12] name="td" name[8,10] content[11,12] startTag[7,11]
              childNodes: Text[11,12] value="x"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,11]:unexpected-cell-in-table-body warning[12,12]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<table><td>x</td></table>
```

## prints {"mode":"minify"}: code

```
<table><td>x</table>
```

## prints {"mode":"copy"}: code

```
<table><td>x
```
