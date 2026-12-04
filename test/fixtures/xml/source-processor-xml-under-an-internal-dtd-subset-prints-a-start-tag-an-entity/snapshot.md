## tokenizes: tokens

```
doctype[0,32|10,11|-1,-1|-1,-1|13,30] open[32,35|33,34] text[35,38] close[38,42|40,41] end=42
```

## parses: tree

```
Document[0,42]
  childNodes[0]: Doctype[0,32] name="d"
  childNodes[1]: Element[32,42] name="d" name[33,34] content[35,38] startTag[32,35] endTag[38,42]
    childNodes: Element[35,38] name="b"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE d [<!ENTITY e "<b>">]><d>&e;</d>
```

## prints {"xml":true,"mode":"beautify"}: code

```
<!DOCTYPE d [<!ENTITY e "<b>">]><d>&e;</d>
```
