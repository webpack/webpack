## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] warning[23,24]:missing-attribute-value attr[19,22|23,23] open[15,24|16,18] open[24,27|25,26] close[27,31|29,30] end=31
```

## parses: tree

```
Document[0,31]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,24] name="br" selfClosing name[16,18] content[24,24] startTag[15,24]
        attributes: Attribute[19,23] name="foo" name[19,22] value[23,23]
      childNodes[1]: Element[24,31] name="p" name[25,26] content[27,31] startTag[24,27]
```

## parses: errors

```
warning[23,24]:missing-attribute-value warning[27,31]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><br foo=><p></p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><br foo><p>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><br foo=><p></x>
```
