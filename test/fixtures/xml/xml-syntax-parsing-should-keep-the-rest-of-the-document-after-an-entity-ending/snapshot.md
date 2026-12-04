## tokenizes: tokens

```
doctype[0,31|10,11|-1,-1|-1,-1|13,29] open[31,34|32,33] text[34,37] open[37,41|38,39|39,40]/ open[41,45|42,43|43,44]/ close[45,49|47,48] end=49
```

## parses: tree

```
Document[0,49]
  childNodes[0]: Doctype[0,31] name="r"
  childNodes[1]: Element[31,49] name="r" name[32,33] content[34,45] startTag[31,34] endTag[45,49]
    childNodes[0]: Element[37,41] name="y" selfClosing name[38,39] content[41,41] startTag[37,41]
    childNodes[1]: Element[41,45] name="z" selfClosing name[42,43] content[45,45] startTag[41,45]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE r [<!ENTITY e "<x">]><r>&e;<y/><z/></r>
```
