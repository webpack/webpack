## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,19|16,18] open[19,23|20,22] end=23
```

## parses: tree

```
Document[0,23]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,19] name="h1" name[16,18] content[19,19] startTag[15,19]
      childNodes[1]: Element[19,23] name="h2" name[20,22] content[23,23] startTag[19,23]
```

## parses: errors

```
warning[19,23]:unexpected-start-tag warning[23,23]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><h1></h1><h2></h2>
```

## prints {"mode":"minify"}: code

```
<!doctype html><h1></h1><h2></h2>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><h1><h2>
```
