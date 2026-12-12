## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,31|22,30] end=31
```

## parses: tree

```
Document[0,31]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,31] name="head" name[16,20] content[21,31] startTag[15,21]
      childNodes: Element[21,31] name="noscript" name[22,30] content[31,31] startTag[21,31]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[31,31]:eof-in-head-noscript
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><head><noscript></noscript></head>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><noscript></noscript></head>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><head><noscript>
```
