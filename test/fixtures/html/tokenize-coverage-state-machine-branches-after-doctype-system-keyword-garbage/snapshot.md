## tokenizes: tokens

```
warning[21,22]:missing-quote-before-doctype-system-identifier doctype[0,23|10,14|-1,-1|-1,-1]! end=23
```

## parses: tree

```
Document[0,23]
  childNodes[0]: Doctype[0,23] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[21,22]:missing-quote-before-doctype-system-identifier
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html SYSTEMx>
```

## prints {"mode":"minify"}: code

```
<!doctype html SYSTEMx>
```
