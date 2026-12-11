## tokenizes: tokens

```
doctype[0,17|10,14|-1,-1|-1,-1] end=17
```

## parses: tree

```
Document[0,17]
  childNodes[0]: Doctype[0,17] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html  >
```

## prints {"mode":"minify"}: code

```
<!doctype html  >
```
