## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,31|22,30] close[31,36|33,35] end=36
```

## parses: tree

```
Document[0,36]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,31] name="head" name[16,20] content[21,31] startTag[15,21]
      childNodes: Element[21,31] name="noscript" name[22,30] content[31,31] startTag[21,31]
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[31,36] name="br" selfClosing name[32,35] content[36,31] endTag[31,36]
```

## parses: errors

```
warning[31,36]:unexpected-inhead-noscript-tag warning[31,36]:unexpected-end-tag-treated-as
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><head><noscript></br></noscript></head>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><noscript></br></noscript></head>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><head><noscript></br>
```
