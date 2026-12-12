## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] open[22,28|23,27] open[28,34|29,33] end=34
```

## parses: tree

```
Document[0,34]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,34] name="table" name[16,21] content[22,34] startTag[15,22]
        childNodes: Element[22,28] name="form" name[23,27] content[28,28] startTag[22,28]
```

## parses: errors

```
warning[22,28]:unexpected-form-in-table warning[28,34]:unexpected-form-in-table warning[34,34]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!doctype html><table><form></form></table>
```

## prints {"mode":"copy"}: code

```
<!doctype html><table><form><form>
```
