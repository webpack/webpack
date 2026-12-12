## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,34|28,33] text[34,48] end=48
```

## parses: tree

```
Document[0,48]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,48] name="html" name[16,20] content[21,48] startTag[15,21]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[21,48] name="body" name[22,26] content[27,48] startTag[21,27]
      childNodes: Element[27,48] name="style" name[28,33] content[34,48] startTag[27,34]
        childNodes: Text[34,48] value=".a{--x:lab(50%"
```

## parses: errors

```
warning[48,48]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!doctype html><html><body><style>.a{--x:lab(50%</style></body></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body><style>.a{--x:lab(50%</style></body>
```

## prints {"mode":"copy"}: code

```
<!doctype html><html><body><style>.a{--x:lab(50%
```
