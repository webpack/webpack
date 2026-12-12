## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] close[21,32|23,31] end=32
```

## parses: tree

```
Document[0,32]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,32] name="head" name[16,20] content[21,32] startTag[15,21]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[21,32]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><head></head>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head></head>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><head></template>
```
