## tokenizes: tokens

```
doctype[0,35|10,11|-1,-1|-1,-1|13,33] attr[38,39|41,67|40,41|67,68]" open[35,70|36,37|68,69]/ text[70,71] end=71
```

## parses: tree

```
Document[0,71]
  childNodes[0]: Doctype[0,35] name="r"
  childNodes[1]: Element[35,70] name="r" selfClosing name[36,37] content[70,70] startTag[35,70]
    attributes: Attribute[38,68] name="b" value="x yA&missing;" name[38,39] value[41,67]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE r [<!ENTITY e "x&#9;y">]><r b="&e;&#x0000000041;&missing;"/>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE r [<!ENTITY e "x&#9;y">]><r b="x yA&amp;missing;"/>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE r [<!ENTITY e "x&#9;y">]><r b="&e;&#x0000000041;&missing;"/>

```
