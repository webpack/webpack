## tokenizes: tokens

```
warning[12,13]:invalid-character-sequence-after-doctype-name warning[17,18]:unexpected-null-character doctype[0,26|10,11|-1,-1|-1,-1]! end=26
```

## parses: tree

```
Document[0,26]
  childNodes[0]: Doctype[0,26] name="x"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[12,13]:invalid-character-sequence-after-doctype-name warning[17,18]:unexpected-null-character warning[0,26]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
"<!DOCTYPE x bogus\u0000content>"
```

## prints {"mode":"minify"}: code

```
"<!doctype x bogus\u0000content>"
```
