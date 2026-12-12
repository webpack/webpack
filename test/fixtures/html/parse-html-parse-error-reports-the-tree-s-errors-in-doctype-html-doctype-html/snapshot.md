## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] doctype[15,30|25,29|-1,-1|-1,-1] end=30
```

## parses: tree

```
Document[0,30]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[15,30]:unexpected-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html>
```

## prints {"mode":"minify"}: code

```
<!doctype html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><!DOCTYPE html>
```
