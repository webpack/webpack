## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[18,19|21,21|20,21|21,22]" warning[23,24]:unexpected-equals-sign-before-attribute-name attr[23,25|-1,-1] open[15,26|16,17] open[26,29|27,28] text[29,30] close[30,34|32,33] text[34,35] end=35
```

## parses: tree

```
Document[0,35]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,26] name="b" name[16,17] content[26,26] startTag[15,26]
        attributes[0]: Attribute[18,22] name="x" name[18,19] value[21,21]
        attributes[1]: Attribute[23,25] name="=y" name[23,25]
      childNodes[1]: Element[26,35] name="p" name[27,28] content[29,35] startTag[26,29]
        childNodes[0]: Element[0,34] name="b"
          attributes[0]: Attribute[-1,-1] name="x"
          attributes[1]: Attribute[-1,-1] name="=y"
          childNodes: Text[29,30] value="a"
        childNodes[1]: Text[34,35] value="b"
```

## parses: errors

```
warning[23,24]:unexpected-equals-sign-before-attribute-name warning[30,34]:adoption-agency-1.3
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
<!doctype html><b x="" =y><p>a</b>b
```
