## tokenizes: tokens

```
open[0,7|1,6] open[7,14|8,13] close[14,21|16,20] close[21,31|23,30] close[31,37|33,36] close[37,48|39,47] close[48,55|50,54] close[55,60|57,59] close[60,65|62,64] close[65,70|67,69] end=70
```

## parses: tree

```
Document[0,70]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,70] name="table" name[1,6] content[7,70] startTag[0,7]
        childNodes: Element[7,70] name="tbody" name[8,13] content[14,70] startTag[7,14]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[14,21]:unexpected-end-tag-in-table-body warning[21,31]:unexpected-end-tag-in-table-body warning[31,37]:unexpected-end-tag-in-table-body warning[37,48]:unexpected-end-tag-in-table-body warning[48,55]:unexpected-end-tag-in-table-body warning[55,60]:unexpected-end-tag-in-table-body warning[60,65]:unexpected-end-tag-in-table-body warning[65,70]:unexpected-end-tag-in-table-body warning[70,70]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<table><tbody></tbody></table>
```

## prints {"mode":"minify"}: code

```
<table><tbody></table>
```

## prints {"mode":"copy"}: code

```
<table><tbody></body></caption></col></colgroup></html></td></th></tr>
```
