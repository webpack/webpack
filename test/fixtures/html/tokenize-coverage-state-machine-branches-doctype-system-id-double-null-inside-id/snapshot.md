## tokenizes: tokens

```
warning[24,25]:unexpected-null-character doctype[0,28|10,14|-1,-1|23,26] end=28
```

## parses: tree

```
Document[0,28]
  childNodes[0]: Doctype[0,28] name="html" systemId[23,26]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[24,25]:unexpected-null-character warning[0,28]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
"<!DOCTYPE html SYSTEM \"a\u0000b\">"
```

## prints {"mode":"minify"}: code

```
"<!doctype html SYSTEM \"a\u0000b\">"
```
