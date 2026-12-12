## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,18|16,17] close[18,22|20,21] close[22,28|24,27] open[28,34|29,33] open[34,39|35,38] close[39,46|41,45] end=46
```

## parses: tree

```
Document[0,46]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,46] name="b" name[16,17] content[18,46] startTag[15,18]
        childNodes: Element[28,46] name="span" name[29,33] content[34,39] startTag[28,34] endTag[39,46]
          childNodes: Element[34,46] name="div" name[35,38] content[39,46] startTag[34,39]
```

## parses: errors

```
warning[18,22]:unexpected-end-tag warning[22,28]:unexpected-end-tag warning[39,46]:unexpected-end-tag warning[46,46]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><b><span><div></div></span></b>
```

## prints {"mode":"minify"}: code

```
<!doctype html><b><span><div></div></span></b>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><b></i></div><span><div></span>
```
