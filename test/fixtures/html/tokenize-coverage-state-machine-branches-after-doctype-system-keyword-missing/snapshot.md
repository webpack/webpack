## tokenizes: tokens

```
warning[21,22]:missing-whitespace-after-doctype-system-keyword doctype[0,25|10,14|-1,-1|22,23] end=25
```

## parses: tree

```
Document[0,25]
  childNodes[0]: Doctype[0,25] name="html" systemId[22,23]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[21,22]:missing-whitespace-after-doctype-system-keyword warning[0,25]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html SYSTEM"s">
```

## prints {"mode":"minify"}: code

```
<!doctype html SYSTEM"s">
```
