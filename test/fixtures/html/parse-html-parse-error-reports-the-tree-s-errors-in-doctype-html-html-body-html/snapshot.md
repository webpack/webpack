## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] close[27,34|29,33] text[34,35] end=35
```

## parses: tree

```
Document[0,35]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,35] name="html" name[16,20] content[21,35] startTag[15,21]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[21,35] name="body" name[22,26] content[27,35] startTag[21,27]
      childNodes: Text[34,35] value="x"
```

## parses: errors

```
warning[34,35]:expected-eof-but-got-char
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><html><body>x</body></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body>x</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><html><body></html>x
```
