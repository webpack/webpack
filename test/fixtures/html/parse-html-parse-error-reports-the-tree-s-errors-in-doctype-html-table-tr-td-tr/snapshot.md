## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] open[22,26|23,25] open[26,30|27,29] close[30,35|32,34] open[35,39|36,38] open[39,42|40,41] close[42,47|44,46] end=47
```

## parses: tree

```
Document[0,47]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,47] name="table" name[16,21] content[22,47] startTag[15,22]
        childNodes: Element[22,47] name="tbody" name[23,25] content[26,47]
          childNodes[0]: Element[22,35] name="tr" name[23,25] content[26,30] startTag[22,26] endTag[30,35]
            childNodes: Element[26,35] name="td" name[27,29] content[30,35] startTag[26,30]
          childNodes[1]: Element[35,47] name="tr" name[36,38] content[39,42] endTag[42,47]
            childNodes: Element[35,47] name="td" name[36,38] content[39,47] startTag[35,39]
              childNodes: Element[39,42] name="b" name[40,41] content[42,42] startTag[39,42]
```

## parses: errors

```
warning[35,39]:unexpected-cell-in-table-body warning[42,47]:unexpected-cell-end-tag warning[47,47]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><table><tr><td></td></tr><td><b></b></td></table>
```

## prints {"mode":"minify"}: code

```
<!doctype html><table><tr><td></tr><td><b></b></table>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><table><tr><td></tr><td><b></tr>
```
