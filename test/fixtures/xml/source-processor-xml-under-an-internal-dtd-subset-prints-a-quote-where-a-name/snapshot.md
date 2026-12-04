## tokenizes: tokens

```
doctype[0,31|10,11|-1,-1|-1,-1|13,29] open[31,35|32,33|33,34]/ end=35
```

## parses: tree

```
Document[0,35]
  childNodes[0]: Doctype[0,31] name="d"
  childNodes[1]: Element[31,35] name="d" selfClosing name[32,33] content[35,35] startTag[31,35]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE d [<!ATTLIST d "x">]><d/>
```

## prints {"xml":true,"mode":"beautify"}: code

```
<!DOCTYPE d [<!ATTLIST d "x">]><d/>
```
