## tokenizes: tokens

```
doctype[0,71|10,11|-1,-1|-1,-1|13,69] open[71,74|72,73] text[74,77] close[77,81|79,80] end=81
```

## parses: tree

```
Document[0,81]
  childNodes[0]: Doctype[0,71] name="d"
  childNodes[1]: Element[71,81] name="d" name[72,73] content[74,77] startTag[71,74] endTag[77,81]
    childNodes: Text[74,77] value="1"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE d [<!ENTITY e "1"><!ENTITY e "2"><!NOTATION n SYSTEM 'a>b'>]><d>1</d>
```

## prints {"xml":true,"mode":"beautify"}: code

```
<!DOCTYPE d [<!ENTITY e "1"><!ENTITY e "2"><!NOTATION n SYSTEM 'a>b'>]><d>&e;</d>
```
