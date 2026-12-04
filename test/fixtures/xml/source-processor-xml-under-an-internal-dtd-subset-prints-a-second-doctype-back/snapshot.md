## tokenizes: tokens

```
doctype[0,30|10,11|-1,-1|-1,-1|13,28] doctype[30,60|40,41|-1,-1|-1,-1|43,58] open[60,63|61,62] text[63,66] close[66,70|68,69] end=70
```

## parses: tree

```
Document[0,70]
  childNodes[0]: Doctype[0,30] name="d"
  childNodes[1]: Doctype[30,60] name="x"
  childNodes[2]: Element[60,70] name="d" name[61,62] content[63,66] startTag[60,63] endTag[66,70]
    childNodes: Text[63,66] value="1"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE d [<!ENTITY e "1">]><!DOCTYPE x [<!ENTITY e "2">]><d>1</d>
```

## prints {"xml":true,"mode":"beautify"}: code

```
<!DOCTYPE d [<!ENTITY e "1">]><!DOCTYPE x [<!ENTITY e "2">]><d>&e;</d>
```
