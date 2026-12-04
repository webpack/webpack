## tokenizes: tokens

```
doctype[0,44|10,11|-1,-1|-1,-1|13,42] attr[47,48|50,51|49,50|51,52]" open[44,54|45,46|52,53]/ end=54
```

## parses: tree

```
Document[0,54]
  childNodes[0]: Doctype[0,44] name="d"
  childNodes[1]: Element[44,54] name="d" selfClosing name[45,46] content[54,54] startTag[44,54]
    attributes: Attribute[47,52] name="a" value="1" name[47,48] value[50,51]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE d [<!ATTLIST d a NMTOKENS " 1 ">]><d a="1"/>
```

## prints {"xml":true,"mode":"beautify"}: code

```
<!DOCTYPE d [<!ATTLIST d a NMTOKENS " 1 ">]><d a="1"/>
```
