## tokenizes: tokens

```
doctype[0,62|10,11|-1,-1|-1,-1|13,60] open[62,65|63,64] text[65,70] close[70,74|72,73] end=74
```

## parses: tree

```
Document[0,74]
  childNodes[0]: Doctype[0,62] name="r"
  childNodes[1]: Element[62,74] name="r" name[63,64] content[65,70] startTag[62,65] endTag[70,74]
    childNodes[0]: Text[65,69] value="a("
    childNodes[1]: Element[66,69] name="x"
      attributes: Attribute[-1,-1] name="a" value="1"
      childNodes: Text[66,69] value="t"
    childNodes[2]: Text[66,70] value=")b"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE r [<!ENTITY e "<x a='1'>t</x>"><!ENTITY w "(&e;)">]><r>a&w;b</r>
```
