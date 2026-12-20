## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] close[21,28|23,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,28] name="html" name[16,20] content[21,21] startTag[15,21] endTag[21,28]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><html></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><html></html>
```
