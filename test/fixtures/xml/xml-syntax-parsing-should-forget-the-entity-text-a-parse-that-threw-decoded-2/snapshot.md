## tokenizes: tokens

```
doctype[0,32|10,11|-1,-1|-1,-1|13,30] attr[35,36|38,41|37,38|41,42]" open[32,43|33,34] text[43,46] close[46,50|48,49] end=50
```

## parses: tree

```
Document[0,50]
  childNodes[0]: Doctype[0,32] name="r"
  childNodes[1]: Element[32,50] name="r" name[33,34] content[43,46] startTag[32,43] endTag[46,50]
    attributes: Attribute[35,42] name="a" value="NEW" name[35,36] value[38,41]
    childNodes: Text[43,46] value="NEW"
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE r [<!ENTITY e "NEW">]><r a="&e;">&e;</r>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE r [<!ENTITY e "NEW">]><r a="NEW">NEW</r>
```
