## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] text[27,29] close[29,36|31,35] close[36,43|38,42] end=43
```

## parses: tree

```
Document[0,43]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,43] name="html" name[16,20] content[21,36] startTag[15,21] endTag[36,43]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[21,43] name="body" name[22,26] content[27,43] startTag[21,27]
      childNodes: Text[27,29] value="hi"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><html><body>hi</body></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body>hi</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><html><body>hi</body></html>
```
