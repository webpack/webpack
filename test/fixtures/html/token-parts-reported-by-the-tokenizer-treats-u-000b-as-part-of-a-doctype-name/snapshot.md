## tokenizes: tokens

```
doctype[0,13|10,12|-1,-1|-1,-1] end=13
```

## parses: tree

```
Document[0,13]
  childNodes[0]: Doctype[0,13] name="a\u000b"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,13]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
"<!DOCTYPE a\u000b>"
```

## prints {"mode":"minify"}: code

```
"<!doctype a\u000b>"
```
