## tokenizes: tokens

```
doctype[0,76|10,11|-1,-1|-1,-1|13,74] open[76,79|77,78] text[79,82] close[82,86|84,85] end=86
```

## parses: tree

```
Document[0,86]
  childNodes[0]: Doctype[0,76] name="d"
  childNodes[1]: Element[76,86] name="d" name[77,78] content[79,82] startTag[76,79] endTag[82,86]
    childNodes[0]: Element[79,82] name="b"
      attributes[0]: Attribute[-1,-1] name="x" value="1"
      attributes[1]: Attribute[-1,-1] name="y"
      childNodes: Text[79,82] value="t"
    childNodes[1]: Comment[79,82] value="c\n"
    childNodes[2]: ProcessingInstruction[79,82] name="p" value="q"
    childNodes[3]: Text[79,82] value="z"
```

## prints {"xml":true,"mode":"minify"}: code

```
"<!DOCTYPE d [<!ENTITY e \"<b x='1' y>t</b><!--c\r\n--><?p\r\nq?><![CDATA[z]]>\">]><d>&e;</d>"
```

## prints {"xml":true,"mode":"beautify"}: code

```
"<!DOCTYPE d [<!ENTITY e \"<b x='1' y>t</b><!--c\r\n--><?p\r\nq?><![CDATA[z]]>\">]><d>&e;</d>"
```
