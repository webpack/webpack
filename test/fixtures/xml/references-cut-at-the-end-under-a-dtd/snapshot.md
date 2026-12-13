## tokenizes: tokens

```
doctype[0,30|10,11|-1,-1|-1,-1|13,28] open[30,33|31,32] open[33,36|34,35] text[36,38] close[38,42|40,41] open[42,45|43,44] text[45,52] close[52,56|54,55] close[56,60|58,59] text[60,61] end=61
```

## parses: tree

```
Document[0,61]
  childNodes[0]: Doctype[0,30] name="r"
  childNodes[1]: Element[30,60] name="r" name[31,32] content[33,56] startTag[30,33] endTag[56,60]
    childNodes[0]: Element[33,42] name="a" name[34,35] content[36,38] startTag[33,36] endTag[38,42]
      childNodes: Text[36,38] value="&e"
    childNodes[1]: Element[42,56] name="b" name[43,44] content[45,52] startTag[42,45] endTag[52,56]
      childNodes: Text[45,52] value="x&amp"
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE r [<!ENTITY e "x">]><r><a>&e</a><b>&e;&amp</b></r>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE r [<!ENTITY e "x">]><r><a>&amp;e</a><b>x&amp;amp</b></r>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE r [<!ENTITY e "x">]><r><a>&e</a><b>&e;&amp</b></r>

```
