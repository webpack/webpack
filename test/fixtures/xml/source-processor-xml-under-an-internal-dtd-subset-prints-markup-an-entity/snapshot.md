## tokenizes: tokens

```
doctype[0,81|10,11|-1,-1|-1,-1|13,79] open[81,84|82,83] text[84,103] close[103,107|105,106] end=107
```

## parses: tree

```
Document[0,107]
  childNodes[0]: Doctype[0,81] name="d"
  childNodes[1]: Element[81,107] name="d" name[82,83] content[84,103] startTag[81,84] endTag[103,107]
    childNodes[0]: Text[84,85] value="a"
    childNodes[1]: Element[85,88] name="b"
      attributes: Attribute[-1,-1] name="x" value="1"
      childNodes: Text[85,88] value="t"
    childNodes[2]: Element[85,88] name="i" selfClosing
    childNodes[3]: Text[88,103] value="btxt&nope;&"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE d [<!ENTITY e "<b x='1'>t</b>&f;"><!ENTITY f "<i/>"><!ENTITY t "txt">]><d>a&e;b&t;&nope;&#38;</d>
```

## prints {"xml":true,"mode":"beautify"}: code

```
<!DOCTYPE d [<!ENTITY e "<b x='1'>t</b>&f;"><!ENTITY f "<i/>"><!ENTITY t "txt">]><d>a&e;b&t;&nope;&#38;</d>
```
