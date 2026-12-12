## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] open[22,26|23,25] close[26,34|28,33] close[34,39|36,38] end=39
```

## parses: tree

```
Document[0,39]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,39] name="table" name[16,21] content[22,39] startTag[15,22]
        childNodes: Element[22,39] name="tbody" name[23,25] content[26,39]
          childNodes: Element[22,39] name="tr" name[23,25] content[26,39] startTag[22,26]
```

## parses: errors

```
warning[26,34]:unexpected-end-tag warning[34,39]:unexpected-end-tag-in-table-row warning[39,39]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><table><tr></tr></table>
```

## prints {"mode":"minify"}: code

```
<!doctype html><table><tr></table>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><table><tr></thead></td>
```
