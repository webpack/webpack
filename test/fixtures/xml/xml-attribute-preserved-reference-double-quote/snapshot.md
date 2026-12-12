## tokenizes: tokens

```
doctype[0,35|10,11|-1,-1|-1,-1|13,33] attr[38,39|41,57|40,41|57,58]" open[35,60|36,37|58,59]/ text[60,61] end=61
```

## parses: tree

```
Document[0,61]
  childNodes[0]: Doctype[0,35] name="r"
  childNodes[1]: Element[35,60] name="r" selfClosing name[36,37] content[60,60] startTag[35,60]
    attributes: Attribute[38,58] name="a" value="x y\"" name[38,39] value[41,57]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE r [<!ENTITY e "x&#9;y">]><r a="&e;&#0000000034;"/>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE r [<!ENTITY e "x&#9;y">]><r a="&e;&quot;"/>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE r [<!ENTITY e "x&#9;y">]><r a="&e;&#0000000034;"/>

```
