## tokenizes: tokens

```
doctype[0,23|10,11|20,21|-1,-1|-1,-1] open[23,27|24,25|25,26]/ end=27
```

## parses: tree

```
Document[0,27]
  childNodes[0]: Doctype[0,23] name="r" publicId[20,21]
  childNodes[1]: Element[23,27] name="r" selfClosing name[24,25] content[27,27] startTag[23,27]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE r PUBLIC 'p'><r/>
```
