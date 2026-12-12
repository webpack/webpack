## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,24|22,23] open[24,28|25,27] open[28,34|29,33] open[34,38|35,37] end=38
```

## parses: tree

```
Document[0,38]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,38] name="ruby" name[16,20] content[21,38] startTag[15,21]
        childNodes: Element[21,38] name="b" name[22,23] content[24,38] startTag[21,24]
          childNodes: Element[24,38] name="rb" name[25,27] content[28,38] startTag[24,28]
            childNodes: Element[28,38] name="span" name[29,33] content[34,38] startTag[28,34]
              childNodes: Element[34,38] name="rt" name[35,37] content[38,38] startTag[34,38]
```

## parses: errors

```
warning[24,28]:unexpected-start-tag warning[34,38]:unexpected-start-tag warning[38,38]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><ruby><b><rb><span><rt></rt></span></rb></b></ruby>
```

## prints {"mode":"minify"}: code

```
<!doctype html><ruby><b><rb><span><rt></span></rb></b></ruby>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><ruby><b><rb><span><rt>
```
