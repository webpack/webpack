## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] warning[24,25]:unexpected-character-in-unquoted-attribute-value attr[18,23|24,33] open[15,34|16,17] text[34,35] close[35,39|37,38] end=39
```

## parses: tree

```
Document[0,39]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,39] name="a" name[16,17] content[34,35] startTag[15,34] endTag[35,39]
        attributes: Attribute[18,33] name="title" value="<%x<%y" name[18,23] value[24,33]
        childNodes: Text[34,35] value="z"
```

## parses: errors

```
warning[24,25]:unexpected-character-in-unquoted-attribute-value
```

## prints {"mode":"beautify"}: code

```
<!doctype html><a title=<%x&lt;%y>z</a>
```
