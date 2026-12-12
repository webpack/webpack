## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] close[21,28|23,27] doctype[28,43|38,42|-1,-1|-1,-1] open[43,50|44,49] close[50,58|52,57] open[58,64|59,63] close[64,68|66,67] end=68
```

## parses: tree

```
Document[0,68]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,21] name="head" name[16,20] content[21,21] startTag[15,21]
      childNodes: Element[43,58] name="title" name[44,49] content[50,50] startTag[43,50] endTag[50,58]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[28,43]:unexpected-doctype warning[43,50]:unexpected-start-tag-out-of-my-head warning[58,64]:unexpected-start-tag warning[64,68]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><head><title></title></head>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><title></title></head>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><head></head><!DOCTYPE html><title></title><head></x>
```
