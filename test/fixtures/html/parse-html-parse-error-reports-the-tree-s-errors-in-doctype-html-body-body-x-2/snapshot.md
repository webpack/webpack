## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] close[21,28|23,27] text[28,29] end=29
```

## parses: tree

```
Document[0,29]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,29] name="body" name[16,20] content[21,29] startTag[15,21]
      childNodes: Text[28,29] value="x"
```

## parses: errors

```
warning[28,29]:unexpected-char-after-body
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><body>x</body>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body>x</body>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><body></body>x
```
