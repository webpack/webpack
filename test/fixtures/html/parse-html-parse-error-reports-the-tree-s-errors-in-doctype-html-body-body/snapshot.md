## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] close[21,28|23,27] doctype[28,43|38,42|-1,-1|-1,-1] open[43,46|44,45] close[46,50|48,49] text[50,51] close[51,58|53,57] end=58
```

## parses: tree

```
Document[0,58]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,58] name="body" name[16,20] content[21,58] startTag[15,21]
      childNodes[0]: Element[43,50] name="b" name[44,45] content[46,46] startTag[43,46] endTag[46,50]
      childNodes[1]: Text[50,51] value="x"
```

## parses: errors

```
warning[28,43]:unexpected-doctype warning[43,46]:unexpected-start-tag-after-body
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><body><b></b>x</body></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body><b></b>x</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><body></body><!DOCTYPE html><b></b>x</html>
```
