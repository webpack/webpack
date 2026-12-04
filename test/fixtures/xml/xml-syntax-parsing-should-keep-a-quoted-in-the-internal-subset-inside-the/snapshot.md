## tokenizes: tokens

```
doctype[0,54|10,11|-1,-1|-1,-1|13,52] open[54,57|55,56] text[57,62] close[62,66|64,65] end=66
```

## parses: tree

```
Document[0,66]
  childNodes[0]: Doctype[0,54] name="r"
  childNodes[1]: Element[54,66] name="r" name[55,56] content[57,62] startTag[54,57] endTag[62,66]
    childNodes: Text[57,62] value="a>b"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE r [<!ENTITY gt2 "a>b"><!-- ]> --><?pi ]>?>]><r>&gt2;</r>
```
