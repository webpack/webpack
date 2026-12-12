## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,18|16,17] open[18,21|19,20] end=21
```

## parses: tree

```
Document[0,21]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,21] name="a" name[16,17] content[18,21] startTag[15,18]
      childNodes[1]: Element[18,21] name="a" name[19,20] content[21,21] startTag[18,21]
```

## parses: errors

```
warning[18,21]:unexpected-start-tag-implies-end-tag warning[21,21]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><a></a><a></a>
```

## prints {"mode":"minify"}: code

```
<!doctype html><a></a><a></a>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><a><a>
```
