## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] end=15
```

## parses: tree

```
Document[0,15]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE HTML>
```

## prints {"mode":"minify"}: code

```
<!doctype html>
```
