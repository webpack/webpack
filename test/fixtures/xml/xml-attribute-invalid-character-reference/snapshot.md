## tokenizes: tokens

```
doctype[0,35|10,11|-1,-1|-1,-1|13,33] attr[38,39|41,62|40,41|62,63]" open[35,65|36,37|63,64]/ text[65,66] end=66
```

## parses: tree

```
Document[0,66]
  childNodes[0]: Doctype[0,35] name="r"
  childNodes[1]: Element[35,65] name="r" selfClosing name[36,37] content[65,65] startTag[35,65]
    attributes: Attribute[38,63] name="b" value="x yA�" name[38,39] value[41,62]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE r [<!ENTITY e "x&#9;y">]><r b="&e;&#x0000000041;&#0;"/>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE r [<!ENTITY e "x&#9;y">]><r b="x yA�"/>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE r [<!ENTITY e "x&#9;y">]><r b="&e;&#x0000000041;&#0;"/>

```
