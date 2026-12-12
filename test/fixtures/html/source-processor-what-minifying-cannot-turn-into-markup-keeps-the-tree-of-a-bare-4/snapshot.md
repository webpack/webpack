## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[18,19|21,21|20,21|21,22]" warning[23,24]:unexpected-equals-sign-before-attribute-name attr[23,25|-1,-1] open[15,26|16,17] close[26,30|28,29] open[30,33|31,32] attr[36,37|39,39|38,39|39,40]" warning[41,42]:unexpected-equals-sign-before-attribute-name attr[41,43|-1,-1] open[33,44|34,35] text[44,45] close[45,49|47,48] text[49,50] end=50
```

## parses: tree

```
Document[0,50]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,30] name="b" name[16,17] content[26,26] startTag[15,26] endTag[26,30]
        attributes[0]: Attribute[18,22] name="x" name[18,19] value[21,21]
        attributes[1]: Attribute[23,25] name="=y" name[23,25]
      childNodes[1]: Element[30,50] name="p" name[31,32] content[33,50] startTag[30,33]
        childNodes[0]: Element[33,49] name="b" name[34,35] content[44,45] startTag[33,44] endTag[45,49]
          attributes[0]: Attribute[36,40] name="x" name[36,37] value[39,39]
          attributes[1]: Attribute[41,43] name="=y" name[41,43]
          childNodes: Text[44,45] value="a"
        childNodes[1]: Text[49,50] value="b"
```

## parses: errors

```
warning[23,24]:unexpected-equals-sign-before-attribute-name warning[41,42]:unexpected-equals-sign-before-attribute-name
```

## prints {"mode":"beautify"}: code

```
<!doctype html><b x="" =y></b><p><b x="" =y>a</b>b</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><b x="" =y></b><p><b x="" =y>a</b>b
```

## prints {"mode":"copy"}: code

```
<!doctype html><b x="" =y></b><p><b x="" =y>a</b>b
```
