## tokenizes: tokens

```
doctype[0,52|10,11|-1,-1|-1,-1|13,50] open[52,55|53,54] text[55,58] attr[61,62|64,67|63,64|67,68]' open[58,70|59,60|68,69]/ close[70,74|72,73] end=74
```

## parses: tree

```
Document[0,74]
  childNodes[0]: Doctype[0,52] name="r"
  childNodes[1]: Element[52,74] name="r" name[53,54] content[55,70] startTag[52,55] endTag[70,74]
    childNodes[0]: Element[55,58] name="i" selfClosing
      attributes[0]: Attribute[-1,-1] name="k" value="&v"
      attributes[1]: Attribute[-1,-1] name="n" value="p q"
    childNodes[1]: Element[58,70] name="j" selfClosing name[59,60] content[70,70] startTag[58,70]
      attributes: Attribute[61,68] name="k" value="a b" name[61,62] value[64,67]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE r [<!ENTITY t "<i k='&amp;v' n='p	q'/>">]><r>&t;<j k='a
b'/></r>
```
