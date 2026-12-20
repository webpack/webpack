## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[21,22|23,24] open[15,25|16,20] open[25,31|26,30] close[31,38|33,37] attr[44,45|46,47] open[38,48|39,43] end=48
```

## parses: tree

```
Document[0,48]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,48] name="html" name[16,20] content[25,48] startTag[15,25]
    attributes[0]: Attribute[21,24] name="a" value="b" name[21,22] value[23,24]
    attributes[1]: Attribute[44,47] name="c" value="d" name[44,45] value[46,47]
    childNodes[0]: Element[25,31] name="head" name[26,30] content[31,31] startTag[25,31]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[38,48]:non-html-root
```

## prints {"mode":"beautify"}: code

```
<!doctype html><html a="b" c="d"><head></head></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><html a=b c=d><head></head></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html><html a=b><head></head><html c=d>
```
