## tokenizes: tokens

```
warning[12,13]:unexpected-null-character doctype[0,16|10,15|-1,-1|-1,-1] open[16,19|17,18] end=19
```

## parses: tree

```
Document[0,19]
  childNodes[0]: Doctype[0,16] name="ht�ml"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[16,19] name="p" name[17,18] content[19,19] startTag[16,19]
```

## parses: errors

```
warning[12,13]:unexpected-null-character warning[0,16]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
"<!DOCTYPE ht\u0000ml><p></p>"
```

## prints {"mode":"minify"}: code

```
"<!doctype ht\u0000ml><p>"
```

## prints {"mode":"copy"}: code

```
"<!DOCTYPE ht\u0000ml><p>"
```
