## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] open[22,29|23,28] open[29,33|30,32] close[33,41|35,40] close[41,48|43,47] end=48
```

## parses: tree

```
Document[0,48]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,48] name="table" name[16,21] content[22,48] startTag[15,22]
        childNodes: Element[22,48] name="tbody" name[23,28] content[29,48] startTag[22,29]
          childNodes: Element[29,48] name="tr" name[30,32] content[33,48]
            childNodes: Element[29,48] name="td" name[30,32] content[33,48] startTag[29,33]
```

## parses: errors

```
warning[29,33]:unexpected-cell-in-table-body warning[33,41]:unexpected-end-tag warning[41,48]:unexpected-end-tag warning[48,48]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><table><tbody><td></td></tbody></table>
```

## prints {"mode":"minify"}: code

```
<!doctype html><table><td></table>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><table><tbody><td></thead></body>
```
