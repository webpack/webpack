## tokenizes: tokens

```
doctype[0,49|10,11|-1,-1|-1,-1|13,47] open[49,52|50,51] text[52,55] close[55,59|57,58] end=59
```

## parses: tree

```
Document[0,59]
  childNodes[0]: Doctype[0,49] name="r"
  childNodes[1]: Element[49,59] name="r" name[50,51] content[52,55] startTag[49,52] endTag[55,59]
    childNodes: Text[52,55] value="&a;"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE r [<!ENTITY a "&b;"><!ENTITY b "&a;">]><r>&a;</r>
```
