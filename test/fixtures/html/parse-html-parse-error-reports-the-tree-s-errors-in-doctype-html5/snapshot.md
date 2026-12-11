## tokenizes: tokens

```
doctype[0,16|10,15|-1,-1|-1,-1] end=16
```

## parses: tree

```
Document[0,16]
  childNodes[0]: Doctype[0,16] name="html5"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,16]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html5>
```

## prints {"mode":"minify"}: code

```
<!doctype html5>
```
