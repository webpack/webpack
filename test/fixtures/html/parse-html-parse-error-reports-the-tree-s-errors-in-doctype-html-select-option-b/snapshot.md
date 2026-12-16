## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,23|16,22] open[23,31|24,30] open[31,34|32,33] open[34,38|35,37] end=38
```

## parses: tree

```
Document[0,38]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,38] name="select" name[16,22] content[23,38] startTag[15,23]
        childNodes: Element[23,38] name="option" name[24,30] content[31,38] startTag[23,31]
          childNodes: Element[31,38] name="b" name[32,33] content[34,38] startTag[31,34]
            childNodes: Element[34,38] name="hr" selfClosing name[35,37] content[38,38] startTag[34,38]
```

## parses: errors

```
warning[34,38]:unexpected-start-tag warning[38,38]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!doctype html><select><option><b><hr /></b></option></select>
```

## prints {"mode":"minify"}: code

```
<!doctype html><select><option><b><hr></b></select>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><select><option><b><hr>
```
