## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] close[15,22|17,21] open[22,28|23,27] open[28,31|29,30] close[31,38|33,37] end=38
```

## parses: tree

```
Document[0,38]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[22,28] name="form" name[23,27] content[28,28] startTag[22,28]
        childNodes: Element[28,38] name="b" name[29,30] content[31,38] startTag[28,31]
```

## parses: errors

```
warning[15,22]:unexpected-end-tag-before-html warning[31,38]:end-tag-too-early-ignored warning[38,38]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><form><b></b></form>
```

## prints {"mode":"minify"}: code

```
<!doctype html><form><b></b></form>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html></form><form><b></form>
```
