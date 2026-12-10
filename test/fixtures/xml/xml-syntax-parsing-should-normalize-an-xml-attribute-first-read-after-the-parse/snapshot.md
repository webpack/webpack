## tokenizes: tokens

```
doctype[0,32|10,11|-1,-1|-1,-1|13,30] attr[35,36|38,44|37,38|44,45]" attr[46,47|49,58|48,49|58,59]" attr[60,61|63,66|62,63|66,67]" open[32,68|33,34] attr[71,72|74,77|73,74|77,78]" attr[79,80|82,87|81,82|87,88]" open[68,90|69,70|88,89]/ close[90,94|92,93] end=94
```

## parses: tree

```
Document[0,94]
  childNodes[0]: Doctype[0,32] name="r"
  childNodes[1]: Element[32,94] name="r" name[33,34] content[68,90] startTag[32,68] endTag[90,94]
    attributes[0]: Attribute[35,45] name="a" value="1 2 3" name[35,36] value[38,44]
    attributes[1]: Attribute[46,59] name="b" value="x yA" name[46,47] value[49,58]
    attributes[2]: Attribute[60,67] name="c" value="4 5" name[60,61] value[63,66]
    childNodes: Element[68,90] name="s" selfClosing name[69,70] content[90,90] startTag[68,90]
      attributes[0]: Attribute[71,78] name="d" value="6 7" name[71,72] value[74,77]
      attributes[1]: Attribute[79,88] name="e" value="&" name[79,80] value[82,87]
```

## prints {"mode":"beautify"}: code

```
"<!DOCTYPE r [<!ENTITY e \"x\ty\">]><r a=\"1\t2\r\n3\" b=\"&e;&#x41;\" c=\"4\n5\"><s d=\"6\r7\" e=\"&amp;\"/></r>"
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE r [<!ENTITY e "x	y">]><r a="1 2 3" b="&e;A" c="4 5"><s d="6 7" e="&amp;"/></r>
```
