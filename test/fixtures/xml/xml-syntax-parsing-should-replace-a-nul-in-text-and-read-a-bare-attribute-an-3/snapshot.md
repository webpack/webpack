## tokenizes: tokens

```
doctype[0,35|10,11|-1,-1|-1,-1|13,33] open[35,38|36,37] text[38,41] close[41,45|43,44] end=45
```

## parses: tree

```
Document[0,45]
  childNodes[0]: Doctype[0,35] name="r"
  childNodes[1]: Element[35,45] name="r" name[36,37] content[38,41] startTag[35,38] endTag[41,45]
    childNodes: Element[38,41] name="x" selfClosing
      attributes: Attribute[-1,-1] name="a"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE r [<!ENTITY e "<x a/>">]><r>&e;</r>
```
