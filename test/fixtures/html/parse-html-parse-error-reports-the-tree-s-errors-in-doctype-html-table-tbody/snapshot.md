## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] open[22,29|23,28] close[29,37|31,36] close[37,44|39,43] end=44
```

## parses: tree

```
Document[0,44]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,44] name="table" name[16,21] content[22,44] startTag[15,22]
        childNodes: Element[22,44] name="tbody" name[23,28] content[29,44] startTag[22,29]
```

## parses: errors

```
warning[29,37]:unexpected-end-tag-in-table-body warning[37,44]:unexpected-end-tag-in-table-body warning[44,44]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><table><tbody></tbody></table>
```

## prints {"mode":"minify"}: code

```
<!doctype html><table><tbody></table>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><table><tbody></thead></body>
```
