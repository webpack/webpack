## tokenizes: tokens

```
doctype[0,33|10,11|-1,-1|-1,-1|13,31] open[33,37|34,35|35,36]/ end=37
```

## parses: tree

```
Document[0,37]
  childNodes[0]: Doctype[0,33] name="d"
  childNodes[1]: Element[33,37] name="d" selfClosing name[34,35] content[37,37] startTag[33,37]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE d [<!ATTLIST d a (x|y]><d/>
```

## prints {"xml":true,"mode":"beautify"}: code

```
<!DOCTYPE d [<!ATTLIST d a (x|y]><d/>
```
