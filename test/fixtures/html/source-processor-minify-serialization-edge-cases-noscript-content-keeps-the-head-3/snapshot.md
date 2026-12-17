## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,31|22,30] warning[35,36]:abrupt-closing-of-empty-comment comment[31,36|35,35|31,35]<!-- text[36,40] comment[40,48|44,45|40,44]<!-- close[48,59|50,58] text[59,60] open[60,67|61,66] text[67,68] close[68,76|70,75] close[76,83|78,82] open[83,86|84,85] text[86,87] end=87
```

## parses: tree

```
Document[0,87]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,36] name="head" name[16,20] content[21,36] startTag[15,21]
      childNodes: Element[21,36] name="noscript" name[22,30] content[31,36] startTag[21,31]
        childNodes: Comment[31,36]
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[36,40] value="PASS"
      childNodes[1]: Comment[40,48] value=" "
      childNodes[2]: Text[59,60] value=" "
      childNodes[3]: Element[60,76] name="title" name[61,66] content[67,68] startTag[60,67] endTag[68,76]
        childNodes: Text[67,68] value="t"
      childNodes[4]: Element[83,87] name="p" name[84,85] content[86,87] startTag[83,86]
        childNodes: Text[86,87] value="x"
```

## parses: errors

```
warning[35,36]:abrupt-closing-of-empty-comment warning[36,40]:char-in-head-noscript warning[48,59]:unexpected-end-tag warning[76,83]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><noscript><!-->PASS<!-- --></noscript> <title>t</title></head
><p>x</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><noscript><!-->PASS<!-- --></noscript> <title>t</title></head><p>x
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><noscript><!-->PASS<!-- --></noscript> <title>t</title></head><p>x
```
