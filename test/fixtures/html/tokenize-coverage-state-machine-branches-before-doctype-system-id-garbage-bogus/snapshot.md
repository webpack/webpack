## tokenizes: tokens

```
warning[22,23]:missing-quote-before-doctype-system-identifier doctype[0,24|10,14|-1,-1|-1,-1]! end=24
```

## parses: tree

```
Document[0,24]
  childNodes[0]: Doctype[0,24] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[22,23]:missing-quote-before-doctype-system-identifier
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html SYSTEM x>
```

## prints {"mode":"minify"}: code

```
<!doctype html SYSTEM x>
```
