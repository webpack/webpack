## tokenizes: tokens

```
doctype[0,32|10,11|-1,-1|-1,-1|13,30] attr[35,36|38,41|37,38|41,42]" open[32,43|33,34] text[43,46] attr[49,50|-1,-1] error[50,50]:eof-in-tag open[46,50|47,48] end=50
```

## parses: tree

```
Document[0,50]
  childNodes[0]: Doctype[0,32] name="r"
  childNodes[1]: Element[32,50] name="r" name[33,34] content[43,50] startTag[32,43]
    attributes: Attribute[35,42] name="a" value="OLD" name[35,36] value[38,41]
    childNodes: Text[43,46] value="OLD"
```

## parses: errors

```
error[50,50]:eof-in-tag
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE r [<!ENTITY e "OLD">]><r a="&e;">&e;</r>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE r [<!ENTITY e "OLD">]><r a="OLD">OLD</r>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE r [<!ENTITY e "OLD">]><r a="&e;">&e;<a b
```
