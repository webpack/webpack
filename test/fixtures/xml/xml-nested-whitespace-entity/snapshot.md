## tokenizes: tokens

```
doctype[0,57|10,11|-1,-1|-1,-1|13,55] attr[60,61|63,83|62,63|83,84]" open[57,86|58,59|84,85]/ text[86,87] end=87
```

## parses: tree

```
Document[0,87]
  childNodes[0]: Doctype[0,57] name="r"
  childNodes[1]: Element[57,86] name="r" selfClosing name[58,59] content[86,86] startTag[57,86]
    attributes: Attribute[60,84] name="b" value="😀A&x y" name[60,61] value[63,83]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE r [<!ENTITY e "x&#9;y"><!ENTITY nested "&e;">]><r b="😀&#65;&amp;&nested;"/>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE r [<!ENTITY e "x&#9;y"><!ENTITY nested "&e;">]><r b="😀A&amp;&nested;"/>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE r [<!ENTITY e "x&#9;y"><!ENTITY nested "&e;">]><r b="😀&#65;&amp;&nested;"/>

```
