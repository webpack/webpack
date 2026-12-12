## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,18|16,17] open[18,21|19,20] close[21,25|23,24] close[25,29|27,28] end=29
```

## parses: tree

```
Document[0,29]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,25] name="p" name[16,17] content[18,21] startTag[15,18] endTag[21,25]
        childNodes: Element[18,21] name="b" name[19,20] content[21,21] startTag[18,21]
```

## parses: errors

```
warning[21,25]:unexpected-end-tag warning[25,29]:adoption-agency-1.2
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><p><b></b></p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><p><b></b>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><p><b></p></b>
```
