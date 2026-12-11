## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] close[21,28|23,27] close[28,32|30,31] end=32
```

## parses: tree

```
Document[0,32]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,32] name="body" name[16,20] content[21,32] startTag[15,21]
```

## parses: errors

```
warning[28,32]:unexpected-end-tag-after-body warning[28,32]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><body></body>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body></body>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><body></body></x>
```
