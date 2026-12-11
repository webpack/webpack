## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] doctype[21,36|31,35|-1,-1|-1,-1] open[36,42|37,41] open[42,48|43,47] open[48,58|49,57] end=58
```

## parses: tree

```
Document[0,58]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,58] name="body" name[16,20] content[21,58] startTag[15,21]
```

## parses: errors

```
warning[21,36]:unexpected-doctype warning[36,42]:non-html-root warning[42,48]:unexpected-start-tag warning[48,58]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><body></body>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body></body>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><body><!DOCTYPE html><html><body><frameset>
```
