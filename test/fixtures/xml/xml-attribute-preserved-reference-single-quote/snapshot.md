## tokenizes: tokens

```
doctype[0,35|10,11|-1,-1|-1,-1|13,33] attr[38,39|41,49|40,41|49,50]' open[35,52|36,37|50,51]/ text[52,53] end=53
```

## parses: tree

```
Document[0,53]
  childNodes[0]: Doctype[0,35] name="r"
  childNodes[1]: Element[35,52] name="r" selfClosing name[36,37] content[52,52] startTag[35,52]
    attributes: Attribute[38,50] name="a" value="x y'" name[38,39] value[41,49]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE r [<!ENTITY e "x&#9;y">]><r a='&e;&#39;'/>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE r [<!ENTITY e "x&#9;y">]><r a='&e;&apos;'/>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE r [<!ENTITY e "x&#9;y">]><r a='&e;&#39;'/>

```
