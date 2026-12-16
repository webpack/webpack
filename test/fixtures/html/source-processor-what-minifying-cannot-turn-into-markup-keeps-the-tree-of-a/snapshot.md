## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[21,22|-1,-1] attr[23,24|25,26] open[15,27|16,20] text[27,28] end=28
```

## parses: tree

```
Document[0,28]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,28] name="math" mathml name[16,20] content[27,28] startTag[15,27]
        attributes: Attribute[21,22] name="a" name[21,22]
        childNodes: Text[27,28] value="x"
```

## parses: errors

```
warning[28,28]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!doctype html><math a a="/">x</math>
```

## prints {"mode":"minify"}: code

```
<!doctype html><math a>x</math>
```

## prints {"mode":"copy"}: code

```
<!doctype html><math a a=/>x
```
