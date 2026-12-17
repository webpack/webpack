## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,29|22,28] open[29,34|30,33] open[34,42|35,41] close[42,51|44,50] open[51,58|52,57] text[58,59] close[59,67|61,66] close[67,73|69,72] close[73,82|75,81] end=82
```

## parses: tree

```
Document[0,82]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,82] name="body" name[16,20] content[21,82] startTag[15,21]
      childNodes[0]: Element[21,51] name="unit-é" name[22,28] content[29,42] startTag[21,29] endTag[42,51]
        childNodes: Element[29,51] name="svg" svg name[30,33] content[34,51] startTag[29,34]
          childNodes: Element[34,51] name="unit-É" svg name[35,41] content[42,51] startTag[34,42]
      childNodes[1]: Element[51,67] name="title" name[52,57] content[58,59] startTag[51,58] endTag[59,67]
        childNodes: Text[58,59] value="x"
```

## parses: errors

```
warning[42,51]:unexpected-end-tag warning[42,51]:unexpected-end-tag warning[67,73]:unexpected-end-tag warning[73,82]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<!doctype html><body
  ><unit-é><svg><unit-É></unit-É></svg></unit-é
  ><title>x</title></body
>
```

## prints {"mode":"copy"}: code

```
<!doctype html><body><unit-é><svg><unit-É></unit-é><title>x</title></svg></unit-é>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body><unit-é><svg><unit-É></unit-É></svg></unit-é><title>x</title></body>
```
