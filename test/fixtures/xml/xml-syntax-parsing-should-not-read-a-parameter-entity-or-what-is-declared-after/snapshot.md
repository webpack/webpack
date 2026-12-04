## tokenizes: tokens

```
doctype[0,65|10,11|-1,-1|-1,-1|13,63] open[65,68|66,67] text[68,74] close[74,78|76,77] end=78
```

## parses: tree

```
Document[0,78]
  childNodes[0]: Doctype[0,65] name="r"
  childNodes[1]: Element[65,78] name="r" name[66,67] content[68,74] startTag[65,68] endTag[74,78]
    childNodes: Text[68,74] value="A&b;"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE r [<!ENTITY % p "x"><!ENTITY a "A">%p;<!ENTITY b "B">]><r>&a;&b;</r>
```
