## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,31|22,30] doctype[31,46|41,45|-1,-1|-1,-1] open[46,52|47,51] close[52,56|54,55] text[56,57] end=57
```

## parses: tree

```
Document[0,57]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,56] name="head" name[16,20] content[21,56] startTag[15,21]
      childNodes: Element[21,56] name="noscript" name[22,30] content[31,56] startTag[21,31]
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[56,57] value="x"
```

## parses: errors

```
warning[31,46]:unexpected-doctype warning[46,52]:unexpected-start-tag warning[52,56]:unexpected-end-tag warning[56,57]:char-in-head-noscript
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><head><noscript><!DOCTYPE html><head></x>x</noscript></head>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><noscript><!DOCTYPE html><head></x>x</noscript></head>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><head><noscript><!DOCTYPE html><head></x>x
```
