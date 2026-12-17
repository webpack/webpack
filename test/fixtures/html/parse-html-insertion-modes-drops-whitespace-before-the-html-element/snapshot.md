## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,22] name="html" name[17,21] content[22,22] startTag[16,22]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html> <html></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html> <html>
```
