## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,18|16,17] open[18,25|19,24] close[25,29|27,28] end=29
```

## parses: tree

```
Document[0,29]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,29] name="b" name[16,17] content[18,25] startTag[15,18] endTag[25,29]
        childNodes: Element[18,29] name="table" name[19,24] content[25,29] startTag[18,25]
```

## parses: errors

```
warning[25,29]:unexpected-end-tag-implies-table-voodoo warning[25,29]:adoption-agency-4.4 warning[29,29]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><b><table></table></b>
```

## prints {"mode":"minify"}: code

```
<!doctype html><b><table></table></b>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><b><table></b>
```
