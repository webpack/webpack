## tokenizes: tokens

```
doctype[0,54|10,11|-1,-1|-1,-1|13,52] open[54,57|55,56] text[57,60] close[60,64|62,63] end=64
```

## parses: tree

```
Document[0,64]
  childNodes[0]: Doctype[0,54] name="d"
  childNodes[1]: Element[54,64] name="d" name[55,56] content[57,60] startTag[54,57] endTag[60,64]
    childNodes[0]: Text[57,60] value="x&a;"
    childNodes[1]: Element[57,60] name="y" selfClosing
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE d [<!ENTITY a "&b;"><!ENTITY b "x&a;<y/>">]><d>&a;</d>
```

## prints {"xml":true,"mode":"beautify"}: code

```
<!DOCTYPE d [<!ENTITY a "&b;"><!ENTITY b "x&a;<y/>">]><d>&a;</d>
```
