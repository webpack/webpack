## tokenizes: tokens

```
doctype[0,44|10,11|-1,-1|-1,-1|13,42] open[44,47|45,46] text[47,50] close[50,54|52,53] end=54
```

## parses: tree

```
Document[0,54]
  childNodes[0]: Doctype[0,44] name="r"
  childNodes[1]: Element[44,54] name="r" name[45,46] content[47,50] startTag[44,47] endTag[50,54]
    childNodes: Text[47,50] value="AB�"
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE r [<!ENTITY e "&#65;&#x42;&#1;">]><r>&e;</r>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE r [<!ENTITY e "&#65;&#x42;&#1;">]><r>AB�</r>
```
