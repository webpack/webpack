## tokenizes: tokens

```
doctype[0,400036|10,14|-1,-1|-1,-1|16,400034] attr[400042,400047|400049,400056|400048,400049|400056,400057]" open[400036,400059|400037,400041|400057,400058]/ end=400059
```

## parses: tree

```
length 400300, sha256 8c8ec38c663d11b2
Document[0,400059]
  childNodes[0]: Doctype[0,400036] name="root"
  childNodes[1]: Element[400036,400059] name="root" selfClosing name[400037,400041] content[400059,400059] startTag[400036,400059]
   
…
xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" name[400042,400047] value[400049,400056]
```

## prints {"xml":true,"mode":"minify"}: code

```
length 400059, sha256 8e2db08ac1d6f112
<!DOCTYPE root [<!ENTITY value "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
…
xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx">]><root value="&value;"/>
```
