## tokenizes: tokens

```
warning[10,11]:unexpected-null-character doctype[0,16|10,15|-1,-1|-1,-1] end=16
```

## parses: tree

```
Document[0,16]
  childNodes[0]: Doctype[0,16] name="�name"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[10,11]:unexpected-null-character warning[0,16]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
"<!DOCTYPE \u0000name>"
```

## prints {"mode":"minify"}: code

```
"<!doctype \u0000name>"
```
