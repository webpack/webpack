## tokenizes: tokens

```
doctype[0,56|10,11|-1,-1|-1,-1|13,54] open[56,60|57,58|58,59]/ end=60
```

## parses: tree

```
Document[0,60]
  childNodes[0]: Doctype[0,56] name="r"
  childNodes[1]: Element[56,60] name="r" selfClosing name[57,58] content[60,60] startTag[56,60]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE r [<!ENTITY lt2 "two"><!ENTITY amp "shadow">]><r/>
```
