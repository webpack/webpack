## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] close[15,22|17,21] open[22,25|23,24] close[25,32|27,31] end=32
```

## parses: tree

```
Document[0,32]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[22,32] name="b" name[23,24] content[25,32] startTag[22,25]
```

## parses: errors

```
warning[22,25]:unexpected-start-tag-after-body warning[25,32]:expected-one-end-tag-but-got-another
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><b></b></body>
```

## prints {"mode":"minify"}: code

```
<!doctype html><b></b></body>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html></body><b></body>
```
