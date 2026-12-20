## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] close[27,34|29,33] open[34,40|35,39] open[40,43|41,42] open[43,46|44,45] text[46,47] open[47,50|48,49] text[50,51] close[51,58|53,57] close[58,65|60,64] end=65
```

## parses: tree

```
Document[0,65]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,65] name="html" name[16,20] content[21,58] startTag[15,21] endTag[58,65]
    childNodes[0]: Element[21,27] name="head" name[22,26] content[27,27] startTag[21,27]
    childNodes[1]: Element[34,65] name="body" name[35,39] content[40,65] startTag[34,40]
      childNodes[0]: Element[40,47] name="p" name[41,42] content[43,47] startTag[40,43]
        childNodes: Element[43,47] name="b" name[44,45] content[46,47] startTag[43,46]
          childNodes: Text[46,47] value="a"
      childNodes[1]: Element[47,65] name="p" name[48,49] content[50,65] startTag[47,50]
        childNodes: Element[0,0] name="b"
          childNodes: Text[50,51] value="b"
```

## parses: errors

```
warning[47,50]:unexpected-end-tag warning[51,58]:expected-one-end-tag-but-got-another
```

## prints {"mode":"beautify"}: code

```
<!doctype html><html
  ><head></head
  ><body><p><b>a</b></p><p><b>b</b></p></body></html
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head></head><body><p><b>a</b><p><b>b</b></body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><html><head></head><body><p><b>a<p>b</body></html>
```
